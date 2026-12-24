import React from 'react';
import { __experimentalHStack as HStack } from '@wordpress/components';

/** A wrapping navigation surface for links and adjacent actions. */
export interface NavigationBarProps {
	/** Accessible name for this navigation landmark. */
	label: string;
	children: React.ReactNode;
	className?: string;
	/** Stretch to the width of the surrounding column. */
	fullWidth?: boolean;
	/** Fill the row when the bar does not request an explicit full-width layout. */
	expanded?: boolean;
}

/** Styles the current link using aria-current and the inherited --hizzle-navigation-accent and --hizzle-navigation-accent-background variables. */
export function NavigationBar( { label, children, className, fullWidth = false, expanded = true }: NavigationBarProps ) {
	return (
		<HStack
			as="nav"
			aria-label={ label }
			className={ [ 'hizzlewp-navigation-bar', className ].filter( Boolean ).join( ' ' ) }
			data-full-width={ fullWidth ? 'true' : undefined }
			expanded={ fullWidth || expanded }
			justify="flex-start"
			spacing={ 1 }
			wrap
		>
			{ children }
		</HStack>
	);
}
