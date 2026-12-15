import type React from 'react';

/** Semantic emphasis for an event marker. */
export type TimelineTone = 'neutral' | 'success' | 'warning' | 'error';

/** One event; dates and descriptions are prepared by the consuming screen. */
export interface TimelineEntry {
	/** Stable identity, including a source prefix when combining data sources. */
	id: string | number;
	/** Optional run-summary marker; routine events render directly alongside the rail. */
	variant?: 'compact' | 'card';
	status?: React.ReactNode;
	meta?: React.ReactNode;
	action?: { label: string; href: string };
	/** Plain execution output in recorded order. */
	logs?: string[];
	/** Short event description; React nodes may include navigation links. */
	title: React.ReactNode;
	/** Optional localized group label, such as Today or December 8, 2026. */
	group?: string;
	/** Machine-readable ISO date for the time element. */
	dateTime?: string;
	/** Visible, localized time or date; the component does not parse dates. */
	dateLabel?: React.ReactNode;
	/** Decorative icon; omitted icons use a small dot. */
	icon?: React.ReactNode;
	/** Optional supporting information displayed below the title. */
	description?: React.ReactNode;
	/** Optional expandable details, such as an error message or execution inputs. */
	details?: React.ReactNode;
	/** Accessible label for this event's details toggle. */
	detailsLabel?: string;
	/** Marker emphasis; the title must also communicate the event's meaning. */
	tone?: TimelineTone;
}

/** Presentation-only timeline: consumers own fetching, ordering, and pagination. */
export interface TimelineProps {
	/** Entries in display order. Groups retain their first appearance order. */
	items: TimelineEntry[];
	/** Accessible name for the timeline. */
	'aria-label'?: string;
	/** Additional class for screen-specific adjustments. */
	className?: string;
	/** Whether initial loading or background pagination is in progress. */
	isLoading?: boolean;
	/** Accessible loading message. */
	loadingMessage?: string;
	/** Content displayed when there are no entries and loading has finished. */
	emptyMessage?: React.ReactNode;
	/** Optional error notice; already loaded entries remain visible. */
	error?: React.ReactNode;
	/** Footer controls, such as Load more or a retry action. */
	children?: React.ReactNode;
}
