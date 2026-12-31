---
title: TinyASR
titleTemplate: Sails AI
description: Provision a local CPU worker for bounded English transcription using TinyASR and Sails AI.
editLink: true
---

# TinyASR

`@sails-ai/tinyasr` is an offline speech-to-text adapter for Sails AI. It runs a native TinyASR process for each bounded recording, without hosted ASR requests or implicit model downloads. It supports **English transcription only**, not translation, chat, synthesis or live streaming.

::: warning Early adapter
The pinned native worker and models were built and tested on Linux x86-64 CPU. macOS and other native targets have not yet been verified. Sample tests are not a production accuracy benchmark. Review transcripts before creating invoices or taking other consequential actions.
:::

## Install and provision

```sh
npm install sails-ai@0.0.4 @sails-ai/tinyasr@0.0.1
```

### Build the worker

Install a Rust 2024-capable toolchain and C compiler on the deployment build machine. Provision the [pinned TinyASR source](https://github.com/dkaraush/tinyasr/tree/c2e03f26442ab2e4b9e14c3919a85eede2f86d84) (ABI 10). A blobless sparse checkout avoids unnecessary model blobs.

Replace the absolute paths below with your deployment's paths. Create the source and output parent directories before running these commands.

```sh
git clone --filter=blob:none --no-checkout https://github.com/dkaraush/tinyasr.git /absolute/vendor/tinyasr
git -C /absolute/vendor/tinyasr sparse-checkout set --no-cone '/src/' '/include/' '/Cargo.toml' '/LICENSE*'
git -C /absolute/vendor/tinyasr checkout --detach c2e03f26442ab2e4b9e14c3919a85eede2f86d84
```

Build the bundled worker from that checkout:

```sh
sh node_modules/@sails-ai/tinyasr/native/build.sh /absolute/vendor/tinyasr /absolute/bin/tinyasr-worker
```

The script checks the source revision, rejects tracked runtime-source modifications, builds offline and checks the worker version. The actual runtime and model weights are not included in the npm package.

### Provision the models

Download both compressed model files from the [pinned model revision](https://huggingface.co/TelegramMessenger/TinyASR/tree/0b8ad96c026b90e3d47e20fa2b3d7b0c87a68239/models). Verify the compressed SHA-256 before decompressing; the adapter validates the decompressed files again at initialization.

| File                 | Compressed SHA-256                                                 | Decompressed SHA-256                                               |
| -------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `en-ru-uk.tzf.gz`    | `5215d4e6c90b9c119f1267862d83833ba5b6ea9c28c5df4ebefe4265e26f2f53` | `78ab8bfdf294829dcc804ec9403283bb9ce4e69483ea59812c49ea5934b7ee69` |
| `silero_vad.onnx.gz` | `4f4fd094f7d05a852d037c5c190c91fd2c0b87047f4f788da63ad7322e7fbc13` | `f6f4407b41e05e277e7f5cfd9b9ae957b1dfe763c6076a934734c0b448e09b31` |

For example, on Linux, download the pinned files into your model directory, then verify and decompress:

```sh
cd /absolute/models
curl -fL -O https://huggingface.co/TelegramMessenger/TinyASR/resolve/0b8ad96c026b90e3d47e20fa2b3d7b0c87a68239/models/en-ru-uk.tzf.gz
curl -fL -O https://huggingface.co/TelegramMessenger/TinyASR/resolve/0b8ad96c026b90e3d47e20fa2b3d7b0c87a68239/models/silero_vad.onnx.gz
printf '%s\n' \
  '5215d4e6c90b9c119f1267862d83833ba5b6ea9c28c5df4ebefe4265e26f2f53  en-ru-uk.tzf.gz' \
  '4f4fd094f7d05a852d037c5c190c91fd2c0b87047f4f788da63ad7322e7fbc13  silero_vad.onnx.gz' \
  | sha256sum --check &&
  gzip -d en-ru-uk.tzf.gz silero_vad.onnx.gz
```

Only decompress after both checks pass. The runtime and models have Apache-2.0 licenses; keep their notices in your deployment. Keep worker and model paths deployment-owned and read-only to the app, never user-controlled. An operator intentionally providing alternate compatible artifacts must pin `modelSha256` and `vadSha256`.

## Configure

```js
// config/ai.js
module.exports.ai = {
  provider: 'local-voice',
  providers: {
    'local-voice': {
      adapter: '@sails-ai/tinyasr',
      workerPath: '/absolute/bin/tinyasr-worker',
      modelPath: '/absolute/models/en-ru-uk.tzf',
      vadPath: '/absolute/models/silero_vad.onnx',
      language: 'en',
      threads: 2,
      timeoutMs: 30000,
      maxSeconds: 60,
      maxConcurrent: 1
    }
  }
}
```

At initialization, the adapter checks the worker version and model hashes, loads the model and probes the configured language. If you also use chat, keep its provider as the default and add `local-voice` alongside it.

## Transcribe a recording

Supply authorized audio as a Buffer or Uint8Array containing **mono, 16 kHz, 16-bit signed PCM WAV**. Normalize it outside the adapter using bounded, isolated processing or direct capture. MP3, Opus, other formats and arbitrary URLs are not accepted; the adapter has no automatic decoder.

This is an integration example: `audioBytes` and `requestId` belong to your application.

```js
const voice = await sails.ai.use('local-voice')
const receipt = await voice.transcribe({
  audio: audioBytes,
  mimeType: 'audio/wav',
  sourceLanguage: 'en',
  idempotencyKey: requestId
})

if (receipt.status === 'completed') {
  sails.log.verbose('Local transcription finished')
  // Return receipt.result.text to the user for review, or save privately.
}
```

The successful receipt is immediately `completed`, with `result.text` and `result.words` (word text and start/end seconds, optional punctuation join). Silence returns empty text and words. `usage.audioSeconds` and `usage.processingMs` are measured; hosted credit counts are `null`. Local compute still has a cost.

Persist the complete receipt privately if you need it. `await voice.getJob(savedReceipt)` validates the completed receipt without running another worker or making any network request. It cannot recover a lost transcript. Bind idempotency keys to exact input in your application; this adapter is not a distributed deduplication or exactly-once system. Do not trust receipts submitted by untrusted users.

## Limits and reliability

| Setting         | Default | Allowed                          |
| --------------- | ------- | -------------------------------- |
| `maxSeconds`    | 60      | 1–120 seconds                    |
| `threads`       | 2       | 1–4                              |
| `timeoutMs`     | 30000   | 1–120000 milliseconds per worker |
| `maxConcurrent` | 1       | 1–2 per adapter instance         |

The adapter rejects invalid WAV structure and excessive recording size, including metadata beyond 64 KiB, and caps native output at 1 MiB. Audio is passed in-memory over stdin and the bounded transcript is returned over stdout; neither adapter nor worker writes recordings or transcripts to files or logs. Child processes are stopped on cancellation, timeout, shutdown or excessive output.

There is no hidden queue: `E_PROVIDER_BUSY` rejects new work when the configured workers are occupied. The caller can pass an `AbortSignal` as `signal`; there are no automatic retries or provider fallback. Use application-wide admission control if you run multiple Sails processes.

Other common errors include `E_INVALID_INPUT`, `E_INVALID_CONFIG`, `E_TIMEOUT`, `E_ABORTED`, `E_PROVIDER_UNAVAILABLE` and `E_PROVIDER_RESPONSE`. See the [adapter source and native smoke-test notes](https://github.com/sailscastshq/sails-ai/tree/main/packages/tinyasr) for the exact implementation and verification scope.
