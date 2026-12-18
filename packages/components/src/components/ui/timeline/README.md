# Timeline

`Timeline` displays supplied events, optionally grouped by localized day labels.
The consuming screen owns fetching, filtering, sorting, and pagination. Pass items
in display order, with stable IDs such as `log:123` and `task:456` when combining
sources. Groups and their entries retain their first appearance order.

```tsx
import { Timeline } from '@hizzlewp/components';
import { Button } from '@wordpress/components';

<Timeline
	aria-label="Subscriber activity"
	isLoading={ isFetching }
	error={ error?.message }
	items={ [
		{
			id: 'log:123',
			group: 'December 8, 2026',
			title: 'Email not sent',
			dateTime: '2026-12-08T10:30:00+03:00',
			dateLabel: '10:30 AM',
			tone: 'warning',
			details: 'The email is unsubscribed.',
			detailsLabel: 'Details for email not sent at 10:30 AM',
		},
		{
			id: 'task:456',
			group: 'December 8, 2026',
			title: 'Automation completed',
			variant: 'card',
			status: 'Complete',
			meta: 'Send Email',
			action: { label: 'View run', href: runUrl },
			logs: [ 'task started', 'task complete' ],
			dateTime: '2026-12-08T10:00:00+03:00',
			dateLabel: '10:00 AM',
			tone: 'success',
		},
	] }
>
	{ hasMore && (
		<Button onClick={ loadMore } disabled={ isFetching }>
			Load more
		</Button>
	) }
</Timeline>;
```

Prepare date/group labels in the screen's timezone and locale. The component
does not infer timestamps or reorder events. Titles, descriptions, and details
are React nodes: strings render as text, never as HTML. For deliberate HTML
rendering, sanitize it with `sanitizeHtml` immediately before insertion.

Loading and errors keep existing entries visible. Details are collapsed initially,
with keyboard-accessible controls. Marker colors supplement titles and do not
convey event meaning on their own. Logical CSS properties support RTL layouts.

Routine events render without cards along a connected rail within each date group.
Errors retain a tinted panel, and expanded details and logs use distinct surfaces.
Run summaries may use `variant="card"` to identify their richer metadata without
adding a card around the event.
`status` and `meta` are plain React content; `action` is a separate navigation
button. `logs` accepts plain strings in their recorded order and shows collapsed
output with line numbers and Copy. Do not synthesize execution duration or log
severity. Date headers count the entries currently supplied for that group.

## Verification

Run `npm run test:timeline:unit --workspace @hizzlewp/components` for browser-free
rendering, collapsed output, clipboard payload, and text escaping checks.

Run `npm run test:timeline --workspace @hizzlewp/components` from the Hizzle root.
The isolated browser tests cover grouping, keyboard-controlled details, plain-text
rendering, retained data during loading/errors, footer actions, and mobile/RTL layouts.
When React DOM is supplied by a host workspace, set `HIZZLE_TEST_DEPENDENCIES` to
that workspace directory. `CHROME_BIN` can select an installed Chromium browser.
