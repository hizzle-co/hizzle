const assert = require( 'node:assert/strict' );
const fs = require( 'node:fs' );
const os = require( 'node:os' );
const path = require( 'node:path' );
const { before, after, test } = require( 'node:test' );
const webpack = require( 'webpack' );
const sass = require( 'sass' );
const puppeteer = require( 'puppeteer-core' );

let browser;
let page;
let temporary;

before( async () => {
	temporary = fs.mkdtempSync( path.join( os.tmpdir(), 'hizzle-timeline-' ) );
	const source = path.resolve( __dirname, '../src/components/ui/timeline' );
	const entry = path.join( temporary, 'entry.js' );
	const ignoreStyles = path.join( temporary, 'ignore-styles.cjs' );
	// WordPress hosts may provide React DOM rather than install it in this package.
	const dependencyPaths = [
		process.env.HIZZLE_TEST_DEPENDENCIES || __dirname,
	];
	const reactPath = path.dirname(
		require.resolve( 'react/package.json', { paths: dependencyPaths } )
	);
	const reactDomPath = path.dirname(
		require.resolve( 'react-dom/package.json', { paths: dependencyPaths } )
	);
	fs.writeFileSync(
		ignoreStyles,
		'module.exports = function () { return ""; };'
	);
	fs.writeFileSync(
		entry,
		`
        const React = require('react');
        const {createRoot} = require('react-dom/client');
        const {Timeline} = require(${ JSON.stringify( source ) });
        const root = createRoot(document.getElementById('root'));
        const items = [
            {id:'log:1', group:'Today', title:'Email not sent', dateTime:'2026-12-08T10:30:00+03:00', dateLabel:'10:30 AM', tone:'warning', details:'The email is unsubscribed.', detailsLabel:'Details for email not sent'},
            {id:'task:1', group:'Today', title:React.createElement('a',{href:'#run'},'Automation completed'), dateLabel:'10:00 AM', tone:'success'},
            {id:'log:2', group:'Yesterday', title:'<img src=x onerror=alert(1)>', description:'Plain text stays plain text.'},
        ];
        window.renderTimeline = (props = {}) => root.render(React.createElement(Timeline, {items, ...props}, React.createElement('button', {onClick:()=>window.loadMoreClicks=(window.loadMoreClicks||0)+1}, 'Load more')));
        window.renderTimeline();
    `
	);
	await new Promise( ( resolve, reject ) => {
		webpack(
			{
				mode: 'development',
				devtool: false,
				entry,
				output: { path: temporary, filename: 'preview.js' },
				resolve: {
					extensions: [ '.tsx', '.ts', '.js', '.mjs' ],
					modules: [
						path.resolve( __dirname, '../../../node_modules' ),
						...( process.env.HIZZLE_TEST_DEPENDENCIES
							? [
									path.join(
										process.env.HIZZLE_TEST_DEPENDENCIES,
										'node_modules'
									),
								]
							: [] ),
						'node_modules',
					],
					alias: {
						react: reactPath,
						'react-dom': reactDomPath,
					},
				},
				module: {
					rules: [
						{
							test: /\.(ts|tsx)$/,
							exclude: /node_modules/,
							use: {
								loader: require.resolve( 'babel-loader' ),
								options: {
									babelrc: false,
									configFile: false,
									presets: [
										require.resolve( '@babel/preset-typescript' ),
										[
											require.resolve( '@babel/preset-react' ),
											{ runtime: 'automatic' },
										],
									],
								},
							},
						},
						{ test: /\.(css|scss)$/, use: ignoreStyles },
					],
				},
			},
			( error, stats ) => {
				if ( error ) reject( error );
				else if ( stats.hasErrors() )
					reject(
						new Error(
							stats.toString( { all: false, errors: true } )
						)
					);
				else resolve();
			}
		);
	} );
	const executablePath = [
		process.env.CHROME_BIN,
		'C:/Program Files/Google/Chrome/Application/chrome.exe',
		'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
		'/usr/bin/google-chrome',
		'/usr/bin/chromium',
	].find( ( candidate ) => candidate && fs.existsSync( candidate ) );
	assert.ok(
		executablePath,
		'Set CHROME_BIN to an installed Chromium browser.'
	);
	browser = await puppeteer.launch( { executablePath, headless: true } );
	page = await browser.newPage();
	await page.setViewport( { width: 900, height: 900 } );
	await page.setContent(
		'<html><body><main id="root" style="max-width:720px;padding:24px;margin:auto"></main></body></html>'
	);
	await page.addStyleTag( {
		path: require.resolve( '@wordpress/components/build-style/style.css' ),
	} );
	await page.addStyleTag( {
		content: sass.compile( path.join( source, 'style.scss' ) ).css,
	} );
	await page.addScriptTag( { path: path.join( temporary, 'preview.js' ) } );
	await page.waitForSelector( '.hizzlewp-timeline__item' );
	if ( process.env.HIZZLE_TIMELINE_SCREENSHOT )
		await page.screenshot( {
			path: process.env.HIZZLE_TIMELINE_SCREENSHOT,
		} );
} );

after( async () => {
	await browser?.close();
	// Only remove the dedicated test directory created by this process.
	if (
		temporary &&
		path.dirname( temporary ) === path.resolve( os.tmpdir() ) &&
		path.basename( temporary ).startsWith( 'hizzle-timeline-' )
	) {
		fs.rmSync( temporary, { recursive: true, force: true } );
	}
} );

test( 'groups entries, preserves source IDs, and renders strings as text', async () => {
	assert.deepEqual(
		await page.$$eval( '.hizzlewp-timeline h3', ( nodes ) =>
			nodes.map( ( node ) => node.textContent )
		),
		[ 'Today', 'Yesterday' ]
	);
	assert.equal(
		await page.$$eval(
			'.hizzlewp-timeline__item',
			( nodes ) => nodes.length
		),
		3
	);
	assert.equal(
		await page.$eval( 'time', ( node ) => node.getAttribute( 'datetime' ) ),
		'2026-12-08T10:30:00+03:00'
	);
	assert.equal(
		await page.$eval(
			'.hizzlewp-timeline__item:last-child',
			( node ) => node.querySelectorAll( 'img' ).length
		),
		0
	);
	assert.ok(
		( await page.$eval( '#root', ( node ) => node.textContent ) ).includes(
			'<img src=x onerror=alert(1)>'
		)
	);
} );

test( 'details toggle works by keyboard and survives background loading', async () => {
	const button = await page.$( '.hizzlewp-timeline__toggle' );
	assert.equal(
		await button.evaluate( ( node ) =>
			node.getAttribute( 'aria-expanded' )
		),
		'false'
	);
	await button.focus();
	await page.keyboard.press( 'Enter' );
	await page.waitForFunction(
		() =>
			document
				.querySelector( '.hizzlewp-timeline__toggle' )
				.getAttribute( 'aria-expanded' ) === 'true'
	);
	assert.equal(
		await page.$eval(
			'.hizzlewp-timeline__details',
			( node ) => node.hidden
		),
		false
	);
	await page.evaluate( () => window.renderTimeline( { isLoading: true } ) );
	await page.waitForSelector( '[role="status"]' );
	assert.equal(
		await page.$$eval(
			'.hizzlewp-timeline__item',
			( nodes ) => nodes.length
		),
		3
	);
	assert.equal(
		await page.$eval(
			'.hizzlewp-timeline__details',
			( node ) => node.hidden
		),
		false
	);
	await page.evaluate( () =>
		window.renderTimeline( { error: 'Could not fetch more activity.' } )
	);
	await page.waitForSelector( '.components-notice' );
	assert.equal(
		await page.$$eval(
			'.hizzlewp-timeline__item',
			( nodes ) => nodes.length
		),
		3
	);
} );

test( 'supports footer actions and narrow RTL layouts', async () => {
	await page.evaluate( () => {
		window.renderTimeline();
		document.documentElement.dir = 'rtl';
	} );
	await page.setViewport( { width: 360, height: 900 } );
	await page.waitForFunction(
		() => ! document.querySelector( '.components-notice' )
	);
	const buttons = await page.$$( 'button' );
	await buttons[ buttons.length - 1 ].click();
	assert.equal( await page.evaluate( () => window.loadMoreClicks ), 1 );
	assert.equal(
		await page.evaluate(
			() => document.documentElement.scrollWidth > innerWidth
		),
		false
	);
	assert.equal(
		await page.$eval(
			'.hizzlewp-timeline__item',
			( node ) => getComputedStyle( node ).paddingRight
		),
		'44px'
	);
	assert.equal(
		await page.$eval(
			'.hizzlewp-timeline__list li:last-child',
			( node ) => getComputedStyle( node, '::before' ).display
		),
		'none'
	);
} );

test( 'empty and loading states remain distinct', async () => {
	await page.evaluate( () => window.renderTimeline( { items: [] } ) );
	await page.waitForFunction( () =>
		document
			.getElementById( 'root' )
			.textContent.includes( 'No activity yet.' )
	);
	assert.equal(
		await page.$$eval(
			'.hizzlewp-timeline__list',
			( nodes ) => nodes.length
		),
		0
	);
	await page.evaluate( () =>
		window.renderTimeline( { items: [], isLoading: true } )
	);
	await page.waitForSelector( '[role="status"]' );
	assert.equal(
		await page.$eval( '#root', ( node ) =>
			node.textContent.includes( 'No activity yet.' )
		),
		false
	);
} );
