---
head:
  - - meta
    - property: 'og:image'
      content: https://docs.sailscasts.com/social.png
title: Building Adapters
titleTemplate: Sails AI
description: How to build a custom sails-ai adapter for any AI provider
prev:
  text: OpenAI
  link: /sails-ai/openai
editLink: true
---

# Building Adapters

Sails AI uses an adapter pattern to support any AI provider. Each adapter is a separate npm package exporting a constructor. The hook validates its supported operations, rather than requiring a shared base class. This guide shows you how to build one.

## The Adapter interface

Adapters use duck typing; no inheritance or dummy chat implementation is required:

```js
class MyAdapter {
  async initialize(config) {
    /* ... */
  }
  async chat({ messages, model, signal }) {
    /* ... */
  }
  async *stream({ messages, model, signal }) {
    /* ... */
  }
  async teardown() {
    /* ... */
  }
}

module.exports = MyAdapter
```

| Method                                | Required           | Description                                                                  |
| ------------------------------------- | ------------------ | ---------------------------------------------------------------------------- |
| `initialize(config)`                  | Yes                | Called once per provider (at lift for the default, on first use for others). |
| `chat({ messages, model, signal })`   | For chat providers | Send a chat completion request. Return `{ role, content, model }`.           |
| `stream({ messages, model, signal })` | No                 | Async generator that yields `{ text, done }` chunks.                         |
| `teardown()`                          | No                 | Clean up resources on `sails.lower()`.                                       |

Implement `initialize(config)` and at least one supported operation. Speech adapters implement at least one submission method (`transcribe` or `synthesize`), and `getJob(receipt, options)`. Providers expose boolean capabilities derived from implemented methods. Set a stable `identity` on speech adapters for receipt identity validation. Custom adapters must honor cancellation and complete initialization and teardown on a bounded schedule. See [asynchronous speech](/sails-ai/speech) for receipt and error semantics.

## Scaffold a new adapter

Create a new package:

```
my-adapter/
├── index.js
└── package.json
```

```json
// package.json
{
  "name": "@sails-ai/my-provider",
  "version": "0.0.1",
  "main": "index.js",
  "peerDependencies": {
    "sails-ai": "^0.0.4"
  }
}
```

::: tip
Declare a compatible `sails-ai` peer dependency for the hook contract. Core validates supported methods rather than class identity.
:::

## Implement the adapter

A custom adapter can expose chat alone. Pass the supplied signal to the provider request so cancellation and deadlines terminate the underlying work, and use the logger passed in `config.log` rather than logging prompts or credentials.

```js
class MyAdapter {
  async initialize(config) {
    this.apiKey = config.apiKey
    this.baseUrl = config.baseUrl
    this.defaultModel = config.model
    this.log = config.log
  }

  async chat({ messages, model, signal }) {
    const res = await fetch(`${this.baseUrl}/chat`, {
      method: 'POST',
      signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: model || this.defaultModel,
        messages
      })
    })

    if (!res.ok) {
      const error = new Error('Provider request failed.')
      error.code = 'E_PROVIDER_ERROR'
      throw error
    }

    const data = await res.json()
    return {
      role: 'assistant',
      content: data.choices[0].message.content,
      model: data.model || model || this.defaultModel,
      actualModel: data.model || null
    }
  }
}

module.exports = MyAdapter
```

This is an illustrative provider contract, not a real hosted endpoint. If you implement streaming, yield `{ text, done: false }` chunks and a single `{ text: '', done: true }` terminal event only after verifying provider completion. Decode the provider's actual protocol; raw transport chunks are not necessarily text tokens. Malformed or truncated streams must throw. Return the supported normalized metadata when available.

## Error codes

Adapters should throw errors with a `code` property for programmatic handling:

| Code                                       | Meaning                                           |
| ------------------------------------------ | ------------------------------------------------- |
| `E_INVALID_INPUT` / `E_INVALID_CONFIG`     | Invalid request or configuration                  |
| `E_CAPABILITY_UNSUPPORTED`                 | Unsupported operation or feature                  |
| `E_PROVIDER_UNAVAILABLE` / `E_AUTH_FAILED` | Connection or authentication failure              |
| `E_PROVIDER_BUSY`                          | Local admission rejected without queuing          |
| `E_MODEL_NOT_FOUND` / `E_JOB_NOT_FOUND`    | Model or job unavailable                          |
| `E_RATE_LIMITED` / `E_QUOTA_EXCEEDED`      | Provider rate limit or quota                      |
| `E_TIMEOUT` / `E_ABORTED`                  | Request deadline or cancellation                  |
| `E_PROVIDER_RESPONSE`                      | Malformed, invalid or truncated provider response |
| `E_PROVIDER_ERROR`                         | Other provider failure                            |
| `E_SUBMISSION_UNKNOWN`                     | Hosted submission outcome is uncertain            |

Avoid leaking raw provider errors, credentials or private content. The hook does not retry or fall back automatically.

```js
const error = new Error('Could not connect to provider')
error.code = 'E_PROVIDER_UNAVAILABLE'
throw error
```

## Using your adapter

Install it and add it to `config/ai.js`:

```js
// config/ai.js
module.exports.ai = {
  provider: 'my-provider',
  providers: {
    'my-provider': {
      adapter: '@sails-ai/my-provider',
      apiKey: process.env.MY_PROVIDER_API_KEY,
      baseUrl: 'https://api.my-provider.com'
    }
  }
}
```

The config object is passed directly to your adapter's `initialize()` method, so you can add any provider-specific options you need.

## Official adapters

| Adapter                                     | Provider                                                  | Package            |
| ------------------------------------------- | --------------------------------------------------------- | ------------------ |
| [Local (Ollama)](/sails-ai/getting-started) | Ollama                                                    | `@sails-ai/local`  |
| [OpenAI](/sails-ai/openai)                  | Together AI, Groq, Fireworks, OpenRouter, Mistral, OpenAI | `@sails-ai/openai` |

Check the [GitHub repository](https://github.com/sailscastshq/sails-ai) for the latest list.

The [YarnGPT adapter](/sails-ai/yarngpt) (`@sails-ai/yarngpt`) implements hosted speech jobs; [TinyASR](/sails-ai/tinyasr) (`@sails-ai/tinyasr`) implements local English transcription and completed receipt lookup. Neither implements chat or streaming.
