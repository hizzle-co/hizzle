import React, { useRef, useState } from 'react';
import { Button, Popover } from '@wordpress/components';
import { createPortal } from '@wordpress/element';
import type { DropdownMenuProps } from '@wordpress/components/src/dropdown-menu/types';

interface InlineMergeTagMenuProps extends Omit<
	DropdownMenuProps,
	'children'
> {
	children: ( props: { onClose: () => void } ) => React.ReactNode;
}

/** Render a help-text link with its picker outside the help paragraph and token handlers. */
export function InlineMergeTagMenu( {
	label,
	text,
	toggleProps,
	children,
}: InlineMergeTagMenuProps ) {
	const [ isOpen, setIsOpen ] = useState( false );
	const anchor = useRef< HTMLButtonElement >( null );
	const close = () => setIsOpen( false );
	return (
		<span
			onFocus={ ( event ) => event.stopPropagation() }
			onKeyDown={ ( event ) => event.stopPropagation() }
			onKeyPress={ ( event ) => event.stopPropagation() }
		>
			<Button
				{ ...toggleProps }
				ref={ anchor }
				variant="link"
				aria-label={ label }
				aria-haspopup="dialog"
				aria-expanded={ isOpen }
				// Blurring the token input can collapse suggestions and move this link
				// between pointer-down and click. Open the picker before moving focus.
				onMouseDown={ ( event ) => event.preventDefault() }
				onClick={ ( event ) => {
					event.stopPropagation();
					setIsOpen( ( open ) => ! open );
				} }
			>
				{ text || label }
			</Button>
			{ isOpen &&
				createPortal(
					<Popover
						anchor={ anchor.current }
						onClose={ close }
						onFocusOutside={ () => {
							if (
								! anchor.current?.contains(
									document.activeElement
								)
							)
								close();
						} }
						focusOnMount="firstElement"
					>
						{ children( { onClose: close } ) }
					</Popover>,
					document.body
				) }
		</span>
	);
}
