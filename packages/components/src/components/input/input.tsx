/**
 * External dependencies
 */
import React, { useRef } from 'react';

/**
 * Wordpress dependancies.
 */
import {
	__experimentalInputControl as InputControl,
	__experimentalInputControlPrefixWrapper as InputControlPrefixWrapper,
	__experimentalInputControlSuffixWrapper as InputControlSuffixWrapper,
	Button,
	Dropdown,
	DateTimePicker,
	DatePicker,
} from '@wordpress/components';
import type { InputControlProps } from '@wordpress/components/src/input-control/types';
import { calendar } from '@wordpress/icons';
import { format } from '@wordpress/date';

/**
 * Local dependencies.
 */
import { useMergeTags, smartTag } from '../hooks';

/**
 * Input types.
 */
export const inputTypes = [
	'number',
	'search',
	'email',
	'password',
	'tel',
	'url',
];

export interface InputSettingProps extends InputControlProps {
	/**
	 * The setting configuration object.
	 */
	setting: Record<string, string>;

	/**
	 * Array of available smart tags that can be inserted into the input.
	 */
	availableSmartTags?: smartTag[];
}

const DATE_COMPONENTS = {
	'datetime-local': {
		component: DateTimePicker,
		// Convert to ISO 8601 format.
		format: 'c',
		icon: calendar,
	},
	date: {
		component: DatePicker,
		format: 'Y-m-d',
		icon: calendar,
	},
}

/**
 * Displays an input setting
 *
 * @param {Object} props
 * @param {Function} props.attributes The attributes
 * @param {Object} props.setting The setting object.
 * @param {Array} props.availableSmartTags The available smart tags.
 * @return {JSX.Element}
 */
export const InputSetting: React.FC<InputSettingProps> = ( {
	setting,
	availableSmartTags,
	isPressEnterToChange = true,
	...attributes
} ) => {
	const inputRef = useRef<HTMLInputElement>(null);
	const selectionRef = useRef<{
		value: string;
		start: number;
		end: number;
		saved: typeof attributes.value;
	} | null>(null);

	/** Capture the draft and selection before the picker takes focus from the field. */
	function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
		const { value, selectionStart, selectionEnd } = event.currentTarget;
		selectionRef.current = {
			value,
			start: selectionStart ?? value.length,
			end: selectionEnd ?? value.length,
			saved: attributes.value,
		};
		attributes.onBlur?.(event);
	}

	/** Inserts exactly the chosen tag and returns the caret to the field. */
	function onMergeTagClick(mergeTag: string) {
		const input = inputRef.current;
		const selection = selectionRef.current;
		selectionRef.current = null;
		const useSelection =
			selection &&
			(selection.saved === attributes.value ||
				selection.value === attributes.value);
		const value = useSelection
			? selection.value
			: (input?.value ?? attributes.value ?? '');
		const start = useSelection
			? selection.start
			: (input?.selectionStart ?? value.length);
		const end = useSelection
			? selection.end
			: (input?.selectionEnd ?? value.length);
		const nextValue = value.slice(0, start) + mergeTag + value.slice(end);

		// @ts-expect-error The tag picker does not produce a native input event.
		attributes.onChange?.(nextValue);
		input?.ownerDocument.defaultView?.requestAnimationFrame(() => {
			if (inputRef.current !== input || input.value !== nextValue) {
				return;
			}
			input.focus();
			if (input.selectionStart !== null) {
				const caret = start + mergeTag.length;
				input.setSelectionRange(caret, caret);
			}
		});
	}

	const mergeTagSuffix = useMergeTags( {
		availableSmartTags,
		onMergeTagClick,
		openingDelimiter: setting.merge_tag_opening_delimiter,
		closingDelimiter: setting.merge_tag_closing_delimiter,
	} );

	// Merge tags.
	if (
		typeof attributes.suffix === 'string' ||
		attributes.suffix instanceof String
	) {
		attributes.suffix = (
			<InputControlSuffixWrapper>
				{ attributes.suffix }
			</InputControlSuffixWrapper>
		);
	} else if ( !setting.disabled && mergeTagSuffix && !attributes.suffix ) {
		attributes.suffix = mergeTagSuffix;
	}

	if ( Object.keys( DATE_COMPONENTS ).includes( setting.type ) ) {
		const date = DATE_COMPONENTS[ setting.type as keyof typeof DATE_COMPONENTS ];
		const DateComponent = date.component;

		attributes.suffix = (
			<InputControlSuffixWrapper>
				<Dropdown
					popoverProps={ { placement: 'bottom-start' } }
					renderToggle={ ( { isOpen, onToggle } ) => (
						<Button
							onClick={ onToggle }
							aria-expanded={ isOpen }
							icon={ date.icon }
						/>
					) }
					renderContent={ () => (
						<DateComponent
							currentDate={ attributes.value }
							onChange={ ( newDate: string | null ) => {
								if ( newDate && date.format ) {
									console.log( newDate )
									newDate = format( date.format, newDate );
								}
								if ( attributes.onChange ) {
									// @ts-expect-error Event handler is not needed.
									attributes.onChange( newDate || '' );
								}
							} }
						/>
					) }
				/>
			</InputControlSuffixWrapper>
		);
	}

	if ( setting.disabled ) {
		attributes.readOnly = true;
		attributes.onFocus = ( e ) => e.target.select();

		if ( setting.value ) {
			attributes.value = setting.value;
		}
	}

	// Prefix.
	if (
		typeof attributes.prefix === 'string' ||
		attributes.prefix instanceof String
	) {
		attributes.prefix = (
			<InputControlPrefixWrapper>
				{ attributes.prefix }
			</InputControlPrefixWrapper>
		);
	}

	return (
		<InputControl
			{ ...attributes }
			ref={ inputRef }
			onBlur={ handleBlur }
			type={ inputTypes.includes( setting.type ) ? setting.type : 'text' }
			placeholder={ setting.placeholder ? setting.placeholder : '' }
			isPressEnterToChange={ isPressEnterToChange }
			__next40pxDefaultSize
		/>
	);
};
