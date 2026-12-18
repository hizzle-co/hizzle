import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import {
	__experimentalHStack as HStack,
	__experimentalVStack as VStack,
	__experimentalHeading as Heading,
	__experimentalText as Text,
} from '@wordpress/components';
import { Badge } from '@hizzlewp/components';
import { getRawValue, useCollectionRecord, useProvidedCollectionConfig, useProvidedRecordId } from '@hizzlewp/store';

/** Identity fields use React text rendering, including REST raw/rendered pairs. */
const getText = ( value: unknown ): string => {
	const raw = getRawValue( value as any );
	if ( typeof raw === 'string' ) return raw.trim();
	if ( typeof raw === 'number' ) return String( raw );
	if ( raw && typeof raw === 'object' && typeof raw.rendered === 'string' ) return raw.rendered.trim();
	return '';
};

const RecordAvatar = ( { src, initials }: { src: string; initials: string } ) => {
	const [ failed, setFailed ] = useState( false );
	return (
		<span className="hizzlewp-record-header__avatar" aria-hidden="true">
			{ src && !failed ? <img src={ src } alt="" onError={ () => setFailed( true ) } /> : initials }
		</span>
	);
};

/** A compact identity summary shared by every tab of a record. */
export const RecordHeader = () => {
	const { config: { namespace, collection, labels, props } } = useProvidedCollectionConfig();
	const recordId = useProvidedRecordId();
	const { record } = useCollectionRecord( namespace, collection, recordId as number );
	const email = getText( record?.email );
	const fullName = [ getText( record?.first_name ), getText( record?.last_name ) ].filter( Boolean ).join( ' ' );
	const name = getText( record?.name ) || fullName;
	const title = name || email || `${ labels?.singular_name || __( 'Item' ) } #${ recordId }`;
	const initials = name || email
		? ( name || email ).split( /\s+/ ).slice( 0, 2 ).map( ( part ) => Array.from( part )[ 0 ] ).join( '' ).toLocaleUpperCase()
		: '#';
	const image = getText( record?.avatar_url ) || getText( record?.image_url );
	// Record images use web URLs; embedded or executable schemes are not needed.
	const imageUrl = /^(https?:\/\/|\/(?!\/))/i.test( image ) ? image : '';
	const status = getText( record?.status );
	const statusOptions = props?.find( ( prop ) => prop.name === 'status' )?.enum;
	const statusLabel = statusOptions && !Array.isArray( statusOptions ) && Object.hasOwn( statusOptions, status )
		? getText( statusOptions[ status ] ) : status.replace( /[_-]+/g, ' ' );

	return (
		<HStack className="hizzlewp-record-header" spacing={ 3 } expanded={ false } justify="flex-start">
			{ ( name || email || imageUrl ) && <RecordAvatar key={ imageUrl } src={ imageUrl } initials={ initials } /> }
			<VStack className="hizzlewp-record-header__details" spacing={ 1 }>
				<HStack spacing={ 2 } expanded={ false } justify="flex-start" wrap>
					<Heading level={ 1 } size={ 18 } lineHeight={ 1.4 } letterSpacing="-0.2px" className="hizzlewp-record-header__name">{ title }</Heading>
					{ status && <Badge text={ statusLabel } /> }
				</HStack>
				{ name && email && <Text as="span" variant="muted" size={ 13 } className="hizzlewp-record-header__email">{ email }</Text> }
			</VStack>
		</HStack>
	);
};
