/** Split the persisted comma-separated list without splitting merge-tag attributes. */
export function parseConditionTokens( value: string = '' ): string[] {
	const tokens: string[] = [];
	let start = 0;
	let depth = 0;
	let quote = '';
	for ( let index = 0; index < value.length; index++ ) {
		const character = value[ index ];
		if ( depth && quote ) {
			if ( character === '\\' ) index++;
			else if ( character === quote ) quote = '';
			continue;
		}
		if ( depth && ( character === '"' || character === "'" ) ) {
			quote = character;
		} else if ( value.slice( index, index + 2 ) === '[[' ) {
			depth++;
			index++;
		} else if ( depth && value.slice( index, index + 2 ) === ']]' ) {
			depth--;
			index++;
		} else if ( ! depth && character === ',' ) {
			tokens.push( value.slice( start, index ).trim() );
			start = index + 1;
		}
	}
	tokens.push( value.slice( start ).trim() );
	return tokens.filter( Boolean );
}

/** Serialize tokens using the existing PHP conditional-comparison format. */
export function serializeConditionTokens( tokens: string[] ): string {
	return [
		...new Set( tokens.map( ( token ) => token.trim() ).filter( Boolean ) ),
	].join( ', ' );
}
