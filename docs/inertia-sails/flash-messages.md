---
title: Flash Messages
editLink: true
prev:
  text: Sharing data
  link: '/inertia-sails/sharing-data'
next:
  text: Locals
  link: '/inertia-sails/locals'
---

# Flash Messages

Use flash to send temporary data with the next Inertia page: a notification
after saving a record, an ID to highlight, or a message following a redirect.

Starting in `inertia-sails@1.7.0`, flash uses Inertia's native protocol. It is
delivered in the top-level `flash` field, separate from page props, and is not
stored in browser history. There is no configuration toggle.

## Setting flash data

The existing Sails action API is unchanged:

```js
// Simple key and value
sails.inertia.flash('success', 'Profile updated!')
sails.inertia.flash('error', 'Try again.')

// An object can carry several arbitrary values
sails.inertia.flash({
  success: 'Changes saved!',
  highlightId: project.id
})
```

For application notifications, prefer the structured toast convention:

```js
sails.inertia.flash('toast', {
  type: 'success',
  message: 'Invoice deleted',
  title: 'Invoice' // Optional; omit it when the message is enough.
})
```

A structured toast is convenient because the app can distinguish notification
severity, message and optional title. It is still ordinary application-defined
flash data. Inertia Sails does not validate toast types, choose icons, or render
a notification UI.

## Flash with a redirect

```js
module.exports = {
  inputs: {
    fullName: { type: 'string', required: true }
  },

  exits: {
    success: { responseType: 'redirect' }
  },

  fn: async function ({ fullName }) {
    await User.updateOne({ id: this.req.session.userId }).set({ fullName })

    sails.inertia.flash('toast', {
      type: 'success',
      message: 'Profile updated!'
    })
    sails.inertia.refreshOnce('loggedInUser')

    return '/settings/profile'
  }
}
```

Flash also works when an action renders an Inertia page directly.

## Listening on the client

Register one listener in your client entry point **before** creating the
Inertia app. This allows your persistent notification queue to receive initial
HTML flash as well as subsequent navigation events.

::: code-group

```js [Vue]
import { router } from '@inertiajs/vue3'
import { showFlash } from './notifications'

router.on('flash', ({ detail: { flash } }) => showFlash(flash))
```

```js [React]
import { router } from '@inertiajs/react'
import { showFlash } from './notifications'

router.on('flash', ({ detail: { flash } }) => showFlash(flash))
```

```js [Svelte]
import { router } from '@inertiajs/svelte'
import { showFlash } from './notifications'

router.on('flash', ({ detail: { flash } }) => showFlash(flash))
```

:::

The `showFlash` function belongs to your application. It can enqueue toasts,
highlight a new item, or ignore keys it does not use. Keep this subscription
client-only, not in an SSR server entry point. Register it once, not in
every layout or page.

See the [Boring Stack flash guide](/boring-stack/flash-messages) for a practical
Klean Toast example and structured payload mapping.

## Flash lifetime and multiple messages

Flash is stored in the current request's session until the next rendered
Inertia page. A redirect leaves it pending for the destination. An asset
version mismatch also preserves pending flash for the ensuing full page load.

Writes before the next page shallow-merge by key: distinct keys coexist,
but another write to the same key replaces its pending value. To send several
notices under the same key, pass an array:

```js
sails.inertia.flash('toast', [
  { type: 'info', message: 'Confirm your new email address.' },
  { type: 'success', message: 'Profile updated!' }
])
```

On the next rendered page, the server consumes the pending data and omits
`flash` when there is nothing to deliver. The native client excludes flash
from its history state. Partial visits without new flash do not replay it.

Two successful actions may legitimately send the same message. Do not
deduplicate by message text. Flash is a best-effort notification mechanism,
not a durable or exactly-once delivery service: response loss after server
consumption can lose a notice, and concurrent requests that share a session
can compete to consume pending flash. Persist critical application state
separately.

## Upgrading from earlier versions

::: warning Breaking client-side migration in 1.7.0
The Sails action API is unchanged, but flash moves from ordinary
`props.flash` to the native event. There is no legacy transport option in
1.7.0.
:::

1. Use a client that supports native flash. Inertia 2.3.14 and 3.7.0 have
   been tested; for the Inertia 3 line, use 3.1.1 or a later version containing
   the partial-reload replay fix.
2. Upgrade `inertia-sails` to 1.7.0 and remove any old `flashMode` setting.
3. Replace old `usePage().props.flash` watchers with one client bootstrap
   listener and one persistent notification viewport.
4. Test initial page flash, partial reloads, back/forward and independent
   successful actions with the same message.

Do not listen to both transports. Keep applications that cannot upgrade their
client yet on a compatible pre-1.7 version.

## Flash vs share

| Feature  | Native `flash()`               | Ordinary `share()`            |
| -------- | ------------------------------ | ----------------------------- |
| Purpose  | Temporary message or data      | Shared application state      |
| Response | Top-level `flash` when pending | Ordinary page props           |
| History  | Excluded from browser history  | May be retained with the page |
| Consumer | Native flash event             | Reactive page props           |

Use `share()` for shared state and `flash()` for transient notices. Validation
errors remain ordinary shared `errors` props.
