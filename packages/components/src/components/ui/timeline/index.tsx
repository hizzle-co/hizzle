import React, { useId, useMemo } from 'react';
import { __, _n, sprintf } from '@wordpress/i18n';
import {
	Notice,
	Spinner,
	__experimentalHStack as HStack,
	__experimentalVStack as VStack,
	__experimentalText as Text,
} from '@wordpress/components';
import { TimelineItem } from './timeline-item';
import type { TimelineEntry, TimelineProps } from './types';
import './style.scss';

export type { TimelineEntry, TimelineProps, TimelineTone } from './types';

/** Grouped event history, preserving loaded entries while more history is fetched. */
export function Timeline( {
	items,
	'aria-label': label = 'Activity timeline',
	className,
	isLoading = false,
	loadingMessage = 'Loading activity…',
	emptyMessage = 'No activity yet.',
	error,
	children,
}: TimelineProps ) {
	const id = useId();
	const groups = useMemo( () => {
		const grouped = new Map<string, TimelineEntry[]>();
		items.forEach( ( item ) => {
			const group = item.group || '';
			if ( !grouped.has( group ) ) grouped.set( group, [] );
			grouped.get( group )!.push( item );
		} );
		return Array.from( grouped );
	}, [ items ] );

	return (
		<VStack
			role="region"
			aria-label={ label }
			aria-busy={ isLoading }
			className={ [ 'hizzlewp-timeline', className ]
				.filter( Boolean )
				.join( ' ' ) }
			spacing={ 5 }
		>
			{ error && (
				<Notice status="error" isDismissible={ false }>
					{ error }
				</Notice>
			) }
			{ groups.map( ( [ group, entries ], index ) => (
				<VStack key={ group } spacing={ 3 }>
					{ group && (
						<HStack
							className="hizzlewp-timeline__group-heading"
							spacing={ 3 }
						>
							<Text
								as="h3"
								id={ id + '-' + index }
								weight={ 600 }
							>
								{ group }
							</Text>

							{ entries.length > 1 && (
								<>
									<span
										className="hizzlewp-timeline__group-divider"
										aria-hidden="true"
									/>
									<Text variant="muted" size={ 12 }>
										{ sprintf(
											'%d events',
											entries.length
										) }
									</Text>
								</>
							) }
						</HStack>
					) }
					<ol
						className="hizzlewp-timeline__list"
						role="list"
						aria-labelledby={
							group ? `${ id }-${ index }` : undefined
						}
					>
						{ entries.map( ( item ) => (
							<TimelineItem key={ item.id } item={ item } />
						) ) }
					</ol>
				</VStack>
			) ) }
			{ !items.length && !isLoading && !error && (
				<Text as="div" variant="muted">
					{ emptyMessage }
				</Text>
			) }
			{ isLoading && (
				<HStack role="status" justify="flex-start" spacing={ 2 }>
					<span aria-hidden="true">
						<Spinner />
					</span>
					<Text variant="muted">{ loadingMessage }</Text>
				</HStack>
			) }
			{ children }
		</VStack>
	);
}
