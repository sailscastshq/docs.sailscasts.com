---
head:
  - - meta
    - property: 'og:image'
      content: https://docs.sailscasts.com/social.png
title: Getting started
titleTemplate: Sails AI
description: Getting started with Sails AI in a Sails.js application
next:
  text: Configuration
  link: /sails-ai/configuration
editLink: true
---

# Getting started

Sails AI is an AI hook for Sails.js. Like Waterline, it uses adapters to put a consistent API over explicitly configured providers. It works with or without Waterline; each adapter determines the operations it supports.

Install the core hook, add an adapter, configure it and select it through `sails.ai` or `await sails.ai.use(name)`. There is no automatic provider fallback.

## Install the hook

These guides cover Sails AI 0.0.4. Node.js 18 or later is required.

```sh
npm i sails-ai@0.0.4
```

## Install a provider adapter

Sails AI ships adapters as separate packages. Install the one that matches your provider:

::: code-group

```sh [Ollama (local)]
npm i @sails-ai/local@0.0.3
```

```sh [Together AI / Groq / OpenAI]
npm i @sails-ai/openai@0.0.3
```

:::

::: tip
`@sails-ai/local` connects to [Ollama](https://ollama.com), which runs open-source LLMs on your machine. This is useful for local development.

`@sails-ai/openai` works with any OpenAI-compatible provider — [Together AI](https://together.xyz), [Groq](https://groq.com), [Fireworks](https://fireworks.ai), [OpenRouter](https://openrouter.ai), [OpenAI](https://openai.com), and more. See the [OpenAI adapter docs](/sails-ai/openai) for the full list.
:::

## Set up Ollama

If you're using the local adapter, install and start Ollama:

```sh
# macOS
brew install ollama

# Or download from https://ollama.com

# Start the server
ollama serve

# Pull a model
ollama pull qwen2.5:1.5b
```

## Create `config/ai.js`

```js
// config/ai.js
module.exports.ai = {
  provider: 'local',

  providers: {
    local: {
      adapter: '@sails-ai/local',
      baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434'
    }
  }
}
```

## Try it out

Once Sails lifts, you'll see:

```
info: sails-ai: Loaded provider 'local'
```

Now use it in any action or helper:

```js
// api/controllers/example.js
const reply = await sails.ai.chat('What is the capital of France?')
sails.log.info('Chat response received')
// Return reply.content to the caller as appropriate.
```

That's it. Read on to learn about [configuration](/sails-ai/configuration), [chat](/sails-ai/chat), [streaming](/sails-ai/streaming), and [building adapters](/sails-ai/adapters).

## Add speech

The same hook supports [speech receipts](/sails-ai/speech) when an adapter implements transcription or synthesis.

- [YarnGPT](/sails-ai/yarngpt) provides hosted asynchronous transcription and synthesis.
- [TinyASR](/sails-ai/tinyasr) transcribes bounded English recordings on a provisioned local CPU worker, returning a completed receipt.

Keep your chat provider as the default if you need chat, and select the speech adapter by name.
