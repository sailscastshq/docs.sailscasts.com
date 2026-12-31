export default {
  lang: 'en-US',
  title: 'Sailscasts Docs',
  description: 'Docs on everything we are working on at Sailscasts',
  lastUpdated: true,
  cleanUrls: true,
  head: [
    ['meta', { name: 'theme-color', content: '#fecb05' }],
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:locale', content: 'en' }],
    ['meta', { name: 'og:site_name', content: 'Sailscasts Docs' }],
    ['meta', { name: 'og:url', content: 'https://docs.sailscasts.com' }],
    [
      'meta',
      { property: 'twitter:url', content: 'https://docs.sailscasts.com' }
    ],
    ['meta', { property: 'twitter:creator', content: '@Dominus_Kelvin' }],
    ['meta', { property: 'twitter:card', content: 'summary_large_image' }],
    [
      'meta',
      {
        property: 'og:image',
        content: 'https://docs.sailscasts.com/social.png'
      }
    ],
    [
      'script',
      { src: 'https://tinylytics.app/embed/vL3m1tsfEzLruHrKLMHB.js', defer: '' }
    ],
    ['link', { rel: 'icon', href: '/favicon.png', type: 'image/png' }]
  ],
  themeConfig: {
    search: { provider: 'local' },
    nav: nav(),
    sidebar: {
      '/hagfish/': hagfishApiGuide(),
      '/tembo-ai/': temboGuide(),
      '/tembo/': temboGuide(),
      '/tembo-voice/': temboGuide(),
      '/slipway/': slipwayGuide(),
      '/captain-vane/': captainVaneGuide(),
      '/sounding/': soundingGuide(),
      '/git-vibe/': gitVibeGuide(),
      '/guppy/': guppyGuide(),
      '/wish/': wishGuide(),
      '/create-sails/': createSailsGuide(),
      '/inertia-sails/': inertiaSailsGuide(),
      '/mail/': mailGuide(),
      '/boring-stack/': boringStackGuide(),
      '/content/': SailsContentGuide(),
      '/sails-stash/': SailsStashGuide(),
      '/sails-pay/': SailsPayGuide(),
      '/sails-flash/': SailsFlashGuide(),
      '/clearance/': SailsClearanceGuide(),
      '/sails-sqlite/': SailsSQLiteGuide(),
      '/connect-sqlite/': ConnectSQLiteGuide(),
      '/sails-quest/': SailsQuestGuide(),
      '/sentry-sails/': SentrySailsGuide(),
      '/pellicule/': pelliculeGuide(),
      '/durable-ui/': durableUiGuide(),
      '/klean-ui/': kleanUiGuide(),
      '/sails-ai/': sailsAiGuide(),
      '/sails-mcp/': sailsMcpGuide(),
      '/sails-flare/': sailsFlareGuide()
    },
    sitemap: { hostname: 'https://docs.sailscasts.com' },
    editLink: {
      pattern:
        'https://github.com/sailscastshq/docs.sailscasts.com/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/sailscastshq/docs.sailscasts.com'
      },
      { icon: 'x', link: 'https://x.com/sailscastshq' },
      { icon: 'discord', link: 'https://sailsjs.com/chat' },
      { icon: 'youtube', link: 'https://youtube.com/@sailscasts' }
    ],
    footer: {
      message: 'All open source projects are released under the MIT License.',
      copyright: 'Copyright © 2022-present The Sailscasts Company'
    }
  }
}

function hagfishApiGuide() {
  return [
    {
      text: 'Hagfish API',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/hagfish/api/' },
        { text: 'CLI', link: '/hagfish/cli/' },
        { text: 'MCP', link: '/hagfish/mcp' },
        { text: 'Reusable templates', link: '/hagfish/templates' },
        { text: 'Client onboarding', link: '/hagfish/client-onboarding' },
        { text: 'Getting started', link: '/hagfish/api/getting-started' },
        {
          text: 'Authentication and idempotency',
          link: '/hagfish/api/authentication'
        },
        { text: 'Clients and invoices', link: '/hagfish/api/resources' },
        {
          text: 'Deliveries and billing',
          link: '/hagfish/api/deliveries-and-billing'
        },
        { text: 'Webhooks', link: '/hagfish/api/webhooks' },
        {
          text: 'Errors and local testing',
          link: '/hagfish/api/errors-and-local-testing'
        }
      ]
    }
  ]
}

function nav() {
  return [
    { text: 'Commercial', link: '/commercial' },
    { text: 'Open Source', link: '/open-source' },
    { text: 'Courses', link: 'https://sailscasts.com/courses' },
    { text: 'Blog', link: 'https://blog.sailscasts.com' }
  ]
}

function kleanUiGuide() {
  return [
    {
      text: 'Getting Started',
      collapsed: false,
      items: [
        { text: 'Introduction', link: '/klean-ui/' },
        { text: 'Launch', link: '/klean-ui/launch' },
        { text: 'Installation', link: '/klean-ui/installation' },
        { text: 'Updating', link: '/klean-ui/updating' }
      ]
    },
    {
      text: 'Foundations',
      collapsed: false,
      items: [
        { text: 'Doctrine', link: '/klean-ui/doctrine' },
        { text: 'Durable UI', link: '/klean-ui/durable-ui' },
        { text: 'Theming', link: '/klean-ui/theming' }
      ]
    },
    {
      text: 'Components',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/klean-ui/components/' },
        { text: 'Alert', link: '/klean-ui/components/alert' },
        { text: 'Avatar', link: '/klean-ui/components/avatar' },
        { text: 'Badge', link: '/klean-ui/components/badge' },
        { text: 'Button', link: '/klean-ui/components/button' },
        { text: 'Icons', link: '/klean-ui/components/icons' },
        { text: 'Card', link: '/klean-ui/components/card' },
        { text: 'Input', link: '/klean-ui/components/input' },
        { text: 'Tags Input', link: '/klean-ui/components/tags-input' },
        { text: 'Textarea', link: '/klean-ui/components/textarea' },
        { text: 'RichText', link: '/klean-ui/components/rich-text' },
        { text: 'Checkbox', link: '/klean-ui/components/checkbox' },
        { text: 'Radio', link: '/klean-ui/components/radio' },
        { text: 'Switch', link: '/klean-ui/components/switch' },
        { text: 'Separator', link: '/klean-ui/components/separator' },
        { text: 'Spinner', link: '/klean-ui/components/spinner' },
        { text: 'Tooltip', link: '/klean-ui/components/tooltip' },
        { text: 'Breadcrumb', link: '/klean-ui/components/breadcrumb' },
        { text: 'Tabs', link: '/klean-ui/components/tabs' },
        { text: 'Table', link: '/klean-ui/components/table' },
        { text: 'DataTable', link: '/klean-ui/components/data-table' },
        { text: 'Row Actions', link: '/klean-ui/components/row-actions' },
        { text: 'Bulk Actions', link: '/klean-ui/components/bulk-actions' },
        { text: 'Empty State', link: '/klean-ui/components/empty-state' },
        { text: 'Loading State', link: '/klean-ui/components/loading-state' },
        { text: 'Error State', link: '/klean-ui/components/error-state' },
        { text: 'Filter Bar', link: '/klean-ui/components/filter-bar' },
        { text: 'FileUpload', link: '/klean-ui/components/file-upload' },
        { text: 'Flag', link: '/klean-ui/components/flag' },
        { text: 'Sparkline', link: '/klean-ui/components/sparkline' },
        { text: 'Line Chart', link: '/klean-ui/components/line-chart' },
        { text: 'Pagination', link: '/klean-ui/components/pagination' },
        { text: 'Popover', link: '/klean-ui/components/popover' },
        { text: 'Menu', link: '/klean-ui/components/menu' },
        { text: 'Select', link: '/klean-ui/components/select' },
        { text: 'Combobox', link: '/klean-ui/components/combobox' },
        { text: 'Command', link: '/klean-ui/components/command' },
        { text: 'Dialog', link: '/klean-ui/components/dialog' },
        { text: 'Sheet', link: '/klean-ui/components/sheet' },
        { text: 'Sidebar', link: '/klean-ui/components/sidebar' },
        { text: 'Calendar', link: '/klean-ui/components/calendar' },
        { text: 'Date Picker', link: '/klean-ui/components/date-picker' },
        {
          text: 'Date Range Picker',
          link: '/klean-ui/components/date-range-picker'
        },
        {
          text: 'Schedule Picker',
          link: '/klean-ui/components/schedule-picker'
        },
        { text: 'Toast', link: '/klean-ui/components/toast' },
        { text: 'Slide', link: '/klean-ui/components/slide' },
        { text: 'Slider', link: '/klean-ui/components/slider' }
      ]
    },
    {
      text: 'Reference',
      collapsed: false,
      items: [{ text: 'CLI', link: '/klean-ui/cli' }]
    }
  ]
}

function captainVaneGuide() {
  return [
    {
      text: 'Getting started',
      collapsible: true,
      items: [
        { text: 'Introduction', link: '/captain-vane/' },
        {
          text: 'What is captain-vane?',
          link: '/captain-vane/what-is-captain-vane'
        },
        { text: 'Installation', link: '/captain-vane/installation' }
      ]
    },
    {
      text: 'Basic usage',
      collapsible: true,
      items: [{ text: 'Basic usage', link: '/captain-vane/basic-usage' }]
    }
  ]
}

function soundingGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/sounding/' },
        { text: 'Why Sounding', link: '/sounding/what-is-sounding' },
        { text: 'Runtime', link: '/sounding/how-it-works' },
        { text: 'Getting started', link: '/sounding/getting-started' },
        { text: 'Configuration', link: '/sounding/configuration' }
      ]
    },
    {
      text: 'Core concepts',
      collapsed: false,
      items: [
        { text: 'Trials', link: '/sounding/trials' },
        { text: 'Trial context', link: '/sounding/trial-context' },
        { text: 'Factories', link: '/sounding/factories' },
        { text: 'Scenarios', link: '/sounding/scenarios' },
        { text: 'Worlds', link: '/sounding/worlds' },
        { text: 'Auth and actors', link: '/sounding/auth-and-actors' },
        { text: 'Suite structure', link: '/sounding/organizing-your-suite' },
        { text: 'Plugins', link: '/sounding/plugins' }
      ]
    },
    {
      text: 'Writing trials',
      collapsed: false,
      items: [
        { text: 'Helpers', link: '/sounding/testing-helpers' },
        { text: 'JSON APIs', link: '/sounding/testing-json-apis' },
        { text: 'Inertia', link: '/sounding/testing-inertia' },
        { text: 'Websockets', link: '/sounding/websocket-testing' },
        { text: 'Browser', link: '/sounding/browser-testing' },
        { text: 'Visual regression', link: '/sounding/visual-regression' },
        { text: 'Mail', link: '/sounding/mail-testing' },
        { text: 'Stress testing', link: '/sounding/stress-testing' }
      ]
    },
    {
      text: 'Reference',
      collapsed: false,
      items: [
        {
          text: 'Request clients and transport',
          link: '/sounding/request-clients'
        }
      ]
    }
  ]
}

function gitVibeGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/git-vibe/' },
        { text: 'Philosophy', link: '/git-vibe/philosophy' },
        { text: 'Getting started', link: '/git-vibe/getting-started' },
        { text: 'Daily workflow', link: '/git-vibe/daily-workflow' }
      ]
    },
    {
      text: 'Working with AI',
      collapsed: false,
      items: [{ text: 'AI workflows', link: '/git-vibe/ai-workflows' }]
    },
    {
      text: 'Reference',
      collapsed: false,
      items: [{ text: 'CLI reference', link: '/git-vibe/cli-reference' }]
    },
    {
      text: 'Shipping',
      collapsed: false,
      items: [
        {
          text: 'Release and versioning',
          link: '/git-vibe/release-and-versioning'
        },
        { text: 'Configuration', link: '/git-vibe/configuration' }
      ]
    }
  ]
}

function guppyGuide() {
  return [
    {
      text: 'Getting started',
      collapsible: true,
      items: [
        { text: 'Introduction', link: '/guppy/' },
        { text: 'What is guppy?', link: '/guppy/what-is-guppy' },
        { text: 'Installation', link: '/guppy/installation' },
        { text: 'Activating guppy', link: '/guppy/activating-guppy' },
        { text: 'Deactivating guppy', link: '/guppy/deactivating-guppy' }
      ]
    },
    {
      text: 'Basic usage',
      collapsible: true,
      items: [{ text: 'Running code', link: '/guppy/running-code' }]
    },
    {
      text: 'Changelogs',
      collapsible: true,
      items: [
        {
          text: 'v1.1.2',
          link: 'https://glink.so/kelvin/guppy/changelogs/v1-1-2'
        },
        {
          text: 'v1.1.1',
          link: 'https://glink.so/kelvin/guppy/changelogs/guppy-v1-1-1'
        },
        {
          text: 'v1.1.0',
          link: 'https://glink.so/kelvin/guppy/changelogs/guppy-v1-1-0'
        },
        {
          text: 'v1.0.1',
          link: 'https://glink.so/kelvin/guppy/changelogs/guppy-v1-0-1'
        },
        {
          text: 'v1.0.0',
          link: 'https://glink.so/kelvin/guppy/changelogs/guppy-v1-0-0'
        },
        { text: 'Changelogs', link: 'https://glink.so/kelvin/guppy/changelogs' }
      ]
    }
  ]
}

function wishGuide() {
  return [
    {
      text: 'Getting started',
      collapsible: true,
      items: [
        { text: 'Introduction', link: '/wish/' },
        { text: 'What is Wish?', link: '/wish/what-is-wish' },
        { text: 'Installation', link: '/wish/installation' }
      ]
    },
    {
      text: 'Providers',
      collapsible: true,
      items: [
        { text: 'GitHub', link: '/wish/github' },
        { text: 'Google', link: '/wish/google' }
      ]
    }
  ]
}

function createSailsGuide() {
  return [
    {
      text: 'Getting started',
      collapsible: true,
      items: [
        { text: 'Introduction', link: '/create-sails/' },
        {
          text: 'What is create-sails?',
          link: '/create-sails/what-is-create-sails'
        }
      ]
    },
    {
      text: 'Basic usage',
      collapsible: true,
      items: [{ text: 'Basic usage', link: '/create-sails/basic-usage' }]
    }
  ]
}

function inertiaSailsGuide() {
  return [
    {
      text: 'Getting started',
      collapsed: false,
      items: [
        { text: 'Introduction', link: '/inertia-sails/' },
        {
          text: 'What is inertia-sails?',
          link: '/inertia-sails/what-is-inertia-sails'
        },
        { text: 'Installation', link: '/inertia-sails/installation' },
        { text: 'Configuration', link: '/inertia-sails/configuration' },
        { text: 'Basic usage', link: '/inertia-sails/basic-usage' }
      ]
    },
    {
      text: 'Responses',
      collapsed: false,
      items: [
        { text: 'Inertia responses', link: '/inertia-sails/responses' },
        { text: 'Redirects', link: '/inertia-sails/redirects' }
      ]
    },
    {
      text: 'Sharing Data',
      collapsed: false,
      items: [
        { text: 'Sharing data', link: '/inertia-sails/sharing-data' },
        { text: 'Flash messages', link: '/inertia-sails/flash-messages' },
        { text: 'Locals', link: '/inertia-sails/locals' }
      ]
    },
    {
      text: 'Props',
      collapsed: false,
      items: [
        { text: 'Once props', link: '/inertia-sails/once-props' },
        { text: 'Deferred props', link: '/inertia-sails/deferred-props' },
        { text: 'Merge props', link: '/inertia-sails/merge-props' },
        { text: 'Optional props', link: '/inertia-sails/optional-props' },
        { text: 'Always props', link: '/inertia-sails/always-props' }
      ]
    },
    {
      text: 'Advanced',
      collapsed: false,
      items: [
        { text: 'Infinite scroll', link: '/inertia-sails/infinite-scroll' },
        {
          text: 'History encryption',
          link: '/inertia-sails/history-encryption'
        },
        { text: 'Root view', link: '/inertia-sails/root-view' },
        {
          text: 'Server-side rendering',
          link: '/inertia-sails/server-side-rendering'
        },
        { text: 'Asset versioning', link: '/inertia-sails/asset-versioning' }
      ]
    }
  ]
}

function mailGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Getting Started', link: 'mail/getting-started' },
        { text: 'Configuration', link: 'mail/configuration' }
      ]
    },
    {
      text: 'Transports',
      collapsed: false,
      items: [
        { text: 'SMTP', link: 'mail/smtp-transport' },
        { text: 'Mailtrap', link: 'mail/mailtrap-transport' },
        { text: 'Resend', link: 'mail/resend-transport' },
        { text: 'Local Development', link: 'mail/local-development' }
      ]
    },
    {
      text: 'Writing Emails',
      collapsed: false,
      items: [
        { text: 'Template', link: 'mail/email-template' },
        { text: 'Layout', link: 'mail/email-layout' }
      ]
    },
    {
      text: 'Sending Emails',
      collapsed: false,
      items: [{ text: 'Send Helper', link: 'mail/send-helper' }]
    }
  ]
}

function boringStackGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Why the name', link: 'boring-stack/why-the-name' },
        { text: 'Who is it for', link: 'boring-stack/who-is-it-for' },
        {
          text: "What's in the stack",
          link: 'boring-stack/whats-in-the-stack'
        },
        { text: 'Getting started', link: 'boring-stack/getting-started' }
      ]
    },
    {
      text: 'The Basics',
      collapsed: false,
      items: [
        { text: 'Routing', link: 'boring-stack/routing' },
        { text: 'Navigation', link: 'boring-stack/navigation' },
        { text: 'Pages', link: 'boring-stack/pages' },
        { text: 'Layouts', link: 'boring-stack/layouts' },
        {
          text: 'Server-side rendering',
          link: 'boring-stack/server-side-rendering'
        },
        { text: 'Redirects', link: 'boring-stack/redirects' },
        { text: 'Validation', link: 'boring-stack/validation' },
        { text: 'Flash messages', link: 'boring-stack/flash-messages' }
      ]
    },
    {
      text: 'Data & Props',
      collapsed: false,
      items: [
        { text: 'Sharing data', link: 'boring-stack/sharing-data' },
        { text: 'Deferred props', link: 'boring-stack/deferred-props' },
        { text: 'Merging props', link: 'boring-stack/merging-props' },
        { text: 'Once props', link: 'boring-stack/once-props' },
        { text: 'Infinite scroll', link: 'boring-stack/infinite-scroll' },
        { text: 'Locals', link: 'boring-stack/locals' }
      ]
    },
    {
      text: 'Guides',
      collapsed: false,
      items: [
        { text: 'Authentication', link: 'boring-stack/authentication' },
        { text: 'Authorization', link: 'boring-stack/authorization' },
        { text: 'Database', link: 'boring-stack/database' },
        { text: 'Email', link: 'boring-stack/email' },
        { text: 'Session', link: 'boring-stack/session' },
        { text: 'File uploads', link: 'boring-stack/file-uploads' },
        { text: 'Testing', link: 'boring-stack/testing' },
        { text: 'Error handling', link: 'boring-stack/error-handling' }
      ]
    },
    {
      text: 'Cookbook',
      collapsed: false,
      items: [{ text: 'Testing', link: 'boring-stack/cookbook/testing' }]
    },
    {
      text: 'Templates',
      collapsed: false,
      items: [
        { text: 'Mellow', link: 'boring-stack/mellow' },
        { text: 'Ascent', link: 'boring-stack/ascent' }
      ]
    },
    {
      text: 'Deploy',
      collapsed: false,
      items: [
        { text: 'Slipway', link: 'boring-stack/slipway' },
        { text: 'Render', link: 'boring-stack/render' },
        { text: 'Railway', link: 'boring-stack/railway' },
        { text: 'Coolify', link: 'boring-stack/coolify' }
      ]
    },
    {
      text: 'Configuration',
      collapsed: true,
      items: [
        {
          text: 'Type checking JS files',
          link: 'boring-stack/type-checking-js-files'
        }
      ]
    }
  ]
}

function SailsContentGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Motivation', link: 'content/motivation' },
        { text: 'Getting started', link: 'content/getting-started' }
      ]
    },
    {
      text: 'The Basics',
      collapsed: false,
      items: [
        { text: 'Content collections', link: 'content/collections' },
        { text: 'Querying collections', link: 'content/querying-collections' },
        { text: 'Configuration', link: 'content/configuration' },
        { text: 'Partials', link: 'content/partials' }
      ]
    }
  ]
}

function SailsStashGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [{ text: 'Getting started', link: 'sails-stash/getting-started' }]
    },
    {
      text: 'Stores',
      collapsed: false,
      items: [
        { text: 'Memory', link: 'sails-stash/memory' },
        { text: 'Redis', link: 'sails-stash/redis' },
        { text: 'SQLite', link: 'sails-stash/sqlite' },
        { text: 'Memcached', link: 'sails-stash/memcached' }
      ]
    },
    {
      text: 'The Basics',
      collapsed: false,
      items: [
        { text: 'Cache usage', link: 'sails-stash/cache-usage' },
        { text: 'Configuration', link: 'sails-stash/configuration' }
      ]
    }
  ]
}

function SailsPayGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Getting started', link: 'sails-pay/getting-started' },
        { text: 'Providers', link: 'sails-pay/providers' }
      ]
    },
    {
      text: 'Payment Providers',
      collapsed: false,
      items: [
        { text: 'Lemon Squeezy', link: 'sails-pay/lemonsqueezy' },
        { text: 'Flutterwave', link: 'sails-pay/flutterwave' },
        { text: 'Paga', link: 'sails-pay/paga' },
        { text: 'Paystack', link: 'sails-pay/paystack' },
        { text: 'Bachs', link: 'sails-pay/bachs' }
      ]
    },
    {
      text: 'Checkout',
      collapsed: false,
      items: [{ text: 'Creating checkouts', link: 'sails-pay/checkout' }]
    },
    {
      text: 'Connect',
      collapsed: false,
      items: [{ text: 'Accounts and payouts', link: 'sails-pay/connect' }]
    },
    {
      text: 'Transactions',
      collapsed: false,
      items: [
        {
          text: 'Verify transaction',
          link: 'sails-pay/verify-transaction'
        }
      ]
    },
    {
      text: 'Webhooks',
      collapsed: false,
      items: [{ text: 'Verifying webhooks', link: 'sails-pay/webhooks' }]
    },
    {
      text: 'Subscriptions',
      collapsed: false,
      items: [
        { text: 'Retrieving subscriptions', link: 'sails-pay/subscriptions' }
      ]
    }
  ]
}

function SailsFlashGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [{ text: 'Getting started', link: 'sails-flash/getting-started' }]
    }
  ]
}

function SailsClearanceGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Getting started', link: 'clearance/getting-started' },
        { text: 'Usage', link: 'clearance/usage' }
      ]
    }
  ]
}

function ConnectSQLiteGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Getting started', link: 'connect-sqlite/getting-started' },
        { text: 'Configuration', link: 'connect-sqlite/configuration' }
      ]
    },
    {
      text: 'Reference',
      collapsed: false,
      items: [{ text: 'API', link: 'connect-sqlite/api' }]
    }
  ]
}

function SailsSQLiteGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Getting started', link: 'sails-sqlite/getting-started' },
        { text: 'Configuration', link: 'sails-sqlite/configuration' }
      ]
    },
    {
      text: 'Usage',
      collapsed: false,
      items: [
        { text: 'Model definitions', link: 'sails-sqlite/model-definitions' },
        { text: 'Advanced features', link: 'sails-sqlite/advanced-features' },
        {
          text: 'Performance optimization',
          link: 'sails-sqlite/performance-optimization'
        }
      ]
    },
    {
      text: 'Production',
      collapsed: false,
      items: [
        { text: 'Deployment', link: 'sails-sqlite/deployment' },
        { text: 'Monitoring', link: 'sails-sqlite/monitoring' }
      ]
    }
  ]
}

function SailsQuestGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'What is job scheduling?', link: 'sails-quest/introduction' },
        { text: 'How Quest works', link: 'sails-quest/how-it-works' },
        { text: 'Getting started', link: 'sails-quest/getting-started' },
        { text: 'Configuration', link: 'sails-quest/configuration' }
      ]
    },
    {
      text: 'Writing Jobs',
      collapsed: false,
      items: [
        { text: 'Creating jobs', link: 'sails-quest/creating-jobs' },
        { text: 'Scheduling', link: 'sails-quest/scheduling' },
        { text: 'Job inputs', link: 'sails-quest/job-inputs' }
      ]
    },
    {
      text: 'Managing Jobs',
      collapsed: false,
      items: [
        { text: 'Job management', link: 'sails-quest/job-management' },
        { text: 'Events', link: 'sails-quest/events' },
        { text: 'Examples', link: 'sails-quest/examples' }
      ]
    }
  ]
}

function SentrySailsGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Getting started', link: 'sentry-sails/getting-started' },
        { text: 'Configuration', link: 'sentry-sails/configuration' }
      ]
    },
    {
      text: 'Usage',
      collapsed: false,
      items: [
        { text: 'Capturing errors', link: 'sentry-sails/capturing-errors' },
        { text: 'Context & Breadcrumbs', link: 'sentry-sails/context' }
      ]
    },
    {
      text: 'Advanced',
      collapsed: false,
      items: [{ text: 'Source Maps', link: 'sentry-sails/source-maps' }]
    }
  ]
}

function pelliculeGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/pellicule/' },
        { text: 'What is Pellicule?', link: '/pellicule/what-is-pellicule' },
        { text: 'How It Works', link: '/pellicule/how-it-works' },
        { text: 'Getting Started', link: '/pellicule/getting-started' }
      ]
    },
    {
      text: 'Integrations',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/pellicule/integrations' },
        { text: 'Vite', link: '/pellicule/vite' },
        { text: 'The Boring Stack', link: '/pellicule/boring-stack' },
        { text: 'Rsbuild', link: '/pellicule/rsbuild' },
        { text: 'Laravel', link: '/pellicule/laravel' },
        { text: 'Nuxt', link: '/pellicule/nuxt' },
        { text: 'Quasar', link: '/pellicule/quasar' }
      ]
    },
    {
      text: 'Concepts',
      collapsed: false,
      items: [
        { text: 'Frames', link: '/pellicule/frames' },
        { text: 'Video Config', link: '/pellicule/video-config' },
        { text: 'Sequences', link: '/pellicule/sequences' }
      ]
    },
    {
      text: 'Macros',
      collapsed: false,
      items: [
        { text: 'defineVideoConfig', link: '/pellicule/define-video-config' }
      ]
    },
    {
      text: 'Composables',
      collapsed: false,
      items: [
        { text: 'useFrame', link: '/pellicule/use-frame' },
        { text: 'useVideoConfig', link: '/pellicule/use-video-config' },
        { text: 'useSequence', link: '/pellicule/use-sequence' }
      ]
    },
    {
      text: 'Components',
      collapsed: false,
      items: [{ text: 'Sequence', link: '/pellicule/sequence' }]
    },
    {
      text: 'Animations',
      collapsed: false,
      items: [
        { text: 'Interpolate', link: '/pellicule/interpolate' },
        { text: 'Easing', link: '/pellicule/easing' }
      ]
    },
    {
      text: 'Reference',
      collapsed: false,
      items: [
        { text: 'CLI', link: '/pellicule/cli' },
        { text: 'Dev Preview', link: '/pellicule/dev-preview' }
      ]
    },
    {
      text: 'AI',
      collapsed: false,
      items: [{ text: 'Agent Skills', link: '/pellicule/agent-skills' }]
    }
  ]
}

function durableUiGuide() {
  return [
    {
      text: 'Philosophy',
      collapsed: false,
      items: [
        {
          text: 'What is Durable UI?',
          link: '/durable-ui/what-is-durable-ui'
        }
      ]
    },
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/durable-ui/' },
        { text: 'Getting Started', link: '/durable-ui/getting-started' }
      ]
    },
    {
      text: 'Scan',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/durable-ui/scan' },
        { text: 'Checks', link: '/durable-ui/scan/checks' },
        {
          text: 'CLI Reference',
          link: '/durable-ui/scan/cli-reference'
        },
        {
          text: 'Output and JSON',
          link: '/durable-ui/scan/output'
        },
        { text: 'CI and Limitations', link: '/durable-ui/scan/ci' }
      ]
    },
    {
      text: 'Progress',
      collapsed: false,
      items: [
        {
          text: 'Overview',
          link: '/durable-ui/progress'
        },
        {
          text: 'form-draft',
          link: '/durable-ui/progress/form-draft'
        },
        {
          text: 'wizard-draft',
          link: '/durable-ui/progress/wizard-draft'
        }
      ]
    },
    {
      text: 'URL',
      collapsed: false,
      items: [
        {
          text: 'Overview',
          link: '/durable-ui/url'
        },
        {
          text: 'query-state',
          link: '/durable-ui/url/query-state'
        }
      ]
    }
  ]
}

function sailsAiGuide() {
  return [
    {
      text: 'Getting Started',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/sails-ai/' },
        { text: 'Getting Started', link: '/sails-ai/getting-started' },
        { text: 'Configuration', link: '/sails-ai/configuration' }
      ]
    },
    {
      text: 'Usage',
      collapsed: false,
      items: [
        { text: 'Chat', link: '/sails-ai/chat' },
        { text: 'Streaming', link: '/sails-ai/streaming' },
        { text: 'Asynchronous Speech', link: '/sails-ai/speech' }
      ]
    },
    {
      text: 'Adapters',
      collapsed: false,
      items: [
        { text: 'Local', link: '/sails-ai/local' },
        { text: 'OpenAI', link: '/sails-ai/openai' },
        { text: 'YarnGPT', link: '/sails-ai/yarngpt' },
        { text: 'TinyASR', link: '/sails-ai/tinyasr' },
        { text: 'Building Adapters', link: '/sails-ai/adapters' }
      ]
    }
  ]
}

function sailsFlareGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/sails-flare/' },
        { text: 'Getting started', link: '/sails-flare/getting-started' },
        { text: 'Configuration', link: '/sails-flare/configuration' }
      ]
    },
    {
      text: 'Usage',
      collapsed: false,
      items: [
        {
          text: 'Firing notifications',
          link: '/sails-flare/firing-notifications'
        },
        { text: 'Client integration', link: '/sails-flare/client-integration' },
        { text: 'Web push', link: '/sails-flare/web-push' }
      ]
    },
    {
      text: 'Advanced',
      collapsed: false,
      items: [
        { text: 'Building adapters', link: '/sails-flare/building-adapters' }
      ]
    }
  ]
}

function slipwayGuide() {
  return [
    {
      text: 'Introduction',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/slipway/' },
        {
          text: 'Changelog',
          link: 'https://github.com/sailscastshq/slipway/releases'
        },
        { text: 'What is Slipway?', link: '/slipway/what-is-slipway' },
        { text: 'Why Slipway?', link: '/slipway/why-slipway' },
        { text: 'The Name', link: '/slipway/the-name' },
        {
          text: 'Philosophy & Architecture',
          link: '/slipway/philosophy-and-architecture'
        }
      ]
    },
    {
      text: 'Getting Started',
      collapsed: false,
      items: [
        { text: 'Requirements', link: '/slipway/requirements' },
        { text: 'Server Installation', link: '/slipway/server-installation' },
        { text: 'Initial Setup', link: '/slipway/initial-setup' },
        { text: 'Your First Deploy', link: '/slipway/first-deploy' },
        { text: 'Uninstallation', link: '/slipway/uninstallation' }
      ]
    },
    {
      text: 'Server Administration',
      collapsed: false,
      items: [
        { text: 'Configuration', link: '/slipway/configuration' },
        { text: 'Instance URL', link: '/slipway/instance-url' },
        {
          text: 'Ingress & Firewall',
          link: '/slipway/ingress-and-firewall'
        },
        { text: 'Custom Domain & SSL', link: '/slipway/custom-domain' },
        { text: 'Settings', link: '/slipway/settings' },
        { text: 'Notifications', link: '/slipway/notifications' },
        { text: 'Updates', link: '/slipway/updates' }
      ]
    },
    {
      text: 'CLI',
      collapsed: false,
      items: [
        { text: 'Workflow', link: '/slipway/cli' },
        { text: 'Installation', link: '/slipway/cli-installation' },
        { text: 'Authentication', link: '/slipway/cli-authentication' },
        { text: 'Commands Reference', link: '/slipway/cli-commands' }
      ]
    },
    {
      text: 'Projects',
      collapsed: false,
      items: [
        { text: 'Creating Projects', link: '/slipway/creating-projects' },
        {
          text: 'Project Configuration',
          link: '/slipway/project-configuration'
        },
        { text: 'Git Integration', link: '/slipway/git-integration' }
      ]
    },
    {
      text: 'Deployments',
      collapsed: false,
      items: [
        { text: 'How Deployments Work', link: '/slipway/how-deployments-work' },
        { text: 'Deploy Command', link: '/slipway/deploy-command' },
        { text: 'Deployment Logs', link: '/slipway/deployment-logs' },
        { text: 'Release Flags', link: '/slipway/release-flags' },
        { text: 'Rollbacks', link: '/slipway/rollbacks' },
        { text: 'Auto-Deploy', link: '/slipway/auto-deploy' },
        { text: 'Slipway CI', link: '/slipway/ci' },
        { text: 'CI Resource Budgets', link: '/slipway/ci-resources' },
        { text: 'Migrating Existing CI', link: '/slipway/ci-migration' }
      ]
    },
    {
      text: 'Configuration',
      collapsed: false,
      items: [
        {
          text: 'Environment Variables',
          link: '/slipway/environment-variables'
        },
        {
          text: 'Global Environment Variables',
          link: '/slipway/global-environment-variables'
        },
        { text: 'Secrets', link: '/slipway/secrets' },
        { text: 'File Uploads', link: '/slipway/file-uploads' },
        { text: 'Database Services', link: '/slipway/database-services' },
        { text: 'Custom Services', link: '/slipway/custom-services' },
        { text: 'Private Backup Storage', link: '/slipway/backup-storage' },
        { text: 'External PostgreSQL', link: '/slipway/external-postgresql' },
        {
          text: 'Multi-App Environments',
          link: '/slipway/multi-app'
        }
      ]
    },
    {
      text: 'Operations',
      collapsed: false,
      items: [
        { text: 'Choose a tool', link: '/slipway/operations' },
        { text: 'Helm', link: '/slipway/helm' },
        { text: 'Bridge', link: '/slipway/bridge' },
        { text: 'Support Views', link: '/slipway/bridge-support' },
        { text: 'Bearing', link: '/slipway/bearing' },
        { text: 'Content', link: '/slipway/content' },
        { text: 'Quest', link: '/slipway/quest' },
        { text: 'Dock', link: '/slipway/dock' },
        { text: 'Test a backup restore', link: '/slipway/restore-tests' },
        { text: 'Lookout', link: '/slipway/lookout' },
        { text: 'Decoys', link: '/slipway/decoys' },
        { text: 'Bosun', link: '/slipway/bosun' },
        { text: 'Instance maintenance', link: '/slipway/instance-maintenance' }
      ]
    },
    {
      text: 'Wake',
      collapsed: false,
      items: [
        { text: 'Overview and Setup', link: '/slipway/wake' },
        { text: 'Collection and Consent', link: '/slipway/wake-collection' },
        { text: 'Goals and Revenue', link: '/slipway/wake-revenue' },
        { text: 'Operations and Recovery', link: '/slipway/wake-operations' }
      ]
    },
    {
      text: 'Team & Security',
      collapsed: false,
      items: [
        { text: 'Team Management', link: '/slipway/team-management' },
        { text: 'Audit Logs', link: '/slipway/audit-logs' },
        { text: 'Deploy Tokens', link: '/slipway/deploy-tokens' }
      ]
    }
  ]
}

function temboGuide() {
  return [
    {
      text: 'TemboAI',
      items: [
        { text: 'Product overview', link: '/tembo-ai/' },
        {
          text: 'TemboAI Voice API',
          collapsed: false,
          items: [
            { text: 'Overview and Authentication', link: '/tembo-ai/voice' },
            { text: 'Quick Start', link: '/tembo-ai/voice#quick-start' },
            {
              text: 'Endpoints and Errors',
              link: '/tembo-ai/voice#endpoints-and-errors'
            },
            {
              text: 'Credits and Billing',
              link: '/tembo-ai/voice#credits-and-billing'
            },
            {
              text: 'Audio, Permissions and Retention',
              link: '/tembo-ai/voice#audio-permissions-and-retention'
            }
          ]
        }
      ]
    }
  ]
}

function sailsMcpGuide() {
  return [
    {
      text: 'Sails MCP',
      collapsed: false,
      items: [
        { text: 'Overview', link: '/sails-mcp/' },
        { text: 'Why Sails MCP', link: '/sails-mcp/what-is-sails-mcp' },
        { text: 'Getting started', link: '/sails-mcp/getting-started' },
        { text: 'Configuration', link: '/sails-mcp/configuration' }
      ]
    },
    {
      text: 'Integration',
      collapsed: false,
      items: [
        { text: 'Actions2 tools', link: '/sails-mcp/actions' },
        {
          text: 'Application-owned servers',
          link: '/sails-mcp/server-factory'
        },
        { text: 'Security', link: '/sails-mcp/security' },
        { text: 'Transport and testing', link: '/sails-mcp/transport' },
        { text: 'Hagfish example', link: '/sails-mcp/hagfish' }
      ]
    }
  ]
}
