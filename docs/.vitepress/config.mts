import { defineConfig } from 'vitepress'

const isGitHubPages = Boolean(process.env.GITHUB_ACTIONS)
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'docker-panel-wiki'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Docker-Panel Wiki',
  description: '以 Docker 服务导航为核心的一体化导航与容器管理平台',
  base: isGitHubPages ? `/${repoName}/` : '/',
  cleanUrls: true,
  outDir: '../site',
  head: [
    ['link', { rel: 'icon', href: isGitHubPages ? `/${repoName}/assets/favicon.png` : '/assets/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#080b10' }],
    ['meta', { name: 'color-scheme', content: 'dark light' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Docker-Panel Wiki' }],
    ['meta', { property: 'og:description', content: '以 Docker 服务导航为核心的一体化导航与容器管理平台：安装教程、使用教程与版本日志。' }],
    ['meta', { property: 'og:image', content: `https://980513myb.github.io/${repoName}/assets/wiki/og-image.jpg` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],
  themeConfig: {
    logo: '/assets/brand-logo.png',
    siteTitle: 'Docker-Panel',
    nav: [
      { text: '首页', link: '/' },
      { text: '安装教程', link: '/Installation' },
      { text: '使用教程', link: '/Usage' },
      { text: '故障自检', link: '/Troubleshooting' },
      { text: '版本日志', link: '/Changelog' }
    ],
    sidebar: {
      '/Installation': [
        {
          text: '安装教程',
          items: [
            { text: '部署 Docker-Panel', link: '/Installation' },
            { text: 'Telegram 频道', link: '/Installation#telegram-频道' }
          ]
        }
      ],
      '/Usage': [
        {
          text: '使用教程',
          items: [
            { text: '总体工作方式', link: '/Usage#总体工作方式' },
            { text: '前端导航页', link: '/Usage#前端导航页' },
            { text: '后端容器面板', link: '/Usage#后端容器面板' }
          ]
        }
      ],
      '/Troubleshooting': [
        { text: '故障自检', items: [{ text: '按现象定位问题', link: '/Troubleshooting' }] }
      ],
      '/Changelog': [
        { text: '版本日志', items: [{ text: '版本记录', link: '/Changelog' }] }
      ]
    },
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                noResultsText: '未找到相关内容',
                resetButtonTitle: '清除查询',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
              }
            }
          }
        }
      }
    },
    outline: { level: [2, 3], label: '本页内容' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '最后更新于' },
    darkModeSwitchLabel: '外观',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',
    externalLinkIcon: true,
    socialLinks: [
      { icon: 'github', link: 'https://github.com/980513Myb/docker-panel-wiki' }
    ],
    footer: {
      message: 'Docker navigation, automated.',
      copyright: 'Docker-Panel Wiki'
    }
  },
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
    lineNumbers: true
  },
  sitemap: { hostname: `https://980513myb.github.io/${repoName}/` }
})
