import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import WechatCTA from './components/WechatCTA.vue'
import ChapterMeta from './components/ChapterMeta.vue'
import SimpleHome from './components/SimpleHome.vue'
import DailyHot from './components/DailyHot.vue'
import BeforeAfterSlider from './components/BeforeAfterSlider.vue'
import PromptBuilder from './components/PromptBuilder.vue'
import './custom.css'

// 自定义 VitePress 主题入口：
// 1. 正文页面底部自动挂载极简公众号引导条（WechatCTA）
// 2. 全局注册精简时长提示、极简首页、前后对比拖动滑块与积木式提示词拼装器
export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-after': () => h(WechatCTA)
    })
  },
  enhanceApp({ app }: { app: any }) {
    app.component('ChapterMeta', ChapterMeta)
    app.component('SimpleHome', SimpleHome)
    app.component('WechatCTA', WechatCTA)
    app.component('DailyHot', DailyHot)
    app.component('BeforeAfterSlider', BeforeAfterSlider)
    app.component('PromptBuilder', PromptBuilder)
  }
}
