/**
 * External dependencies
 */
import { v4 as uuid } from 'uuid';

/**
 * WordPress dependencies
 */
import apiFetch from '@wordpress/api-fetch';
import { addCollectionQueryArgs as addQueryArgs, encodeRestSegment } from '../../request';

/**
 * Internal dependencies
 */
import { CollectionRecordKey } from '../../../types';
import { DEFAULT_CONTEXT, DEFAULT_ENTITY_KEY, STORE_NAME } from '../../../constants';
import type { CollectionAction } from '..';
import { getNestedValue, setNestedValue, isNewCollectionRecordKey } from '../../../utils';

export type SaveCollectionRecordAction = CollectionAction & {
    /**
     * The type of the action.
     */
    type: 'SAVE_COLLECTION_RECORD_START' | 'SAVE_COLLECTION_RECORD_FINISH';

    /**
     * The ID of the record to save.
     */
    recordId: CollectionRecordKey;

    /**
     * The error that occurred during the saving.
     */
    error?: Error;
};

/**
 * Action triggered to save an collection record.
 *
 * @param {string}   namespace    Namespace of the collection.
 * @param {string}   collection   Collection name.
 * @param {Object}   data         Record to be saved.
 * @param {Object}   options      Options for the action.
 * @param {boolean}  options.throwOnError If false, this action suppresses all
 *                                the exceptions. Defaults to false.
 * @param {string}   options.context Response context and cache to update. Defaults to view.
 * @param {Function} options.fetchHandler The fetch handler to use. Defaults to apiFetch.
 */
export const saveCollectionRecord =
    (
        namespace: string,
        collection: string,
        data: Record<string, any>,
        {
            throwOnError = true,
            fetchHandler = apiFetch,
            _skipStartFinish = false,
            context = DEFAULT_CONTEXT,
        } = {}
    ) =>
        async ( { select, resolveSelect, dispatch } ) => {
            const collectionConfig = await resolveSelect.getCollectionConfig( namespace, collection );

            if ( !collectionConfig ) {
                return;
            }

            const recordId = data[ collectionConfig.key || DEFAULT_ENTITY_KEY ];

            const lock = await dispatch.__unstableAcquireStoreLock(
                STORE_NAME,
                [ 'collections', 'records', namespace, collection, recordId || uuid() ],
                { exclusive: true }
            );

            try {
                // Evaluate optimized edits.
                // (Function edits that should be evaluated on save to avoid expensive computations on every edit.)
                for ( const [ key, value ] of Object.entries( data ) ) {
                    if ( typeof value === 'function' ) {
                        const evaluatedValue = value(
                            select.getEditedCollectionRecord( namespace, collection, recordId )
                        );
                        dispatch.editCollectionRecord(
                            namespace,
                            collection,
                            recordId,
                            {
                                [ key ]: evaluatedValue,
                            },
                            { undoIgnore: true }
                        );
                        data[ key ] = evaluatedValue;
                    }

                    if ( data[ key ] && typeof data[ key ] === 'object' && 'raw' in data[ key ] ) {
                        data[ key ] = data[ key ].raw;
                    }
                }

                if ( !_skipStartFinish ) {
                    dispatch( {
                        type: 'SAVE_COLLECTION_RECORD_START',
                        namespace,
                        collection,
                        recordId,
                    } );
                }
                let updatedRecord;
                let error;
                let hasError = false;
                try {
                    const path = `${ collectionConfig.baseURL }${ recordId ? '/' + encodeRestSegment( recordId ) : '' }`;

                    updatedRecord = await fetchHandler( {
                        path: addQueryArgs( path, { context } ),
                        method: recordId ? 'PUT' : 'POST',
                        data: { ...data, context },
                    } );
                    dispatch.receiveCollectionRecords(
                        namespace,
                        collection,
                        updatedRecord,
                        { context },
                        undefined,
                        true,
                        data,
                        collectionConfig.key,
                    );
                    // For new records, the server returns the created record with its real ID.
                    // Pre-resolve getCollectionRecord so it doesn't trigger a redundant refetch.
                    if ( !recordId ) {
                        const entityIdKey = collectionConfig.key || DEFAULT_ENTITY_KEY;
                        const newRecordId = updatedRecord[ entityIdKey ];
                        if ( newRecordId ) {
                            dispatch.finishResolution( 'getCollectionRecord', [ namespace, collection, newRecordId, { context } ] );
                            if ( context === DEFAULT_CONTEXT ) {
                                dispatch.finishResolution( 'getCollectionRecord', [ namespace, collection, newRecordId ] );
                            }
                        }
                    }
                } catch ( _error ) {
                    hasError = true;
                    error = _error;
                }
                if ( !_skipStartFinish ) {
                    dispatch( {
                        type: 'SAVE_COLLECTION_RECORD_FINISH',
                        namespace,
                        collection,
                        recordId,
                        error,
                    } );
                }

                if ( hasError && throwOnError ) {
                    throw error;
                }

                return updatedRecord;
            } finally {
                dispatch.__unstableReleaseStoreLock( lock );
            }
        };

/**
 * Action triggered to save a collection record's edits.
 *
 * @param {string}  namespace     Namespace of the collection.
 * @param {string}  collection    Collection name.
 * @param {Object}  recordId ID of the record.
 * @param {Object=} options  Saving options.
 */
export const saveEditedCollectionRecord =
    ( namespace: string, collection: string, recordId: CollectionRecordKey, options: { throwOnError?: boolean, fetchHandler?: typeof apiFetch, extraData?: Record<string, any>, context?: string } = {} ) =>
        async ( { select, dispatch, resolveSelect } ) => {
            const isNew = isNewCollectionRecordKey( recordId );

            if ( !isNew && !select.hasEditsForCollectionRecord( namespace, collection, recordId ) ) {
                return;
            }
            const collectionConfig = await resolveSelect.getCollectionConfig( namespace, collection );
            if ( !collectionConfig ) {
                return;
            }
            const entityIdKey = collectionConfig.key || DEFAULT_ENTITY_KEY;

            const { extraData, ...saveOptions } = options;

            const edits = select.getCollectionRecordNonTransientEdits(
                namespace,
                collection,
                recordId
            );

            let record: Record<string, any>;
            if ( isNew ) {
                // For new records, omit the temporary key so the server treats this as a CREATE.
                record = { ...edits, ...extraData };
            } else {
                record = { [ entityIdKey ]: recordId, ...edits, ...extraData };
            }

            if ( isNew ) {
                // Track the saving state under the temporary new-record key so that
                // `isSavingCollectionRecord( ..., recordId )` returns the correct value.
                dispatch( {
                    type: 'SAVE_COLLECTION_RECORD_START',
                    namespace,
                    collection,
                    recordId,
                } );

                let updatedRecord: Record<string, any> | undefined;
                let thrownError: Error | undefined;

                try {
                    updatedRecord = await dispatch.saveCollectionRecord(
                        namespace,
                        collection,
                        record,
                        { ...saveOptions, throwOnError: true, _skipStartFinish: true }
                    );
                    // Clear the draft edits now that the record is persisted.
                    dispatch.clearCollectionRecordEdits( namespace, collection, recordId );
                } catch ( err ) {
                    thrownError = err as Error;
                }

                dispatch( {
                    type: 'SAVE_COLLECTION_RECORD_FINISH',
                    namespace,
                    collection,
                    recordId,
                    error: thrownError,
                } );

                if ( thrownError && saveOptions.throwOnError !== false ) {
                    throw thrownError;
                }

                return updatedRecord;
            }

            return await dispatch.saveCollectionRecord( namespace, collection, record, saveOptions );
        };

/**
 * Action triggered to save only specified properties for the collection record.
 *
 * @param {string}        namespace   Namespace of the collection.
 * @param {string}        collection  Collection name.
 * @param {number|string} recordId    ID of the record.
 * @param {Array}         itemsToSave List of record properties or property paths to save.
 * @param {Object}        options     Saving options.
 */
export const saveSpecifiedCollectionRecordEdits =
    ( namespace: string, collection: string, recordId: CollectionRecordKey, itemsToSave: string[], options: Record<string, any> ) =>
        async ( { select, dispatch, resolveSelect } ) => {
            if ( !select.hasEditsForCollectionRecord( namespace, collection, recordId ) ) {
                return;
            }
            const edits = select.getCollectionRecordEdits(
                namespace,
                collection,
                recordId
            );
            const editsToSave = {};

            for ( const item of itemsToSave ) {
                setNestedValue( editsToSave, item, getNestedValue( edits, item ) );
            }

            const collectionConfig = await resolveSelect.getCollectionConfig( namespace, collection );

            const collectionIdKey = collectionConfig?.key || DEFAULT_ENTITY_KEY;

            // If a record key is provided then update the existing record.
            // This necessitates providing `recordKey` to saveCollectionRecord as part of the
            // `record` argument (here called `editsToSave`) to stop that action creating
            // a new record and instead cause it to update the existing record.
            if ( recordId ) {
                editsToSave[ collectionIdKey ] = recordId;
            }
            return await dispatch.saveCollectionRecord(
                namespace,
                collection,
                editsToSave,
                options
            );
        };

/**
 * Action triggered to bulk update collection records.
 *
 * @param {string}        namespace   Namespace of the collection.
 * @param {string}        collection  Collection name.
 * @param {Record<string, any>} query Query object. We'll use the query to determine which records to update.
 * @param {Record<string, any>} data  Data to update the records with.
 * @param {Object}        options     Saving options.
 * @param {boolean}       options.throwOnError If false, this action suppresses all
 *                                the exceptions. Defaults to false.
 * @param {Function} options.fetchHandler The fetch handler to use. Defaults to apiFetch.
 */
export const bulkUpdateCollectionRecords =
    (
        namespace: string,
        collection: string,
        query: Record<string, any>,
        data: Record<string, any>,
        {
            throwOnError = true,
            fetchHandler = apiFetch
        } = {}
    ) =>
        async ( { dispatch, resolveSelect } ) => {
            const collectionConfig = await resolveSelect.getCollectionConfig( namespace, collection );

            if ( !collectionConfig ) {
                return;
            }

            const lock = await dispatch.__unstableAcquireStoreLock(
                STORE_NAME,
                [ 'collections', 'records', namespace, collection ],
                { exclusive: true }
            );

            try {
                dispatch( {
                    type: 'DO_BULK_UPDATE_COLLECTION_RECORDS_START',
                    namespace,
                    collection,
                    query,
                    data,
                } );
                let response;
                let error;
                let hasError = false;
                try {

                    response = await fetchHandler( {
                        path: collectionConfig.baseURL,
                        method: 'PATCH',
                        data: {
                            ...query,
                            bulk_update: data,
                        },
                    } );
                } catch ( _error ) {
                    hasError = true;
                    error = _error;
                }

                dispatch( {
                    type: 'DO_BULK_UPDATE_COLLECTION_RECORDS_FINISH',
                    namespace,
                    collection,
                    query,
                    data,
                    error,
                    invalidateCache: !hasError,
                } );

                if ( hasError && throwOnError ) {
                    throw error;
                }

                return response;
            } finally {
                dispatch.__unstableReleaseStoreLock( lock );
            }
        };
