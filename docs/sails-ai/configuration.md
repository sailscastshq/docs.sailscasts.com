---
head:
  - - meta
    - property: 'og:image'
      content: https://docs.sailscasts.com/social.png
title: Configuration
titleTemplate: Sails AI
description: Configuring sails-ai providers, models, and defaults
prev:
  text: Getting started
  link: /sails-ai/getting-started
next:
  text: Chat
  link: /sails-ai/chat
editLink: true
---

# Configuration

All AI configuration lives in `config/ai.js`. This is where you define providers, set defaults, and configure provider-specific options.

## Basic configuration

```js
// config/ai.js
module.exports.ai = {
  // Which provider to use by default
  provider: 'local',

  // All configured providers
  providers: {
    local: {
      adapter: '@sails-ai/local',
      baseUrl: 'http://localhost:11434'
    }
  }
}
```

## Multiple providers

You can configure multiple providers and switch between them at runtime:

```js
// config/ai.js
module.exports.ai = {
  provider: 'local', // default for development

  providers: {
    local: {
      adapter: '@sails-ai/local',
      baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434'
    },
    together: {
      adapter: '@sails-ai/openai',
      apiKey: process.env.TOGETHER_API_KEY,
      baseURL: 'https://api.together.xyz/v1'
    }
  }
}
```

Then in your code:

```js
// Uses the default provider
await sails.ai.chat('Hello')

// Uses a specific provider
await (await sails.ai.use('together')).chat('Hello')
```

## Environment-based provider switching

A common pattern is using Ollama locally and a cloud provider in production:

```js
// config/ai.js
module.exports.ai = {
  provider: process.env.AI_PROVIDER || 'local'
  // ...
}
```

```sh
# .env (production)
AI_PROVIDER=together
TOGETHER_API_KEY=your-key
```

## Capabilities and model features

Select a provider to inspect the operations it implements:

```js
const ai = await sails.ai.use('together')
if (ai.capabilities.chat) {
  // This provider implements chat.
}
```

`capabilities` contains booleans for `chat`, `stream`, `transcribe`, `synthesize` and `getJob`. The default provider is loaded at lift; others load on first use. Unsupported operations throw `E_CAPABILITY_UNSUPPORTED`.

Opt in to model-specific features only for models you have tested with the configured endpoint. Set `AI_MODEL` to one such model before lifting your application:

```js
// config/ai.js
module.exports.ai = {
  provider: 'cloud',
  providers: {
    cloud: {
      adapter: '@sails-ai/openai',
      apiKey: process.env.OPENAI_API_KEY,
      model: process.env.AI_MODEL,
      modelFeatures: {
        [process.env.AI_MODEL]: ['structuredOutput', 'tools']
      },
      timeoutMs: 30000
    }
  }
}
```

`ai.features(model)` (or `ai.features()` for the configured default) reports features enabled by both the adapter and model configuration, not remote model discovery. See [structured output](/sails-ai/chat#structured-output). Chat and streaming accept a caller's `AbortSignal` and a per-request `timeoutMs`; the default is 60 seconds, with a maximum of 120 seconds. Speech adapter deadlines are configured by the adapter. No automatic retries or fallback are performed.

## Provider configuration reference

Each adapter accepts its own configuration options. These are passed directly to the adapter's `initialize()` method.

### `@sails-ai/local` (Ollama)

| Option    | Type   | Default                    | Description                     |
| --------- | ------ | -------------------------- | ------------------------------- |
| `adapter` | string | —                          | Must be `'@sails-ai/local'`     |
| `baseUrl` | string | `'http://localhost:11434'` | Ollama server URL               |
| `model`   | string | `qwen2.5:1.5b`             | Default model for this provider |

## Application-level configuration

You can add any custom keys to `config/ai.js` for your application's use. A common pattern is mapping model tiers to provider-specific model identifiers:

```js
// config/ai.js
module.exports.ai = {
  provider: 'local',
  providers: {
    /* ... */
  },

  // Your app's model tier mapping
  models: {
    light: 'qwen2.5:1.5b',
    standard: 'qwen2.5:7b',
    flagship: 'qwen2.5:32b'
  },

  // Your app's system prompt
  systemPrompt: 'You are a helpful assistant.'
}
```

These custom keys are available at `sails.config.ai.models`, `sails.config.ai.systemPrompt`, etc. Sails AI doesn't use them directly — they're for your application code.

## Speech providers

Add a [YarnGPT provider](/sails-ai/yarngpt#install-and-configure) for hosted speech, or a [TinyASR provider](/sails-ai/tinyasr#configure) for bounded local English transcription, alongside your chat provider. `await sails.ai.use(name)` loads a provider and returns its API; inspect `api.capabilities` before selecting an operation. The default provider is loaded at startup; other providers load on first use. Save complete speech receipts and keep aliases/configuration stable for outstanding jobs. See [speech jobs](/sails-ai/speech).
