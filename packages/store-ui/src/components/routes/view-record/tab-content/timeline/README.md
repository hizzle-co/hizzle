# Timeline record tabs

Register a tab with `type: 'timeline'`, a `title`, and an optional `emptyMessage`.
Table tabs still require `headers`; timeline and slot tabs do not.

The existing record-tab endpoint and `useCollectionRecordTabContent` cache supply
the entries. No separate REST endpoint or component-owned fetch is added.

```php
$tabs['activity'] = array(
    'title'        => __( 'Activity', 'my-plugin' ),
    'type'         => 'timeline',
    'emptyMessage' => __( 'No activity yet.', 'my-plugin' ),
    'callback'     => array( My_Records::class, 'activity_callback' ),
);
```

Return an array of `CollectionTimelineEntry` rows in display order:

```json
[
	{
		"id": "log:123",
		"title": "Email not sent",
		"group": "December 8, 2026",
		"dateTime": "2026-12-08T10:30:00+03:00",
		"dateLabel": "10:30 AM",
		"icon": "email",
		"tone": "warning",
		"details": "The email is unsubscribed.",
		"detailsLabel": "Details for email not sent at 10:30 AM"
	},
	{
		"id": "task:456",
		"title": {
			"rendered": "<a data-navigate-collection=\"/noptin/subscribers/42\">Automation completed</a>"
		},
		"group": "December 8, 2026",
		"dateTime": "2026-12-08T10:00:00+03:00",
		"dateLabel": "10:00 AM",
		"tone": "success"
	}
]
```

Only `id` and `title` are required. `description` provides optional supporting
content. `details` is collapsed initially. Icons accept a dashicon name or image
URL; tones are `neutral`, `success`, `warning`, or `error`.

Titles, descriptions, and details are plain text by default. For formatted HTML,
return `{ "rendered": "..." }`; the adapter sanitizes that HTML immediately before
insertion and preserves collection-navigation links. Group/date labels stay text.
Consumers prepare localized dates/groups and use stable source-prefixed IDs when
combining logs with tasks. Existing entries stay visible during revalidation and
errors. The current record-tab endpoint returns an array; this renderer does not
introduce server pagination.

Run `npm run test:timeline --workspace @hizzlewp/store-ui` for dispatch, provider
arguments, cached loading/error states, plain-text content, and HTML sanitization
boundary checks. The shared timeline's browser tests cover its interactive UI.
