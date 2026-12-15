const assert = require( 'node:assert/strict' );
const fs = require( 'node:fs' );
const path = require( 'node:path' );
const { test } = require( 'node:test' );
const search = [ process.env.HIZZLE_TEST_DEPENDENCIES || __dirname ];
const ts = require( require.resolve( 'typescript', { paths: search } ) );
const React = require( require.resolve( 'react', { paths: search } ) );
const { renderToStaticMarkup } = require(
	require.resolve( 'react-dom/server', { paths: search } )
);

/** Load production timeline components against presentation-only WordPress stand-ins. */
function fixture( options = {} ) {
	const root = path.resolve( __dirname, '../src/components/ui/timeline' );
	const cache = new Map();
	const clipboard = [];
	const box = ( { children, as = 'div', ...props } ) =>
		React.createElement(
			as,
			{
				className: props.className,
				id: props.id,
				role: props.role,
				'aria-labelledby': props[ 'aria-labelledby' ],
				dateTime: props.dateTime,
			},
			children
		);
	function load( file ) {
		if ( cache.has( file ) ) return cache.get( file );
		const exports = {};
		cache.set( file, exports );
		const code = ts.transpileModule( fs.readFileSync( file, 'utf8' ), {
			fileName: file,
			compilerOptions: {
				module: ts.ModuleKind.CommonJS,
				jsx: ts.JsxEmit.React,
				esModuleInterop: true,
			},
		} ).outputText;
		new Function( 'require', 'exports', 'React', code )(
			( name ) => {
				if ( name === 'react' )
					return options.expanded &&
						file.endsWith( 'timeline-item.tsx' )
						? { ...React, useState: () => [ true, () => {} ] }
						: React;
				if ( name === '@wordpress/i18n' )
					return {
						__: ( text ) => text,
						_n: ( one, many, count ) =>
							count === 1 ? one : many,
						sprintf: ( text, count ) => text.replace( '%d', count ),
					};
				if ( name === '@wordpress/icons' ) return {};
				if ( name === '@wordpress/compose' )
					return {
						useCopyToClipboard: ( text ) => {
							clipboard.push( text );
							return () => {};
						},
					};
				if ( name === '@wordpress/components' )
					return {
						__experimentalHStack: box,
						__experimentalVStack: box,
						__experimentalText: box,
						Notice: box,
						Spinner: box,
						Button: ( { children, href, ...props } ) =>
							React.createElement(
								href ? 'a' : 'button',
								{
									href,
									className: props.className,
									'aria-expanded': props[ 'aria-expanded' ],
									'aria-controls': props[ 'aria-controls' ],
								},
								children
							),
					};
				if ( name.endsWith( '.scss' ) ) return {};
				if ( name.startsWith( '.' ) )
					return load(
						path.resolve( path.dirname( file ), name + '.tsx' )
					);
				throw new Error( 'Unexpected import: ' + name );
			},
			exports,
			React
		);
		return exports;
	}
	return {
		clipboard,
		render: ( items ) =>
			renderToStaticMarkup(
				React.createElement(
					load( path.join( root, 'index.tsx' ) ).Timeline,
					{ items }
				)
			),
	};
}

test( 'all entries share a card surface while automation runs retain extra metadata and actions', () => {
	const f = fixture();
	const html = f.render( [
		{ id: 'log:1', title: 'Email opened', group: 'Today' },
		{
			id: 'run:1',
			variant: 'card',
			title: 'Automation failed',
			group: 'Today',
			tone: 'error',
			status: 'Failed',
			meta: 'Send Email',
			action: { label: 'View run', href: '/runs/12/34' },
		},
	] );
	assert.equal(
		( html.match( /hizzlewp-timeline__item--card/g ) || [] ).length,
		1
	);
	assert.equal(
		( html.match( /class="hizzlewp-timeline__content"/g ) || [] ).length,
		2
	);
	assert.match( html, /hizzlewp-timeline__item--error/ );
	assert.match( html, /2 events/ );
	assert.match( html, /hizzlewp-timeline__group-divider/ );
	assert.match( html, /href="\/runs\/12\/34"/ );
	assert.match( html, /Failed/ );
	assert.match( html, /Send Email/ );
} );

test( 'execution output starts collapsed, escapes markup, and copies the original ordered text', () => {
	const f = fixture();
	const lines = [
		'task started',
		'<script>alert(1)</script>',
		'task complete',
	];
	const html = f.render( [
		{
			id: 'run:1',
			title: 'Automation completed',
			variant: 'card',
			logs: lines,
		},
	] );
	assert.match( html, /aria-expanded="false"/ );
	assert.match( html, /hidden=""/ );
	assert.match( html, /Show logs/ );
	assert.match( html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/ );
	assert.doesNotMatch( html, /<script>/ );
	assert.deepEqual( f.clipboard, [ lines.join( '\n' ) ] );
	assert.match( html, /Copy/ );
	const expanded = fixture( { expanded: true } ).render( [
		{ id: 'run:1', title: 'Run', logs: lines },
	] );
	assert.match( expanded, /aria-expanded="true"/ );
	assert.match( expanded, /Hide logs/ );
	assert.doesNotMatch( expanded, /hidden=""/ );
} );

test( 'existing details, singular groups, and empty histories remain supported', () => {
	const f = fixture();
	const html = f.render( [
		{
			id: 'log:1',
			group: 'Yesterday',
			title: 'Email send failed',
			details: 'SMTP unavailable',
		},
	] );
	assert.match( html, /1 event/ );
	assert.match( html, /Show details/ );
	assert.match( html, /SMTP unavailable/ );
	assert.doesNotMatch( html, /hizzlewp-timeline__item--card/ );
	assert.match( f.render( [] ), /No activity yet/ );
} );
