---
head:
  - - meta
    - property: 'og:image'
      content: https://docs.sailscasts.com/social.png
title: Chat
titleTemplate: Sails AI
description: Sending chat completions with sails-ai
prev:
  text: Configuration
  link: /sails-ai/configuration
next:
  text: Streaming
  link: /sails-ai/streaming
editLink: true
---

# Chat

The `chat()` method sends a message to the AI provider and returns the complete response. It supports three input styles — from a simple string to a full conversation history.

## Simple string

The simplest way to chat — just pass a string:

```js
const reply = await sails.ai.chat('What is the capital of France?')
sails.log.info('Chat response received')
// Return reply.content to the caller as appropriate.
```

## Single prompt with options

Pass an object with `prompt` for a single message, plus optional `system` and `model`:

```js
const reply = await sails.ai.chat({
  prompt: 'Translate "good morning" to Spanish',
  system: 'You are a helpful language tutor.',
  model: 'qwen2.5:7b'
})
```

## Full conversation

Pass a `messages` array for multi-turn conversations:

```js
const reply = await sails.ai.chat({
  messages: [
    { role: 'user', content: 'What is risotto?' },
    { role: 'assistant', content: 'Risotto is a creamy Italian rice dish...' },
    { role: 'user', content: 'How do I make it?' }
  ],
  system: 'You are a helpful cooking assistant.',
  model: 'qwen2.5:7b'
})
```

When you provide a `system` prompt, it's automatically prepended to the messages array as a system message. You don't need to include it in `messages` yourself.

## Response format

The original `role`, `content` and `model` fields are preserved. The hook also normalizes metadata:

```js
{
  role: 'assistant',
  content: 'The capital of France is Paris.',
  model: 'qwen2.5:1.5b',
  provider: 'local',
  actualModel: 'qwen2.5:1.5b',
  finishReason: 'stop',
  toolCalls: null,
  usage: { inputTokens: 10, outputTokens: 20, totalTokens: 30 },
  structuredOutput: null
}
```

| Field              | Description                                                                             |
| ------------------ | --------------------------------------------------------------------------------------- |
| `role`             | Assistant role                                                                          |
| `content`          | Response text                                                                           |
| `provider`         | The configured provider alias                                                           |
| `model`            | Reported model when available, otherwise the requested model                            |
| `actualModel`      | Reported model identity, or `null`                                                      |
| `finishReason`     | Provider finish reason, or `null`                                                       |
| `usage`            | Token counts, or `null` when unavailable; missing counts are `null`                     |
| `toolCalls`        | Validated function requests with `id`, `type`, `name` and parsed `arguments`, or `null` |
| `structuredOutput` | Locally validated JSON result, or `null` without a schema                               |

The example illustrates the shape, not measured usage. Tool calls are data: the hook does not execute them.

## Structured output

For a model you have tested, declare `modelFeatures: { [modelId]: ['structuredOutput'] }` in its [provider configuration](/sails-ai/configuration#capabilities-and-model-features). Then supply a trusted, application-owned draft-07 JSON Schema:

```js
const ai = await sails.ai.use('cloud') // configured in config/ai.js
if (!ai.features().structuredOutput) {
  throw new Error('Choose a model configured for structured output')
}

const reply = await ai.chat({
  prompt: 'Return the amount from this example: 1500.',
  responseFormat: {
    type: 'json_schema',
    schema: {
      type: 'object',
      properties: {
        amount: { type: 'integer' }
      },
      required: ['amount'],
      additionalProperties: false
    }
  },
  timeoutMs: 10000
})
// reply.structuredOutput is populated only after local validation.
```

The OpenAI and local adapters translate the schema into their provider's native format. Models and endpoints may support different subsets. Invalid schemas, unsupported features, incomplete or malformed responses, and validation failures throw instead of falling back to text. Structured output is non-streaming. Validate business rules and get any required approvals separately; schema validity does not authorize a transaction.

## Request controls

Pass an optional `signal` from an `AbortController` and `timeoutMs` (1–120000) to chat or streaming. Use `providerOptions` for provider-specific settings; legacy flat options are still accepted. Neither can override core fields such as the model, messages, stream mode, signal, timeout or response format. If you configure `modelFeatures`, tool requests require explicit model opt-in.

## Using a specific provider

If you have multiple providers configured, use `sails.ai.use()` to target one:

```js
// Uses the default provider
const reply = await sails.ai.chat('Hello')

// Uses the cloudflare provider
const reply = await (await sails.ai.use('cloudflare')).chat('Hello')
```

## Error handling

```js
try {
  const reply = await sails.ai.chat('Hello')
} catch (err) {
  if (err.code === 'E_PROVIDER_UNAVAILABLE') {
    // Provider is not reachable (e.g. Ollama not running)
  }
  if (err.code === 'E_MODEL_NOT_FOUND') {
    // Model not installed/available on the provider
  }
}
```

Adapters throw errors with a `code` property. Check `E_AUTH_FAILED`, `E_RATE_LIMITED`, `E_QUOTA_EXCEEDED`, `E_PROVIDER_RESPONSE`, `E_TIMEOUT`, `E_ABORTED` and `E_CAPABILITY_UNSUPPORTED` as appropriate. Missing usage is not zero cost. No automatic retry or fallback is performed, and cancelled hosted calls may still incur cost. See [adapter error codes](/sails-ai/adapters#error-codes).
