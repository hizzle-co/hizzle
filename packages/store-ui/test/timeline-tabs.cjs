const assert = require( 'node:assert/strict' );
const path = require( 'node:path' );
const { test } = require( 'node:test' );
const React = require( 'react' );
const { transformFileSync } = require( '@babel/core' );

const root = path.resolve(
	__dirname,
	'../src/components/routes/view-record/tab-content'
);
const calls = [];
const sanitizations = [];
const navigations = [];
let response = { data: [], isResolving: false };
let config = { namespace: 'example', collection: 'people', tabs: {} };
let recordId = 42;
let tabName = 'activity';

/** Load production TSX while replacing hooks and leaf renderers at the test boundary. */
function load( filename, extra = {} ) {
	const { code } = transformFileSync( filename, {
		babelrc: false,
		configFile: false,
		presets: [
			'@babel/preset-typescript',
			[ '@babel/preset-react', { runtime: 'classic' } ],
		],
		plugins: [ '@babel/plugin-transform-modules-commonjs' ],
	} );
	const exports = {};
	new Function( 'require', 'exports', code )( ( name ) => {
		if ( name === 'react' )
			return { ...React, useMemo: ( callback ) => callback() };
		if ( name === '@wordpress/components' )
			return { CardBody: 'CardBody', Slot: 'Slot' };
		if ( name === '@wordpress/i18n' ) return { __: ( text ) => text };
		if ( name === '@hizzlewp/components' )
			return {
				Timeline: 'Timeline',
				ImageOrIcon: 'ImageOrIcon',
				ErrorBoundary: 'ErrorBoundary',
				sanitizeHtml: ( html ) => {
					sanitizations.push( html );
					return 'SANITIZED';
				},
			};
		if ( name === '@hizzlewp/store' )
			return {
				useProvidedCollectionConfig: () => ( { config } ),
				useProvidedRecordId: () => recordId,
				useCollectionRecordTabContent: ( ...args ) => {
					calls.push( args );
					return response;
				},
			};
		if ( name === '@hizzlewp/history' )
			return {
				useRoute: () => ( {
					params: new Map( [ [ 'tab', tabName ] ] ),
				} ),
				updateQueryString: ( ...args ) => navigations.push( args ),
			};
		if ( name in extra ) return extra[ name ];
		throw new Error( `Unexpected dependency: ${ name }` );
	}, exports );
	return exports;
}

const { TimelineContent } = load( path.join( root, 'timeline/content.tsx' ) );
const { RecordTimeline } = load( path.join( root, 'timeline/index.tsx' ), {
	'./content': { TimelineContent },
} );
const { TabContent } = load( path.join( root, 'index.tsx' ), {
	'./table': { Table: 'Table' },
	'./timeline': { RecordTimeline },
	'../overview': { RecordOverview: 'Overview' },
} );

/** Extract the presentation component from the error boundary and card wrapper. */
function timelineProps() {
	return RecordTimeline( {
		namespace: 'example',
		collection: 'people',
		recordId,
		tabName,
		tab: {
			type: 'timeline',
			title: 'History',
			emptyMessage: 'Nothing recorded.',
		},
	} ).props.children.props.children.props;
}

test( 'timeline, table, slot, and overview routes retain their correct renderers', () => {
	config.tabs = { activity: { type: 'timeline', title: 'History' } };
	assert.equal( TabContent().props.children.type, RecordTimeline );
	config.tabs.activity = { type: 'table', title: 'Rows', headers: [] };
	assert.equal( TabContent().props.children.type, 'Table' );
	config.tabs.activity = { type: 'slot', title: 'Custom' };
	const slot = TabContent().props.children;
	assert.equal( slot.type, 'Slot' );
	assert.equal( slot.props.name, 'example-people-tab-activity' );
	assert.equal( slot.props.fillProps.recordId, recordId );
	tabName = 'missing';
	assert.equal( TabContent().props.children.type, 'Overview' );
	tabName = 'activity';
} );

test( 'timeline uses the existing scoped tab hook and maps entries without losing metadata', () => {
	response = {
		data: [
			{
				id: 'task:7',
				title: 'Action failed',
				group: 'Today',
				dateTime: '2026-12-08T10:30:00+03:00',
				dateLabel: '10:30 AM',
				description: 'A short summary',
				details: { rendered: '<code>Failure</code>' },
				detailsLabel: 'Failure details',
				icon: 'warning',
				tone: 'error',
			},
		],
		isResolving: false,
	};
	const props = timelineProps();
	assert.deepEqual( calls.at( -1 ), [ 'example', 'people', 42, 'activity' ] );
	assert.equal( props[ 'aria-label' ], 'History' );
	assert.equal( props.emptyMessage, 'Nothing recorded.' );
	const item = props.items[ 0 ];
	assert.equal( item.id, 'task:7' );
	assert.equal( item.title.props.value, 'Action failed' );
	assert.equal( item.group, 'Today' );
	assert.equal( item.dateTime, response.data[ 0 ].dateTime );
	assert.equal( item.dateLabel, '10:30 AM' );
	assert.equal( item.tone, 'error' );
	assert.equal( item.icon.props.image, 'warning' );
	assert.deepEqual( item.details.props.value, {
		rendered: '<code>Failure</code>',
	} );
	assert.equal( item.detailsLabel, 'Failure details' );
} );

test( 'loaded entries stay visible during revalidation and errors, and reset scope by record', () => {
	response = {
		...response,
		isResolving: true,
		error: { message: 'Refresh failed' },
	};
	let props = timelineProps();
	assert.equal( props.items.length, 1 );
	assert.equal( props.isLoading, true );
	assert.equal( props.error, 'Refresh failed' );
	recordId = 43;
	response = { data: undefined, isResolving: true };
	props = timelineProps();
	assert.deepEqual( calls.at( -1 ), [ 'example', 'people', 43, 'activity' ] );
	assert.deepEqual( props.items, [] );
	assert.equal( props.isLoading, true );
	recordId = 42;
} );

test( 'text and React content bypass HTML insertion; explicit HTML is sanitized after navigation preparation', () => {
	const before = sanitizations.length;
	const text = '<img src=x onerror=alert(1)>';
	assert.equal( TimelineContent( { value: text } ).props.children, text );
	const node = React.createElement( 'em', null, 'React content' );
	assert.equal( TimelineContent( { value: node } ), node );
	assert.equal( sanitizations.length, before );
	const content = TimelineContent( {
		value: {
			rendered:
				'<a data-navigate-collection="/example/people/42" onclick="alert(1)">View</a><script>alert(1)</script>',
		},
	} );
	assert.match( sanitizations.at( -1 ), /href="#" data-navigate-collection/ );
	assert.equal( content.props.dangerouslySetInnerHTML.__html, 'SANITIZED' );
} );

test( 'formatted collection links use the shared router only for links within the content', () => {
	const originalElement = global.Element;
	const link = { getAttribute: () => '/example/people/42' };
	/** Minimal element boundary for testing the production delegated click handler. */
	class ClickTarget {
		/** Return the collection link owning this target. */
		closest() {
			return link;
		}
	}
	global.Element = ClickTarget;
	try {
		const content = TimelineContent( {
			value: {
				rendered:
					'<a data-navigate-collection="/example/people/42">View</a>',
			},
		} );
		let prevented = 0;
		let stopped = 0;
		const event = {
			target: new ClickTarget(),
			currentTarget: { contains: ( candidate ) => candidate === link },
			preventDefault: () => ++prevented,
			stopPropagation: () => ++stopped,
		};
		content.props.onClick( event );
		assert.deepEqual( navigations.at( -1 ), [
			{},
			'/example/people/42',
			{},
		] );
		assert.equal( prevented, 1 );
		assert.equal( stopped, 1 );
		const count = navigations.length;
		content.props.onClick( { ...event, target: {} } );
		content.props.onClick( {
			...event,
			currentTarget: { contains: () => false },
		} );
		assert.equal( navigations.length, count );
	} finally {
		if ( originalElement === undefined ) delete global.Element;
		else global.Element = originalElement;
	}
} );
