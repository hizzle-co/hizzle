/**
 * Datastore's standard collection arguments, plus WordPress response controls.
 * Keep URL navigation state out of authenticated REST requests.
 */
const COLLECTION_QUERY_ARGS = new Set( [
	'page',
	'paged',
	'per_page',
	'offset',
	'search',
	'search_columns',
	'include',
	'exclude',
	'order',
	'orderby',
	'join',
	'context',
	'_fields',
] );

/**
 * Keep standard list controls separate from validated field filters.
 *
 * @param query Untrusted admin URL arguments.
 * @param filters Field filters validated by useFilters from hizzlewp_filters.
 * @return Collection arguments without REST routing or method controls.
 */
export function prepareCollectionQuery(
	query: Record<string, any>,
	filters: Record<string, any> = {}
): Record<string, any> {
	// Raw field names in the URL must not silently filter the records table.
	const controls = Object.fromEntries(
		Object.entries( query ).filter( ( [ key ] ) => COLLECTION_QUERY_ARGS.has( key ) )
	);
	const fieldFilters = Object.fromEntries(
		Object.entries( filters ).filter(
			( [ key ] ) => key !== 'rest_route' && key !== '_method'
		)
	);
	return { ...controls, ...fieldFilters };
}
