import { defineConfig } from 'vitepress'

// 《普通人 AI 实战红宝书》极简版 VitePress 配置
export default defineConfig({
  lang: 'zh-CN',
  title: '普通人 AI 实战红宝书',
  description: '不会写代码，也能用 AI 做出好东西。跟着做，20 分钟做出你的第一个作品。',

  // 清除 URL 中的 .html 后缀
  cleanUrls: true,

  // 彻底隐藏尚未写完的草稿页面，绝不让读者点进空页面
  srcExclude: ['_drafts/**'],

  // 页面头部信息
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/images/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#C93B2B' }],
    ['meta', { name: 'author', content: 'C叔 · AI博物志' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: '普通人 AI 实战红宝书' }],
    ['meta', { property: 'og:description', content: '不会写代码，也能用 AI 做出好东西。跟着做，20 分钟做出你的第一个作品。' }],
    ['meta', { property: 'og:url', content: 'https://red.chrisqulab.com' }]
  ],

  // 站点地图
  sitemap: {
    hostname: 'https://red.chrisqulab.com'
  },

  themeConfig: {
    logo: '/images/logo.svg',
    siteTitle: '普通人 AI 实战红宝书',

    // 顶部导航极简，只留核心入口
    nav: [
      { text: '开始学', link: '/01-start/01-first-project' },
      { text: '全部课程', link: '/courses' },
      { text: '每日妙用', link: '/daily' }
    ],

    // 左侧目录：只放当前已随公众号同步上线的课程；进阶先预留，左侧工具表已隐藏
    sidebar: [
      {
        text: '基础课程',
        collapsed: false,
        items: [
          { text: '第 1 课：做一张信息卡片', link: '/01-start/01-first-project' },
          { text: '第 2 课：让 AI 听懂你的话', link: '/01-start/02-mindset-and-prompts' },
          { text: '第 3 课：画一张不像 AI 的真人照', link: '/02-visual/01-remove-ai-plastic' },
          { text: '第 4 课：微表情与电影机位控制', link: '/02-visual/02-expression-and-camera' },
          { text: '第 5 课：批量出风格统一的套图', link: '/02-visual/03-series-skeleton' },
          { text: '第 6 课：拆美学零件与建素材库', link: '/02-visual/04-visual-gene-assets' },
          { text: '第 7 课：发 AI 内容怎么涨第一批铁粉', link: '/02-visual/05-cold-start-growth' }
        ]
      },
      // 进阶板块先预留，暂不放内容，后续随公众号连载同步开放：
      // {
      //   text: '进阶（学完基础再看）',
      //   collapsed: true,
      //   items: [
      //     { text: '进阶 1：我是怎么用 AI 找选题和查资料的', link: '/03-workflows/08-content-pipelines' },
      //     { text: '进阶 2：发 AI 内容怎么涨第一批铁粉', link: '/03-workflows/09-cold-start-growth' }
      //   ]
      // },
      {
        text: '关于',
        collapsed: false,
        items: [
          { text: 'AI 每日妙用', link: '/daily' },
          { text: '我是 C 叔', link: '/01-start/' }
        ]
      }
    ],

    // 右上角保留极简 GitHub 图标
    socialLinks: [
      { icon: 'github', link: 'https://github.com/chrisqu9527/ai-redbook' }
    ],

    // 站内本地中文搜索
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索',
            buttonAriaLabel: '搜索课程'
          },
          modal: {
            noResultsText: '没有找到相关内容，换个词试试',
            resetButtonTitle: '清除',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    // 中文界面文案
    outline: {
      label: '本页内容',
      level: [2, 3]
    },
    docFooter: {
      prev: '上一课',
      next: '下一课'
    },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '浅色模式',
    darkModeSwitchTitle: '深色模式',
    sidebarMenuLabel: '课程目录',
    returnToTopLabel: '回到顶部',

    // 版本号与开源协议统一低调收进页脚，不在首页制造术语噪音
    footer: {
      message: '当前版本 v2026.12 · 遵循 CC BY-NC-SA 4.0 开源协议免费阅读',
      copyright: 'Copyright © 2026 C叔 · AI博物志 · red.chrisqulab.com'
    }
  }
})
