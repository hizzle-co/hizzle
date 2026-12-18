import React, { useId, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { chevronUp, chevronDown, external } from '@wordpress/icons';
import {
	Button,
	__experimentalHStack as HStack,
	__experimentalVStack as VStack,
	__experimentalText as Text,
} from '@wordpress/components';
import { ExecutionLog } from './execution-log';
import type { TimelineEntry } from './types';

/** A rail-aligned event, with optional run metadata and collapsed output. */
export function TimelineItem( { item }: { item: TimelineEntry } ) {
	const [ expanded, setExpanded ] = useState( false );
	const detailsId = useId();
	const logs = item.logs || [];
	const hasLogs = logs.length > 0;
	const hasDetails = hasLogs || item.details != null;
	const card = item.variant === 'card';
	return (
		<li
			className={ [
				'hizzlewp-timeline__item',
				'hizzlewp-timeline__item--' + ( item.tone || 'neutral' ),
				card ? 'hizzlewp-timeline__item--card' : '',
			]
				.filter( Boolean )
				.join( ' ' ) }
		>
			<span className="hizzlewp-timeline__marker" aria-hidden="true">
				{ item.icon || <span className="hizzlewp-timeline__dot" /> }
			</span>
			<VStack className="hizzlewp-timeline__content" spacing={ 1 }>
				<HStack
					alignment="top"
					justify="space-between"
					spacing={ 3 }
					wrap
				>
					<HStack
						justify="flex-start"
						spacing={ 2 }
						wrap
						expanded={ false }
					>
						<Text as="div" weight={ 600 } size={ 14 }>
							{ item.title }
						</Text>
						{ item.status && (
							<span className="hizzlewp-timeline__status">
								{ item.status }
							</span>
						) }
						{ item.meta && (
							<span className="hizzlewp-timeline__meta">
								{ item.meta }
							</span>
						) }
					</HStack>
					{ item.dateLabel != null && (
						<Text
							as="time"
							dateTime={ item.dateTime }
							variant="muted"
							size={ 12 }
						>
							{ item.dateLabel }
						</Text>
					) }
				</HStack>
				{ ( item.description != null || hasDetails || item.action ) && (
					<HStack justify="space-between" spacing={ 3 } wrap>
						{ item.description != null && (
							<Text
								as="div"
								variant="muted"
								className="hizzlewp-timeline__description"
							>
								{ item.description }
							</Text>
						) }
						{ ( hasDetails || item.action ) && (
							<HStack
								justify="flex-end"
								spacing={ 3 }
								expanded={ false }
								wrap
							>
								{ hasDetails && (
									<Button
										className="hizzlewp-timeline__toggle"
										variant="tertiary"
										size="compact"
										icon={
											expanded ? chevronUp : chevronDown
										}
										aria-expanded={ expanded }
										aria-controls={ detailsId }
										aria-label={ item.detailsLabel }
										onClick={ () =>
											setExpanded( !expanded )
										}
									>
										{ hasLogs
											? expanded
												? 'Hide logs'
												: 'Show logs'
											: expanded
												? 'Hide details'
												: 'Show details'
										}
									</Button>
								) }
								{ item.action && (
									<Button
										className="hizzlewp-timeline__action"
										variant="tertiary"
										size="compact"
										href={ item.action.href }
										icon={ external }
										iconPosition="right"
									>
										{ item.action.label }
									</Button>
								) }
							</HStack>
						) }
					</HStack>
				) }
				{ hasDetails && (
					<div
						id={ detailsId }
						className={
							'hizzlewp-timeline__details' +
							( hasLogs
								? ' hizzlewp-timeline__details--logs'
								: '' )
						}
						hidden={ !expanded }
					>
						{ hasLogs ? (
							<ExecutionLog lines={ logs } />
						) : (
							item.details
						) }
					</div>
				) }
			</VStack>
		</li>
	);
}
