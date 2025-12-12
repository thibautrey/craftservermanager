import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "CraftServerManager API",
  description: "Complete API documentation for CraftServerManager Minecraft plugin",
  base: '/',
  
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: '/logo.svg',
    
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Getting Started', link: '/getting-started' },
      { text: 'API Reference', link: '/api/' }
    ],

    sidebar: [
      {
        text: 'Introduction',
        items: [
          { text: 'Getting Started', link: '/getting-started' },
          { text: 'Authentication', link: '/authentication' }
        ]
      },
      {
        text: 'API Reference',
        items: [
          { text: 'Overview', link: '/api/' },
          { text: 'Authentication', link: '/api/auth' },
          { text: 'Whitelist', link: '/api/whitelist' },
          { text: 'Players', link: '/api/players' },
          { text: 'Economy', link: '/api/economy' },
          { text: 'Shop', link: '/api/shop' },
          { text: 'Jobs', link: '/api/jobs' },
          { text: 'Admin', link: '/api/admin' },
          { text: 'Server', link: '/api/server' },
          { text: 'Teleport', link: '/api/teleport' },
          { text: 'Leaderboard', link: '/api/leaderboard' }
        ]
      },
      {
        text: 'Advanced',
        items: [
          { text: 'Error Handling', link: '/error-handling' },
          { text: 'Rate Limiting', link: '/rate-limiting' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/thibautrey/craftservermanager' }
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2024-present CraftServerManager'
    },

    search: {
      provider: 'local'
    }
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }]
  ]
})
