import { viteBundler } from '@vuepress/bundler-vite'
import { searchPlugin } from '@vuepress/plugin-search'
import { classicTheme } from '@vuepress/theme-classic'
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  bundler: viteBundler({
    // The theme helper imports VuePress virtual modules resolved during SSR.
    viteOptions: { ssr: { noExternal: ['@vuepress/theme-helper'] } }
  }),
  locales: {
    '/': {
      lang: 'zh-CN',
      title: 'Nexmoe 主题文档',
      description: 'Nexmoe 主题文档'
    },
    '/en/': {
      lang: 'en-US',
      title: 'Nexmoe theme docs',
      description: 'Nexmoe theme docs'
    }
  },
  theme: classicTheme({
    repo: 'nexmoe/hexo-theme-nexmoe',
    repoLabel: 'GitHub',
    docsDir: 'WIKI',
    docsBranch: 'master',
    editLink: true,
    colorMode: 'light',
    colorModeSwitch: false,
    locales: {
      '/': {
        selectLanguageText: '选择语言',
        selectLanguageName: '简体中文',
        editLinkText: '编辑此页',
        lastUpdatedText: '最后编辑',
        navbar: [
          { text: 'Hexo', link: '/hexo/' },
          { text: '组件', link: '/component/basic/icon.html' },
          { text: '贡献', link: '/contribution/' }
        ],
        sidebar: {
          '/hexo/': [{
            text: '指南',
            children: ['README.md', 'use.md', 'comment.md', 'notice.md', 'math.md', 'statistics.md']
          }],
          '/component/': [{
            text: '基础',
            children: ['basic/icon.md', 'basic/color.md']
          }],
          '/contribution/': ['README.md']
        }
      },
      '/en/': {
        selectLanguageText: 'Languages',
        selectLanguageName: 'English',
        editLinkText: 'Edit this page on GitHub',
        navbar: [
          { text: 'Hexo', link: '/en/Hexo/' },
          { text: 'Component', link: '/en/component/basic/icon.html' }
        ],
        sidebar: {
          '/en/Hexo/': [{
            text: 'Guide',
            children: ['README.md', 'use.md', 'comment.md', 'notice.md']
          }],
          '/en/component/': [{
            text: 'Basic',
            children: ['basic/icon.md', 'basic/color.md']
          }]
        }
      }
    }
  }),
  plugins: [searchPlugin()]
})
