import { addQueryArgs } from '@wordpress/url';

/**
 * Encode one REST path segment without letting it become URL syntax.
 *
 * @param value Collection, namespace, record, tab, or action identifier.
 * @return Encoded segment.
 */
export function encodeRestSegment( value: string | number ): string {
	const segment = String( value );
	if ( segment === '.' || segment === '..' ) {
		throw new Error( 'Invalid REST path segment.' );
	}
	return encodeURIComponent( segment );
}

/**
 * Append collection arguments without permitting WordPress transport overrides.
 *
 * @param path Application-selected REST endpoint.
 * @param query Collection arguments, potentially originating in navigation state.
 * @return REST path with safe query arguments.
 */
export function addCollectionQueryArgs(
	path: string,
	query: Record<string, any>
): string {
	const safe = Object.fromEntries(
		Object.entries( query ).filter( ( [ key ] ) => {
			// PHP normalizes dots/spaces and parses bracketed keys before REST routing.
			const parameter = key
				.split( /[\[\0]/, 1 )[ 0 ]
				.replace( /^ +/, '' )
				.replace( /[ .]/g, '_' );
			return parameter !== 'rest_route' && parameter !== '_method';
		} )
	);
	return addQueryArgs( path, safe );
}
