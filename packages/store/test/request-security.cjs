const assert = require('node:assert/strict');
const path = require('node:path');
const { test } = require('node:test');
const { transformFileSync } = require('@babel/core');
const root = path.resolve(__dirname, '../src');
const requests = [];
let responseData = [];
const modules = new Map();
const apiFetch = async (options) => {
	requests.push(options);
	return options.parse === false
		? new Response(JSON.stringify(responseData), {
				headers: {
					'Content-Type': 'application/json',
					'X-WP-Total': '0',
					'X-WP-TotalPages': '1',
				},
			})
		: responseData;
};

/** Load production request builders and actions with controlled HTTP and store state. */
function load(filename) {
	if (modules.has(filename)) return modules.get(filename);
	const { code } = transformFileSync(filename, {
		babelrc: false,
		configFile: false,
		presets: ['@babel/preset-typescript'],
		plugins: ['@babel/plugin-transform-modules-commonjs'],
	});
	const exports = {};
	modules.set(filename, exports);
	new Function('require', 'exports', 'window', code)(
		(name) => {
			if (name === '@wordpress/api-fetch') return apiFetch;
			if (name === '@wordpress/url') return require(name);
			if (name === '@wordpress/i18n')
				return { __: (text) => text, sprintf: (text) => text };
			if (name === '@hizzlewp/store')
				return load(path.join(root, 'collection/request.ts'));
			if (name.endsWith('/utils') || name === './utils')
				return {
					forwardResolver: () => () => {},
					withWeakMapCache: (fn) => fn,
					getNormalizedCommaSeparable: (value) =>
						Array.isArray(value) ? value : String(value).split(','),
					isNewCollectionRecordKey: (key) => key === 'new',
					getUserPermissionsFromAllowHeader: () => ({}),
					ALLOWED_RESOURCE_ACTIONS: [],
					getRawValue: (value) => value,
				};
			if (name.startsWith('.'))
				return load(path.resolve(path.dirname(filename), name + '.ts'));
			throw Error('Unexpected dependency ' + name);
		},
		exports,
		{ hizzleWPStore: { requestUUID: 'security-test' } }
	);
	return exports;
}
const { addCollectionQueryArgs, encodeRestSegment } = load(
	path.join(root, 'collection/request.ts')
);
const resolvers = load(path.join(root, 'resolvers.ts'));
const deleting = load(
	path.join(root, 'collection/actions/records/deleting.ts')
);
const { fetchExport } = load(
	path.resolve(
		root,
		'../../store-ui/src/components/routes/records-table/header/export/data.ts'
	)
);
const config = {
	baseURL: '/noptin/v1/subscribers',
	baseURLParams: { context: 'view' },
	key: 'id',
	supportsPagination: true,
};
const dispatch = new Proxy(() => {}, { get: () => () => {} });
const environment = {
	dispatch,
	registry: { batch: (fn) => fn() },
	select: { getCollectionRecord: () => undefined },
	resolveSelect: { getCollectionConfig: async () => config },
};

/** Verify only application-selected routing and methods appear on the wire. */
function assertSafeRequests(expectedMethod = 'GET') {
	assert.ok(requests.length);
	for (const request of requests) {
		const url = new URL(request.path, 'https://example.test');
		assert.equal(url.searchParams.has('rest_route'), false);
		assert.equal(url.searchParams.has('_method'), false);
		assert.equal(request.method || 'GET', expectedMethod);
	}
}

test('schema discovery encodes URL-derived namespace and collection segments', async () => {
	for (const component of ['namespace', 'collection']) {
		requests.length = 0;
		responseData = { schema: [] };
		const injected =
			'people?rest_route=%2fwp%2fv2%2fusers&_method=post&unused=';
		let received;
		await resolvers.getCollectionConfig(
			component === 'namespace' ? injected : 'noptin',
			component === 'collection' ? injected : 'subscribers'
		)({
			dispatch: {
				addCollectionConfig: (value) => {
					received = value;
				},
			},
		});
		assertSafeRequests();
		assert.ok(requests[0].path.includes(encodeURIComponent(injected)));
		assert.equal(
			new URL(received.baseURL, 'https://example.test').search,
			''
		);
	}
});

test('REST segment encoding preserves identifiers and rejects dot traversal', () => {
	assert.equal(encodeRestSegment('subscribers'), 'subscribers');
	assert.equal(encodeRestSegment(12), '12');
	for (const value of [
		'overview?rest_route=x&_method=POST',
		'a/b',
		'a#b',
		'%3f_method=post',
	]) {
		const url = new URL(
			'/noptin/v1/subscribers/1/' + encodeRestSegment(value),
			'https://example.test'
		);
		assert.equal(url.search, '');
		assert.equal(url.hash, '');
	}
	assert.throws(() => encodeRestSegment('..'));
	assert.throws(() => encodeRestSegment('.'));
});

test('query builders reject transport overrides and PHP-normalized aliases for both permalink forms', () => {
	const attack = {
		rest_route: '/wp/v2/users',
		_method: 'POST',
		'rest.route': 'x',
		'rest route': 'x',
		'rest_route[]': ['x'],
		'_method[]': ['POST'],
		'rest_route\0suffix': 'x',
		search: 'Alice & Bob',
		custom_extension_filter: { value: 'keep' },
		page: 2,
		per_page: 25,
		_fields: 'id,email',
	};
	for (const base of [
		'/noptin/v1/subscribers',
		'/?rest_route=/noptin/v1/subscribers',
	]) {
		const url = new URL(
			addCollectionQueryArgs(base, attack),
			'https://example.test'
		);
		assert.deepEqual(
			url.searchParams.getAll('rest_route'),
			base.startsWith('/?') ? ['/noptin/v1/subscribers'] : []
		);
		for (const key of Object.keys(attack).filter(
			(key) =>
				![
					'rest_route',
					'search',
					'custom_extension_filter',
					'page',
					'per_page',
					'_fields',
				].includes(key)
		))
			assert.equal(url.searchParams.has(key), false);
		assert.equal(url.searchParams.get('search'), 'Alice & Bob');
		assert.equal(
			url.searchParams.get('custom_extension_filter[value]'),
			'keep'
		);
	}
	assert.equal(attack._method, 'POST');
});

test('single-record reads reject route and method controls from query and defaults', async () => {
	requests.length = 0;
	responseData = { id: 7 };
	await resolvers.getCollectionRecord('noptin', 'subscribers', 7, {
		rest_route: '/wp/v2/users',
		_method: 'POST',
		search: 'Alice',
	})(environment);
	assertSafeRequests();
	assert.equal(
		new URL(requests[0].path, 'https://example.test').searchParams.get(
			'search'
		),
		'Alice'
	);
});

test('list reads reject transport controls in paginated, all-record, and unpaginated branches', async () => {
	responseData = [];
	for (const [supportsPagination, per_page] of [
		[true, 25],
		[true, -1],
		[false, 25],
	]) {
		config.supportsPagination = supportsPagination;
		requests.length = 0;
		await resolvers.getCollectionRecords('noptin', 'subscribers', {
			rest_route: '/wp/v2/users',
			_method: 'POST',
			per_page,
			search: 'Alice',
			order: 'asc',
			orderby: 'email',
		})(environment);
		assertSafeRequests();
		assert.equal(
			new URL(requests[0].path, 'https://example.test').searchParams.get(
				'search'
			),
			'Alice'
		);
	}
	config.supportsPagination = true;
});

test('record tab requests encode route-derived segments and strip unsafe default arguments', async () => {
	requests.length = 0;
	responseData = [];
	config.baseURLParams = {
		context: 'view',
		rest_route: '/wp/v2/users',
		_method: 'POST',
	};
	try {
		await resolvers.getCollectionRecordTabContent(
			'noptin',
			'subscribers',
			7,
			'overview?rest_route=x&_method=POST'
		)(environment);
		assertSafeRequests();
		assert.ok(requests[0].path.includes('overview%3F'));
	} finally {
		config.baseURLParams = { context: 'view' };
	}
});

test('single and bulk deletion queries cannot override the endpoint or DELETE method', async () => {
	responseData = {};
	for (const include of [[7], Array.from({ length: 101 }, (_, i) => i + 1)]) {
		requests.length = 0;
		await deleting.bulkDeleteCollectionRecords('noptin', 'subscribers', {
			include,
			rest_route: '/wp/v2/users',
			_method: 'POST',
		})(environment);
		assertSafeRequests('DELETE');
		assert.equal(requests.length, include.length > 100 ? 2 : 1);
	}
	requests.length = 0;
	await deleting.deleteCollectionRecord('noptin', 'subscribers', 7, {
		rest_route: '/wp/v2/users',
		_method: 'POST',
	})(environment);
	assertSafeRequests('DELETE');
});

test('foreground and background exports strip transport overrides while preserving filters', async () => {
	for (const count of [0, null]) {
		requests.length = 0;
		responseData = [];
		await fetchExport(
			config,
			['id', 'email'],
			{
				rest_route: '/wp/v2/users',
				_method: 'POST',
				search: 'Alice',
				order: 'asc',
			},
			count
		);
		assertSafeRequests();
		const url = new URL(requests[0].path, 'https://example.test');
		assert.equal(url.searchParams.get('search'), 'Alice');
		assert.equal(url.searchParams.get('context'), 'export');
	}
});
