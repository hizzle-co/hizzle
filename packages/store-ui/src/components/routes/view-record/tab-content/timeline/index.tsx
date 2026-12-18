import React, { useMemo } from 'react';
import { CardBody } from '@wordpress/components';
import { useCollectionRecordTabContent } from '@hizzlewp/store';
import type {
	CollectionRecordKey,
	CollectionTimelineTab,
	CollectionTimelineEntry,
} from '@hizzlewp/store';
import { ErrorBoundary, Timeline, ImageOrIcon } from '@hizzlewp/components';
import type { TimelineEntry } from '@hizzlewp/components';
import { TimelineContent } from './content';

interface RecordTimelineProps {
	/** Collection namespace. */
	namespace: string;
	/** Collection name. */
	collection: string;
	/** Current record identifier. */
	recordId: CollectionRecordKey;
	/** Tab resolver key. */
	tabName: string;
	/** Timeline tab configuration. */
	tab: CollectionTimelineTab;
}

/** Connect the shared timeline to the record-tab cache without introducing a second fetch path. */
export function RecordTimeline( {
	namespace,
	collection,
	recordId,
	tabName,
	tab,
}: RecordTimelineProps ) {
	const data = useCollectionRecordTabContent(
		namespace,
		collection,
		recordId,
		tabName
	);
	const entries = useMemo< TimelineEntry[] >(
		() =>
			( data.data || [] ).map( ( entry: CollectionTimelineEntry ) => ( {
				id: entry.id,
				variant: entry.variant,
				status: entry.status,
				meta: entry.meta,
				action: entry.action,
				logs: entry.logs,
				title: <TimelineContent value={ entry.title } />,
				group: entry.group,
				dateTime: entry.dateTime,
				dateLabel: entry.dateLabel,
				tone: entry.tone,
				icon: entry.icon ? (
					<ImageOrIcon image={ entry.icon } width={ 18 } alt="" />
				) : undefined,
				description:
					entry.description !== undefined &&
					entry.description !== null ? (
						<TimelineContent value={ entry.description } />
					) : undefined,
				details:
					entry.details !== undefined && entry.details !== null ? (
						<TimelineContent value={ entry.details } />
					) : undefined,
				detailsLabel: entry.detailsLabel,
			} ) ),
		[ data.data ]
	);

	return (
		<ErrorBoundary>
			<CardBody>
				<Timeline
					key={ `${ namespace }-${ collection }-${ recordId }-${ tabName }` }
					className="hizzlewp-record-timeline"
					aria-label={ tab.title }
					items={ entries }
					isLoading={ data.isResolving }
					emptyMessage={ tab.emptyMessage }
					error={ data.error?.message }
				/>
			</CardBody>
		</ErrorBoundary>
	);
}
