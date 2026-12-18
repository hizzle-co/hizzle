const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { transformFileSync } = require('@babel/core');
const { addQueryArgs } = require('@wordpress/url');

const packages = path.resolve(__dirname, '../..');
const fields = [
	{ name: 'email', is_primary: true },
	{ name: 'status', enum: { subscribed: 'Subscribed' } },
	{ name: 'created', is_date: true },
	{ name: 'score', is_float: true },
	{ name: 'computed', is_dynamic: true },
];
const config = { props: fields, schema: fields };
let query = {};
let preferences = {};
const modules = new Map();

/** Load the production hooks, filter parser, and normalizer with UI dependencies stubbed. */
function load(filename) {
	if (modules.has(filename)) return modules.get(filename);
	const { code } = transformFileSync(filename, {
		babelrc: false,
		configFile: false,
		presets: [
			'@babel/preset-typescript',
			['@babel/preset-react', { runtime: 'classic' }],
		],
		plugins: ['@babel/plugin-transform-modules-commonjs'],
	});
	const exports = {};
	modules.set(filename, exports);
	new Function('require', 'exports', code)((name) => {
		if (name === 'react') return { useMemo: (callback) => callback() };
		if (name === '@wordpress/url') return { addQueryArgs };
		if (name === '@wordpress/i18n') return { __: (text) => text };
		if (name === '@hizzlewp/history') return { useQuery: () => query };
		if (name === '@hizzlewp/interface')
			return { usePreferences: () => ({ preferences }) };
		if (name === '@hizzlewp/store')
			return {
				useProvidedCollectionConfig: () => ({ config }),
				normalizeCollectionQuery: load(
					path.join(
						packages,
						'store/src/collection/get-query-parts.ts'
					)
				).normalizeCollectionQuery,
			};
		if (name === '../constants')
			return {
				DEFAULT_PAGE: 1,
				DEFAULT_PER_PAGE: 25,
				DEFAULT_CONTEXT: 'view',
			};
		if (name === '../utils')
			return { withWeakMapCache: (callback) => callback };
		if (name === '@hizzlewp/records')
			return { PER_PAGE_OPTIONS: [10, 25, 50, 100, 1000] };
		if (name === './filters' || name === './prepare-query')
			return load(
				path.resolve(
					path.dirname(filename),
					name + '.ts' + (name === './filters' ? 'x' : '')
				)
			);
		return {};
	}, exports);
	return exports;
}
const { usePreparedQuery } = load(
	path.join(
		packages,
		'store-ui/src/components/routes/records-table/index.tsx'
	)
);

/** Run the same query preparation used by list reads, refreshes, and exports. */
function prepare(input, savedPreferences = {}) {
	query = input;
	preferences = savedPreferences;
	return usePreparedQuery('noptin', 'subscribers');
}

test('a crafted admin URL cannot reroute or change the method of the authenticated list request', () => {
	const attack = {
		page: 'noptin-subscribers',
		rest_route: '/wp/v2/users',
		_method: 'POST',
		username: 'untrusted',
		email: 'filter@example.test',
		password: 'untrusted',
		roles: ['administrator'],
		'rest.route': '/wp/v2/users',
		'rest route': '/wp/v2/users',
		'rest_route[]': ['/wp/v2/users'],
		'_method[]': ['POST'],
		_wpnonce: 'untrusted',
		_jsonp: 'callback',
		_envelope: '1',
		hizzlewp_path: '/subscribers',
		unknown: 'untrusted',
	};
	const prepared = prepare(attack);
	assert.deepEqual(prepared, {
		page: 1,
		per_page: 25,
	});
	for (const root of [
		'https://example.test/wp-json/noptin/v1/subscribers',
		'https://example.test/?rest_route=/noptin/v1/subscribers',
	]) {
		const request = new URL(addQueryArgs(root, prepared));
		assert.equal(request.searchParams.has('_method'), false);
		assert.deepEqual(
			request.searchParams.getAll('rest_route'),
			root.includes('?rest_route=') ? ['/noptin/v1/subscribers'] : []
		);
	}
	assert.equal(
		attack._method,
		'POST',
		'preparation must not mutate navigation state'
	);
});

test('search, sorting, pagination, joins, selection, and response controls survive preparation', () => {
	const input = {
		search: 'Alice & Bob',
		search_columns: ['email'],
		order: 'asc',
		orderby: 'email',
		paged: '3',
		per_page: '50',
		offset: '5',
		include: [1, 2],
		exclude: '3,4',
		join: ['profile'],
		context: 'view',
		_fields: 'id,email',
	};
	const expected = { ...input, page: 3, per_page: 50 };
	delete expected.paged;
	assert.deepEqual(prepare(input), expected);
	assert.equal(prepare({ page: '4', per_page: '25' }).page, 4);
	assert.deepEqual(
		prepare(
			{},
			{
				sorting: [{ id: 'email', desc: false }],
				pagination: { pageSize: 50 },
			}
		),
		{
			orderby: 'email',
			order: 'asc',
			per_page: 50,
			page: 1,
		}
	);
});

test('validated hizzlewp_filters are merged and override direct field filters', () => {
	assert.deepEqual(
		prepare({
			status: 'pending',
			search: 'Alice',
			hizzlewp_filters: JSON.stringify({
				status: 'subscribed',
				created_after: '2026-01-01',
				score_min: '10',
				rest_route: '/wp/v2/users',
				_method: 'POST',
				unknown: 'value',
			}),
		}),
		{
			status: 'subscribed',
			search: 'Alice',
			created_after: '2026-01-01',
			score_min: '10',
			page: 1,
			per_page: 25,
		}
	);
});

test('raw URL field filters are ignored and field filters come only from hizzlewp_filters', () => {
	const raw = {
		email: 'untrusted@example.test',
		status: 'pending',
		email_not: ['blocked@example.test'],
		created_before: '2027-01-01',
		created_query: { after: '2026-01-01', inclusive: true },
		score_min: '0',
		score_max: '100',
		score_is_null: '0',
		computed: 'ignored',
	};
	assert.deepEqual(prepare(raw), { page: 1, per_page: 25 });
	assert.deepEqual(
		prepare({
			...raw,
			hizzlewp_filters: JSON.stringify({
				email: 'selected@example.test',
				email_not: 'blocked@example.test',
				created_before: '2027-01-01',
				score_min: '0',
				score_max: '100',
			}),
		}),
		{
			email: 'selected@example.test',
			email_not: 'blocked@example.test',
			created_before: '2027-01-01',
			score_min: '0',
			score_max: '100',
			page: 1,
			per_page: 25,
		}
	);
});

test('missing or malformed filter JSON never allows transport controls through', () => {
	for (const filters of [undefined, '{broken', 'null', '[]', '"text"']) {
		assert.deepEqual(
			prepare({
				hizzlewp_filters: filters,
				email: 'untrusted@example.test',
				rest_route: '/wp/v2/users',
				_method: 'DELETE',
				search: 'Alice',
			}),
			{
				search: 'Alice',
				page: 1,
				per_page: 25,
			}
		);
	}
});

test('even registered field names cannot opt into WordPress route or method overrides', () => {
	fields.push(
		{ name: 'rest_route', is_primary: true },
		{ name: '_method', is_primary: true }
	);
	try {
		assert.deepEqual(
			prepare({
				hizzlewp_filters: JSON.stringify({
					rest_route: '/wp/v2/users',
					_method: 'POST',
				}),
			}),
			{ page: 1, per_page: 25 }
		);
	} finally {
		fields.splice(-2);
	}
});
