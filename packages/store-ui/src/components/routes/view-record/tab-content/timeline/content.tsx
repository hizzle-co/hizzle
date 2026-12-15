import React from 'react';
import { sanitizeHtml } from '@hizzlewp/components';
import { updateQueryString } from '@hizzlewp/history';
import type { CollectionTimelineContent } from '@hizzlewp/store';

/** Render plain content as React text and explicitly rendered HTML through the shared sanitizer. */
export function TimelineContent( {
	value,
}: {
	value: CollectionTimelineContent | React.ReactElement;
} ) {
	if ( React.isValidElement( value ) ) return value;
	if ( typeof value !== 'object' || value === null ) return <>{ value }</>;
	const html = value.rendered.replace(
		/data-navigate-collection/g,
		'href="#" data-navigate-collection'
	);
	return (
		<span
			dangerouslySetInnerHTML={ { __html: sanitizeHtml( html ) } }
			onClick={ ( event ) => {
				if ( !( event.target instanceof Element ) ) return;
				const link = event.target.closest(
					'a[data-navigate-collection]'
				);
				const path = link?.getAttribute( 'data-navigate-collection' );
				if ( !path || !event.currentTarget.contains( link ) ) return;
				event.preventDefault();
				event.stopPropagation();
				updateQueryString( {}, path, {} );
			} }
		/>
	);
}
