import type { DispatchReturn, CurriedSelectorsOf, DispatchFunction } from '@wordpress/data';
import { store } from '.';
import type { UndoManager } from './undo-manager/types';
export * from './undo-manager/types';

export type AnyFunction = ( ...args: any[] ) => any;

/**
 * A saved filter configuration.
 */
export type SavedFilter = {
	/**
	 * The name of the saved filter.
	 */
	name: string;

	/**
	 * The filters to apply.
	 */
	filters: Record<string, string>;

	/**
	 * When the filter was created (timestamp).
	 */
	createdAt: number;
};

/**
 * A prop / field of a record.
 */
export type RecordProp = {
	/** REST contexts in which this field may be returned. */
	context?: string[];

	/**
	 * The prop name, e.g first_name
	 */
	name: string;

	/**
	 * The prop label, e.g First Name
	 */
	label: string;

	/**
	 * Description or help text for the prop
	 */
	description: string;

	/**
	 * Whether the prop can be null
	 */
	nullable: boolean;

	/**
	 * The default value of the prop
	 */
	default?: any;

	/**
	 * The possible values of the prop
	 */
	enum?: string[] | Record<string, string>;

	/**
	 * Whether the prop is read-only
	 */
	readonly: boolean;

	/**
	 * Whether the prop can have multiple values
	 */
	multiple?: boolean;

	/**
	 * Whether the prop is dynamic,
	 * i.e. whether it's a computed value
	 */
	is_dynamic: boolean;

	/**
	 * Whether the prop is a boolean
	 */
	is_boolean: boolean;

	/**
	 * Whether the prop is a number
	 */
	is_numeric: boolean;

	/**
	 * Whether the prop is a float
	 */
	is_float: boolean;

	/**
	 * Whether the prop is a date
	 */
	is_date: boolean;

	/**
	 * Whether the prop is a textarea
	 */
	is_textarea: boolean;

	/**
	 * Whether the prop is saved as a meta field.
	 */
	is_meta: boolean;

	/**
	 * Whether the prop is a token field e.g tags.
	 */
	is_tokens: boolean;

	/**
	 * Whether the prop is a primary field.
	 */
	is_primary: boolean;

	/**
	 * Additional JS props for the prop.
	 */
	js_props?: Record<string, any>;

	/**
	 * Suggestions for the prop, if it's a token field.
	 */
	suggestions?: string[];
}

/**
 * A single tab in the "View record screen".
 */
export type CollectionTabBase = {
	/** Tab title. */
	title: string;
	/** Empty-state text for data-backed tabs. */
	emptyMessage?: string;
};

/** Column definitions for a table tab. */
export type CollectionTabHeaders = {
	/**
	 * The label of the header.
	 */
	label: string;

	/**
	 * The record prop.
	 */
	name: string;

	/**
	 * Whether this is the primary column.
	 */
	is_primary?: boolean;

	/**
	 * Whether this is a badge column.
	 */
	is_badge?: boolean;

	/**
	 * Whether this is a numeric column.
	 */
	is_numeric?: boolean;

	/**
	 * Whether this is a boolean column.
	 */
	is_boolean?: boolean;

	/**
	 * The URL to link to.
	 */
	url?: string;

	/**
	 * The alignment of the column.
	 */
	align?: 'left' | 'center' | 'right';

	/**
	 * Whether this column displays a list of values.
	 */
	is_list?: boolean;

	/**
	 * The item template for each list item.
	 */
	item?: string;

	/**
	 * The arguments for the item template.
	 */
	args?: string[];
}[];

/** A table tab; headers describe rows returned by the existing tab endpoint. */
export type CollectionTableTab = CollectionTabBase & {
	type: 'table';
	headers: CollectionTabHeaders;
};

/** A timeline tab; its endpoint returns an array of CollectionTimelineEntry records. */
export type CollectionTimelineTab = CollectionTabBase & {
	type: 'timeline';
};

/** An extension-provided tab rendered through the existing Slot/Fill interface. */
export type CollectionSlotTab = CollectionTabBase & {
	type: 'slot';
};

/** Plain text by default; opt into sanitized HTML with an explicit rendered value. */
export type CollectionTimelineContent = string | number | { rendered: string };

/** Serializable event returned by a timeline tab callback, already ordered for display. */
export interface CollectionTimelineEntry {
	/** Stable ID; prefix with the source when combining logs and tasks. */
	id: string | number;
	/** Optional presentation and output for run cards. */
	variant?: 'compact' | 'card';
	status?: string;
	meta?: string;
	action?: { label: string; href: string };
	logs?: string[];
	/** Short event description, optionally with formatted navigation links. */
	title: CollectionTimelineContent;
	/** Optional localized day/group label. */
	group?: string;
	/** ISO timestamp for the time element. */
	dateTime?: string;
	/** Localized visible date/time. */
	dateLabel?: string;
	/** Decorative dashicon name or image URL. */
	icon?: string;
	/** Optional supporting information. */
	description?: CollectionTimelineContent;
	/** Optional collapsed details, such as an error reason. */
	details?: CollectionTimelineContent;
	/** Accessible label for the details toggle. */
	detailsLabel?: string;
	/** Emphasis supplements the text; it does not determine the event label. */
	tone?: 'neutral' | 'success' | 'warning' | 'error';
}

/** Supported built-in record tabs and the extension slot. */
export type CollectionTab =
	CollectionTableTab | CollectionTimelineTab | CollectionSlotTab;

/**
 * The config of a collection.
 */
export type CollectionConfig = {
	/** Resolved collection permissions; omitted by older datastore versions. */
	permissions?: Partial<Record<'create' | 'edit' | 'delete', boolean>>;

	/**
	 * The properties of the collection.
	 */
	props: RecordProp[];

	/**
	 * The properties to ignore.
	 */
	ignore: string[];

	/**
	 * The properties to hide (from the edit screen).
	 */
	hidden: string[];

	/**
	 * Additional routes for the collection.
	 */
	routes: {
		[ route: string ]: {
			/**
			 * The title shown in the admin menu.
			 */
			title: string;

			/**
			 * The href of the route.
			 */
			href?: string;
		};
	};

	/**
	 * The labels for the collection.
	 */
	labels: {
		/**
		 * The name of the collection, e.g, Subscribers.
		 */
		name?: string;

		/**
		 * The singular name of the collection, e.g, Subscriber.
		 */
		singular_name?: string;

		/**
		 * The add new text, e.g, Add New.
		 */
		add_new?: string;

		/**
		 * The add new item text, e.g, Add New Subscriber.
		 */
		add_new_item?: string;

		/**
		 * The edit item text, e.g, Edit Subscriber.
		 */
		edit_item?: string;

		/**
		 * The new item text, e.g, New Subscriber.
		 */
		new_item?: string;

		/**
		 * The view item text, e.g, View Subscriber.
		 */
		view_item?: string;

		/**
		 * The view items text, e.g, View Subscribers.
		 */
		view_items?: string;

		/**
		 * The search items text, e.g, Search Subscribers.
		 */
		search_items?: string;

		/**
		 * The not found text, e.g, No subscribers found.
		 */
		not_found?: string;

		/**
		 * The import text, e.g, Import Subscribers.
		 */
		import?: string;

		/**
		 * The save item text, e.g, Save Subscriber.
		 */
		save_item?: string;
	};

	/**
	 * The extra setting fields for the collection.
	 */
	settings: Record<string, any> | null;

	/**
	 * The key of the collection.
	 */
	key: string;

	/**
	 * The namespace of the collection, e.g, noptin.
	 */
	namespace: string;

	/**
	 * The collection name, e.g, subscribers.
	 */
	collection: string;

	/**
	 * The singular name of the collection, e.g, subscriber.
	 */
	singular_name: string;

	/**
	 * The base URL of the collection.
	 */
	baseURL: string;

	/**
	 * Default params added to the base URL when fetching data.
	 */
	baseURLParams: Record<string, any>;

	/**
	 * Edits that do not persist in the database.
	 */
	transientEdits: Record<string, any>;

	/**
	 * Edits that are merged before being saved to the database.
	 */
	mergedEdits: Record<string, any>;

	/**
	 * The primary property of the entity, e.g, email.
	 */
	id_prop: string;

	/**
	 * Whether the collection supports pagination.
	 */
	supportsPagination: boolean;

	/**
	 * "View record screen" tabs.
	 */
	tabs?: {
		[ tabName: string ]: CollectionTab
	};

	/**
	 * Fills for the collection.
	 */
	fills?: {
		/**
		 * The slot name.
		 */
		name: string;

		/**
		 * The content of the fill.
		 */
		content?: string;

		/**
		 * The upsell to display.
		 */
		upsell?: {
			/**
			 * The text of the button.
			 */
			buttonText: string;

			/**
			 * The URL to link to.
			 */
			buttonURL: string;

			/**
			 * The content of the upsell.
			 */
			content: string;
		};
	}[];

	/**
	 * Badge props for the collection.
	 */
	badges?: string[];

	/**
	 * Default filters for the collection.
	 */
	defaultFilters?: Record<string, string>;

	/**
	 * Extra properties for the collection.
	 */
	[ extra: string ]: any;
};

/**
 * Interface for the state of an API request.
 */
export type API_STATE = {
	/**
	 * Whether the request is pending.
	 */
	pending: boolean;

	/**
	 * The error that occurred during the request.
	 */
	error: Error;
};

/**
 * The key for collection records. Usually a number if the key field is 'id'.
 */
export type CollectionRecordKey = string | number;

/**
 * The REST API context parameter.
 */
export type API_CONTEXT = 'view' | 'edit';

/**
 * The type of a collection record.
 */
export type CollectionRecord = Record<string, any>;

/**
 * This is an incomplete, high-level approximation of the State type.
 */
export interface State {
	/**
	 * The different collections.
	 */
	collections: {
		/**
		 * The collection configs, grouped by namespace and collection name.
		 */
		config: {
			[ namespace: string ]: {
				[ collection: string ]: CollectionConfig;
			};
		};

		/**
		 * Collection records grouped by the namespace and collection name.
		 *
		 * @example
		 *
		 * ```ts
		 * // returns state.collections.records.noptin.subscribers
		 * const records = getCollectionRecords( state, 'noptin', 'subscribers' );
		 * ```
		 */
		records: {
			[ namespace: string ]: {
				/**
				 * Each record is grouped by collection name.
				 */
				[ collection: string ]: {
					/**
					 * Record of edits for the entity, keyed by entity ID.
					 */
					edits: Record<CollectionRecordKey, Partial<CollectionRecord>>;

					/**
					 * Record of saving states for the entity, keyed by entity ID.
					 */
					saving: Record<
						CollectionRecordKey,
						Partial<API_STATE>
					>;

					/**
					 * Record of deleting states for the entity, keyed by entity ID.
					 */
					deleting: Record<CollectionRecordKey, Partial<API_STATE>>;

					/**
					 * Record of remote actions for the entity, keyed by action name.
					 */
					remoteActions: Record<string, Record<CollectionRecordKey, Partial<API_STATE>>>;

					/**
					 * Data for entity queries.
					 */
					queriedData: {
						/**
						 * Items returned by queries, grouped by context and item ID.
						 */
						items: Record<API_CONTEXT, Record<CollectionRecordKey, CollectionRecord>>;

						/**
						 * Tracks whether an item has all its fields or is incomplete, grouped by context and item ID.
						 */
						itemIsComplete: Record<API_CONTEXT, Record<CollectionRecordKey, boolean>>;

						/**
						 * Data to display in the record tabs.
						 */
						tabs: {
							[ recordId: CollectionRecordKey ]: {
								[ tabName: string ]: any
							}
						};

						/**
						 * Query results as arrays of item IDs, grouped by context and query string.
						 */
						queries: {
							/**
							 * Queries grouped by context, e.g, view or edit.
							 */
							[ context: string ]: {

								/**
								 * Queries grouped by query string.
								 */
								[ query: string ]: {
									/**
									 * The IDs of the items in the query.
									 */
									itemIds: CollectionRecordKey[];

									/**
									 * Meta information about the query.
									 */
									meta: {
										/**
										 * The total number of items in the query.
										 */
										totalItems?: number;

										/**
										 * The total number of pages in the query.
										 */
										totalPages?: number;
									};

									/**
									 * The IDs of the selected items in the query.
									 */
									selected: Record<CollectionRecordKey, boolean>;

									/**
									 * Whether all matching records in the query are selected,
									 * e.g, the current page might be displaying a subset of the total matching records.
									 */
									allSelected: boolean;
								};
							};
						};
					};
				};
			}
		};
	};

	/**
	 * The undo manager.
	 */
	undoManager: UndoManager;

	/**
	 * The user permissions.
	 */
	userPermissions: Record<string, boolean>;

	/**
	 * A reference to the edits.
	 */
	editsReference: Record<string, any>;
}

export type StoreConfig = typeof store;

export type ThunkArgs = {
	select: CurriedSelectorsOf<StoreConfig>;
	dispatch: DispatchFunction;
};

export type StoreDispatch = DispatchReturn<StoreConfig>;
