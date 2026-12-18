import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { useCopyToClipboard } from '@wordpress/compose';
import {
	Button,
	__experimentalHStack as HStack,
	__experimentalText as Text,
} from '@wordpress/components';

/** Recorded output stays plain text, with line numbers and clipboard feedback. */
export function ExecutionLog( { lines }: { lines: string[] } ) {
	const [ copied, setCopied ] = useState( false );
	const copyRef = useCopyToClipboard( lines.join( '\n' ), () =>
		setCopied( true )
	);
	return (
		<div className="hizzlewp-timeline__execution">
			<HStack
				className="hizzlewp-timeline__execution-heading"
				justify="space-between"
			>
				<Text weight={ 500 }>
					Execution output
				</Text>
				<Button
					ref={ copyRef }
					variant="tertiary"
					size="compact"
					onBlur={ () => setCopied( false ) }
				>
					{ copied
						? __( 'Copied', 'hizzle' )
						: __( 'Copy', 'hizzle' ) }
				</Button>
			</HStack>
			<ol className="hizzlewp-timeline__log-lines">
				{ lines.map( ( line, index ) => (
					<li key={ index }>
						<code>{ line }</code>
					</li>
				) ) }
			</ol>
		</div>
	);
}
