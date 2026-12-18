/**
 * External dependencies
 */
import React, { useMemo, useCallback } from "react";

/**
 * WordPress dependencies.
 */
import {
	Notice,
	Fill,
	__experimentalText as Text,
} from "@wordpress/components";
import { useDispatch } from '@wordpress/data';
import { __, sprintf } from "@wordpress/i18n";

/**
 * HizzleWP dependencies.
 */
import { ErrorBoundary } from '@hizzlewp/components';
import { useCollectionRecords, useProvidedCollectionConfig, store as hizzleStore, getRawValue, normalizeCollectionQuery } from '@hizzlewp/store';
import { useQuery, updateQueryString } from '@hizzlewp/history';
import { Records, PER_PAGE_OPTIONS } from '@hizzlewp/records';
import type { TableProviderProps } from '@hizzlewp/records';
import { usePreferences } from '@hizzlewp/interface';

/**
 * Local dependencies.
 */
import { DisplayCell } from './display-cell';
import { Header } from './header';
import { FiltersButton, useFilters, columnFiltersToFlatFilters } from './filters';
import { ItemActions } from "./item-actions";
import { SavedFiltersManager } from './saved-filters';
import { prepareCollectionQuery } from './prepare-query';

/**
 * Returns a prepared query.
 *
 * @returns {Record<string, any>} The prepared query.
 */
export const usePreparedQuery = ( namespace: string, collection: string ): Record<string, any> => {

	// Prepare the state saved in preferences.
	const { preferences } = usePreferences( 'recordsTablePreferences', `${ namespace }/${ collection }` );

	// Current query.
	const query = useQuery();

	// Current filters.
	const { preparedFilters } = useFilters();

	return useMemo( () => {
		const preparedQuery = prepareCollectionQuery( query, preparedFilters );

		if ( !query.orderby && preferences?.sorting?.[ 0 ]?.id ) {
			preparedQuery.orderby = preferences.sorting[ 0 ].id;
			preparedQuery.order = preferences.sorting[ 0 ].desc ? 'desc' : 'asc';
		}

		if ( !query.per_page && preferences?.pagination?.pageSize ) {
			preparedQuery.per_page = preferences.pagination.pageSize;
		}

		// If per_page is set but not in PER_PAGE_OPTIONS, default to 1000
		if ( preparedQuery.per_page && !PER_PAGE_OPTIONS.includes( Number( preparedQuery.per_page ) ) ) {
			preparedQuery.per_page = 1000;
		}

		// Remove the admin screen slug, while allowing numeric REST pagination through.
		if ( typeof preparedQuery.page === 'string' && !Number.isFinite( Number( preparedQuery.page ) ) ) {
			delete preparedQuery.page;
		}

		// Reads and Refresh share these exact arguments; WordPress actions stay untouched.
		return normalizeCollectionQuery( preparedQuery );
	}, [ query, preparedFilters, preferences ] );
};

/**
 * Renders a records overview table for the matching path.
 *
 * @returns The records table.
 */
export const RecordsTable = () => {
	// If we're here, the config is already resolved and won't return undefined.
	const { config: { namespace, collection, props, ignore, hidden, badges, labels } } = useProvidedCollectionConfig() || {};

	// Prepare the state saved in preferences.
	const { preferences, setPreferences } = usePreferences( 'recordsTablePreferences', `${ namespace }/${ collection }` );

	// Backwards compatibility.
	const { preferences: viewPreferences } = usePreferences( 'view', `${ namespace }/${ collection }` );

	// Current query.
	const query = useQuery();
	const preparedQuery = usePreparedQuery( namespace, collection );

	// Record results for the current query.
	const results = useCollectionRecords( namespace, collection, preparedQuery );

	// Available columns.
	const { columns, primaryColumn } = useMemo( () => {
		const columns: TableProviderProps<Record<string, any>>[ 'columns' ] = [];
		let primaryColumn = '';

		props.forEach( ( prop ) => {
			// Abort if dynamic column.
			if ( ( prop.is_textarea && !prop.is_tokens && ( !prop.enum || Array.isArray( prop.enum ) ) ) || ignore.includes( prop.name ) || 'hide' === prop.js_props?.table ) {
				return;
			}

			if ( prop.is_primary ) {
				primaryColumn = prop.name;
			}

			columns.push( {
				accessorKey: prop.name,
				header: prop.js_props?.table_label || prop.label,
				enableSorting: !prop.is_dynamic && !prop.is_meta,
				enableColumnFilter: !prop.is_dynamic,
				enableHiding: !prop.is_primary,
				cell: ( { row } ) => (
					<DisplayCell
						row={ row.original }
						header={ prop }
						isBadge={ Array.isArray( badges ) && badges.includes( prop.name ) }
						namespace={ namespace }
						collection={ collection }
					/>
				),
				meta: {
					is_primary: prop.is_primary,
					options: prop.enum,
					multiple: prop.multiple,
					is_dynamic: prop.is_dynamic,
					is_boolean: prop.is_boolean,
					is_numeric: prop.is_numeric || prop.is_float,
					is_date: prop.is_date,
					is_tokens: prop.is_tokens,
					suggestions: prop.suggestions,
				},
			} );
		} );

		// Add actions column.
		columns.push( {
			id: 'hizzlewp-actions',
			header: 'Actions',
			enableSorting: false,
			enableColumnFilter: false,
			enableHiding: false,
			enablePinning: false,
			cell: ( { row } ) => (
				<ItemActions
					actions={ row.original.hizzlewp_actions }
					namespace={ namespace }
					collection={ collection }
					id={ getRawValue( row.original.id ) }
				/>
			),
		} );

		return { columns, primaryColumn };
	}, [ props, ignore ] );

	const columnVisibility = useMemo( () => {
		const hiddenColumns = Array.isArray( viewPreferences?.hiddenFields ) ? viewPreferences?.hiddenFields : hidden;

		return hiddenColumns.reduce( ( acc, column ) => {
			acc[ column ] = false;
			return acc;
		}, {} );
	}, [ hidden, viewPreferences ] );

	// Current filters.
	const { filters } = useFilters();

	// State.
	const state = useMemo( () => {
		const querySort = query.orderby;
		const queryOrder = query.order || 'desc';
		const savedColumnPinning = preferences?.columnPinning as Record<string, string[]> | undefined;

		const state = {
			columnVisibility,
			...preferences,
			columnPinning: {
				start: savedColumnPinning?.start || savedColumnPinning?.left || [ 'hizzlewp-selection', primaryColumn ].filter( Boolean ),
				end: savedColumnPinning?.end || savedColumnPinning?.right || [ 'hizzlewp-actions' ],
			},
			sorting: querySort ? [ { id: querySort, desc: queryOrder === 'desc' } ] : ( preferences?.sorting || [] ),
			pagination: {
				pageSize: preparedQuery.per_page || 25,

				// Don't read the current page from preferences, as it's not saved.
				pageIndex: query.paged ? ( Number( query.paged ) - 1 ) : 0,
			},
			rowSelection: results.selected,
			globalFilter: query.search || '',
			columnFilters: filters,
		} as Partial<TableProviderProps<Record<string, any>>[ 'state' ]>;

		return state;
	}, [ results.selected, results.totalItems, query, preferences, filters ] );

	// Update state.
	const onChange = useCallback( ( state: Partial<TableProviderProps<Record<string, any>>[ 'state' ]> ) => {
		setPreferences( state );
		const sorting = state?.sorting?.[ 0 ];

		updateQueryString( {
			orderby: sorting?.id || '',
			// Pagination changes must not invent ascending order when no sort is selected.
			order: sorting?.id ? ( sorting.desc ? 'desc' : 'asc' ) : '',
			per_page: `${ state?.pagination?.pageSize || 25 }`,
			paged: `${ ( state?.pagination?.pageIndex || 0 ) + 1 }`,
		} );
	}, [ setPreferences ] );

	// Toggle a record's selection.
	const { setSelectedCollectionRecords } = useDispatch( hizzleStore );

	const isLoading = results.isResolving || !results.hasResolved;

	if ( !isLoading && results.status === 'ERROR' ) {
		return (
			<Notice status="error" isDismissible={ false }>
				{ results.error?.message || 'An unknown error occurred.' }
			</Notice>
		);
	}

	return (
		<>
			<ErrorBoundary>
				<Fill name={ `end/in/filters/${ namespace }/${ collection }` }>
					<SavedFiltersManager query={ query } />
				</Fill>
			</ErrorBoundary>
			<ErrorBoundary>
				<Fill name={ `in/pagination/${ namespace }/${ collection }` }>
					<Text variant="muted" size={ 14 }>
						{
							sprintf(
								/* translators: 1: Number of records, 2: Singular or plural */
								__( 'Found %1$s %2$s', 'hizzlewp' ),
								`${ results.totalItems || 0 }`,
								( results.totalItems === 1 ?
									labels?.singular_name || 'record' :
									labels?.name || 'records'
								).toLowerCase(),
							)
						}
					</Text>
				</Fill>
			</ErrorBoundary>
			<ErrorBoundary>
				<Records
					rowCount={ results.totalItems || 0 }
					data={ results.records || [] }
					columns={ columns }
					isLoading={ isLoading }
					enableSorting
					enablePagination
					manualFiltering
					state={ state }
					onChange={ onChange }
					enableRowSelection={ true }
					onRowSelectionChange={
						( rowSelection ) => setSelectedCollectionRecords(
							namespace,
							collection,
							preparedQuery,
							typeof rowSelection === 'function' ? rowSelection( state?.rowSelection || {} ) : rowSelection
						)
					}
					onColumnPinningChange={
						( columnPinning ) => onChange( {
							...state,
							columnPinning: typeof columnPinning === 'function' ? columnPinning( state?.columnPinning || { start: [], end: [] } ) : columnPinning,
						} )
					}
					onGlobalFilterChange={
						( globalFilter ) => {
							updateQueryString( { search: globalFilter || '', paged: '' } );
						}
					}
					onColumnFiltersChange={
						( columnFilters ) => {
							const newValue = Array.isArray( columnFilters ) && columnFilters.length > 0 ? JSON.stringify( columnFiltersToFlatFilters( columnFilters ) ) : '';
							updateQueryString( { hizzlewp_filters: newValue, paged: '' } );
						}
					}
					getRowId={ ( row ) => getRawValue( row.id as string ) }
					searchLabel={ labels?.search_items || 'Search' }
					bulkActions={ <Header query={ preparedQuery } /> }
					slotName={ `${ namespace }/${ collection }` }
					filtersButton={
						<ErrorBoundary>
							<FiltersButton />
						</ErrorBoundary>
					}
				/>
			</ErrorBoundary>
		</>
	);
}
