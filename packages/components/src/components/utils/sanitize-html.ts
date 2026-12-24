import DOMPurify from 'dompurify';

/**
 * Keep consumer formatting without trusting HTML from REST data or settings.
 * Call after interpolation and navigation-link preparation, immediately before
 * inserting HTML. Data attributes must survive for collection navigation links.
 *
 * @param value HTML to sanitize.
 * @param forbidTags Tags to forbid in addition to the HTML profile's restrictions.
 *                   Allow style tags only for trusted CSS or in an isolated preview.
 */
export const sanitizeHtml = ( value: unknown, forbidTags: string[] = [ 'style' ] ): string => DOMPurify.sanitize(
	value === null || value === undefined ? '' : String( value ),
	{ USE_PROFILES: { html: true }, FORBID_TAGS: forbidTags }
);
