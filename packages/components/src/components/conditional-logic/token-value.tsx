import React from 'react';
import { FormTokenField } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { useMergeTags, smartTag } from '../hooks';
import type { SelectOption } from '../select';
import { parseConditionTokens, serializeConditionTokens } from './token-values';

interface ConditionalTokenValueProps {
	value?: string;
	onChange: ( value: string ) => void;
	options: SelectOption[];
	suggestions?: string[];
	availableSmartTags: smartTag[];
}

/** Edit list comparisons while retaining the persisted string and dynamic expressions. */
export function ConditionalTokenValue( {
	value,
	onChange,
	options,
	suggestions = [],
	availableSmartTags,
}: ConditionalTokenValueProps ) {
	const tokens = parseConditionTokens( value );
	const mergeTagLink = useMergeTags( {
		availableSmartTags,
		onMergeTagClick: ( mergeTag ) =>
			onChange( serializeConditionTokens( [ ...tokens, mergeTag ] ) ),
		icon: null,
		inline: true,
		label: __( 'Insert dynamic value', 'newsletter-optin-box' ),
		text: __( 'Insert dynamic value', 'newsletter-optin-box' ),
		toggleProps: { variant: 'link' },
	} );

	return (
		<FormTokenField
			label={ __( 'Value', 'newsletter-optin-box' ) }
			value={ tokens }
			suggestions={ [
				...new Set( [
					...options.map( ( option ) => option.value ),
					...suggestions,
				] ),
			].filter( Boolean ) }
			displayTransform={ ( token ) =>
				options.find( ( option ) => option.value === token )?.label ??
				token
			}
			onChange={ ( values ) =>
				onChange(
					serializeConditionTokens(
						values.map( ( token ) =>
							typeof token === 'string' ? token : token.value
						)
					)
				)
			}
			help={ mergeTagLink }
			tokenizeOnBlur
			__experimentalExpandOnFocus
			__nextHasNoMarginBottom
			__next40pxDefaultSize
		/>
	);
}
