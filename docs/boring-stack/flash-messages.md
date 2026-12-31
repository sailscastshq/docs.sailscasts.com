---
head:
  - - meta
    - property: 'og:image'
      content: https://docs.sailscasts.com/boring-stack-social.png
title: Flash messages
titleTemplate: The Boring JavaScript Stack
description: Flash messages in The Boring JavaScript Stack
prev:
  text: Validation
  link: '/boring-stack/validation'
next:
  text: Sharing data
  link: '/boring-stack/sharing-data'
editLink: true
---

# Flash messages

Flash is the way to send one-time data to an Inertia page after an action.
Use it for success notifications, errors, newly created IDs, or other
temporary data. As of `inertia-sails@1.7.0`, native flash travels separately
from page props and is excluded from browser history.

## Sending a notification

Prefer structured toast data for your application's notification UI. The
`type` describes severity, `message` describes what happened, and `title`
is optional.

```js
module.exports = {
  exits: {
    success: { responseType: 'redirect' }
  },

  fn: async function () {
    await User.updateOne({ id: this.req.session.userId }).set({
      timezone: this.req.body.timezone
    })

    sails.inertia.flash('toast', {
      type: 'success',
      message: 'Timezone updated successfully.'
    })

    return '/settings'
  }
}
```

This is an application convention, not a special server method. The existing
generic key/value and multi-key forms still work:

```js
sails.inertia.flash('success', 'Project created!')
sails.inertia.flash('highlightId', project.id)

sails.inertia.flash({
  toast: {
    type: 'success',
    message: 'Project created!'
  },
  highlightId: project.id
})
```

## When rendering directly

A redirect is not required. Set the flash and render the page in the same
action:

```js
module.exports = {
  exits: {
    success: { responseType: 'inertia' }
  },

  fn: async function () {
    const projects = await Project.find()
    sails.inertia.flash('toast', {
      type: 'info',
      message: 'Welcome back!'
    })

    return { page: 'projects/index', props: { projects } }
  }
}
```

## Connect flash to your notification UI

Inertia emits a native `flash` event for data received from the server.
Subscribe **once in your client entry point**, before creating the Inertia
app. The app's notification queue should exist before the initial page event,
even if its visual viewport has not mounted.

::: code-group

```js [Vue]
import { router } from '@inertiajs/vue3'
import { showFlash } from '@/components/ui/toast/flash.js'

router.on('flash', ({ detail: { flash } }) => showFlash(flash))
```

```js [React]
import { router } from '@inertiajs/react'
import { showFlash } from '@/components/ui/toast/flash.js'

router.on('flash', ({ detail: { flash } }) => showFlash(flash))
```

```js [Svelte]
import { router } from '@inertiajs/svelte'
import { showFlash } from '@/stores/flash.js'

router.on('flash', ({ detail: { flash } }) => showFlash(flash))
```

:::

Keep this listener out of the SSR server entry. It should not be installed
again each time a page or layout mounts.

### Map the payload to Klean Toast

For apps using Klean UI's module-level toast queue, a small application-owned
function maps the structured data to the desired presentation.

```js
// assets/js/components/ui/toast/flash.js
import { toast } from './toast.js'

const types = ['success', 'error', 'warning', 'info']

export function showFlash(flash) {
  const notices = Array.isArray(flash.toast)
    ? flash.toast
    : flash.toast
      ? [flash.toast]
      : []

  for (const notice of notices) {
    if (!notice || typeof notice.message !== 'string') continue

    const type = types.includes(notice.type) ? notice.type : 'info'
    toast({
      type,
      message: notice.message,
      title: notice.title ?? '',
      duration: type === 'error' ? 5000 : 4000
    })
  }
}
```

This example handles structured toast data; you can also map existing simple
`success` and `error` keys in your application, using the same native listener.
If migrating an application with pending old messages, simple keys may be a
fallback when no structured toast is present. Never add a second props watcher.

The type-to-icon or type-to-color convention is application-owned. Do not assume
the server adapter knows about Klean Toast. A minimal Mellow app does not need
a notification viewport; add one only when it helps your UI.

Render one persistent toast viewport near the app root so navigation does not
remount it. See [flash messages in layouts](/boring-stack/layouts#flash-messages-in-layouts).

## Generic one-time data

The same event can carry data that is not a toast. A project creation action
can provide a new record ID:

```js
sails.inertia.flash({
  toast: { type: 'success', message: 'Project created!' },
  highlightId: project.id
})
```

In your single client listener, hand the ID over to your application's
highlight state or UI queue. For example:

```js
router.on('flash', ({ detail: { flash } }) => {
  showFlash(flash)
  if (flash.highlightId !== undefined) {
    highlightProject(flash.highlightId)
  }
})
```

The application owns `highlightProject` and when that highlight is cleared.
For durable selected-item state, use an ordinary page prop or route instead.

## Multiple messages and lifetime

Different keys accumulate before a page is rendered. A repeat write to the
same key replaces the previous value, so use an array of structured objects
for multiple notifications in one action:

```js
sails.inertia.flash('toast', [
  { type: 'info', message: 'Confirm your new email address.' },
  { type: 'success', message: 'Profile updated!' }
])
```

Flash lives in the session until the next rendered Inertia page. The server
then consumes it and the client emits one native event for that data. Redirects
and asset-version refreshes preserve the pending value; partial visits without
new data do not replay it from ordinary props or history.

Do not deduplicate notifications by text. Two independent successful actions
can produce identical messages and each deserves its own notice. Flash is
best-effort, not exactly-once delivery across network loss or concurrent
requests sharing a session. Use persisted state for anything critical.

## `sails.inertia.flash()` vs `req.flash()`

| Method                  | Use case                                 | Consumer                      |
| ----------------------- | ---------------------------------------- | ----------------------------- |
| `sails.inertia.flash()` | Native transient Inertia data            | `router.on('flash')`          |
| `req.flash()`           | Traditional server-rendered session data | Server code using sails-flash |

Use `sails.inertia.flash()` for native Inertia messages. Existing separate
server-side flash use cases and Inertia validation `errors` props are
unchanged. Do not share `req.flash()` through an always prop; it creates
ordinary reactive state, not native flash.

## Migrating existing applications

Native-only flash is a breaking client-side change in inertia-sails 1.7.0,
even though the action API stays the same. Remove any `flashMode` setting,
replace `props.flash` watchers with the global event, and use a compatible
client. Inertia 2.3.14 and 3.7.0 were tested; for Inertia 3 use 3.1.1 or a later
version with the partial-reload replay fix. Applications unable to upgrade
should stay on a compatible pre-1.7 adapter.

For protocol and session details, see the
[Inertia Sails flash guide](/inertia-sails/flash-messages).
