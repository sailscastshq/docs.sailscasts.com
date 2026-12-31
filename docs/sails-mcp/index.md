---
layout: home
pageClass: sails-mcp-home
title: Sails MCP
titleTemplate: Sailscasts
description: Model Context Protocol for Sails.js. Expose explicitly selected actions and existing MCP servers using your own Sails policies.
hero:
  name: Sails MCP
  text: Model Context Protocol for Sails.js
  tagline: Turn your existing actions into secure MCP tools. Keep your Sails policies, your validation, and your backend.
  image:
    src: /sails-mcp-logo.svg
    alt: Abstract interlocking cyan and violet forms
  actions:
    - theme: brand
      text: Get Started
      link: /sails-mcp/getting-started
    - theme: alt
      text: Star on GitHub ⭐️
      link: https://github.com/sailscastshq/sails-hook-mcp
features:
  - icon: 🧭
    title: Explicit action tools
    details: Select the actions and scopes you want to expose. Nothing is discovered automatically, and writes require explicit opt-in.
  - icon: 🔐
    title: Native Sails policies
    details: Authenticate through your existing policy map, then reuse the same action authorization and validation.
  - icon: ⚓
    title: Bring your own MCP server
    details: Keep existing tools, resources, prompts, and approval flows by supplying a request-scoped server factory.
  - icon: 🌊
    title: Official MCP transport
    details: Serve Streamable HTTP with exact host and origin checks, request limits, cancellation, and concurrency controls.
---
