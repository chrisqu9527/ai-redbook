<script setup lang="ts">
import { ref } from 'vue'
import BeforeAfterSlider from './BeforeAfterSlider.vue'

// 底部微信二维码（带兜底占位图）
const qrSrc = ref('/images/wechat-qr.jpg')
const onQrError = () => {
  if (qrSrc.value !== '/images/wechat-qr-placeholder.svg') {
    qrSrc.value = '/images/wechat-qr-placeholder.svg'
  }
}

// 4 张全部真实可点击的成品展示卡片
const showcaseWorks = [
  {
    tag: '第 1 课',
    title: '不像 AI 的真人实拍照',
    desc: '彻底去掉假塑料脸，像手机随手抓拍',
    img: '/images/visual/p1_good_candid.jpg',
    link: '/02-visual/01-remove-ai-plastic'
  },
  {
    tag: '第 2 课',
    title: '听懂人话的表情与角度',
    desc: '讲个小故事，让 AI 精准画出微表情',
    img: '/images/visual/p2_good_naixiong.jpg',
    link: '/02-visual/02-expression-and-camera'
  },
  {
    tag: '第 3 课',
    title: '画风统一的系列插画套图',
    desc: '一套填空骨架，批量出图不跑偏',
    img: '/images/visual/p3_series_libai.jpg',
    link: '/02-visual/03-series-skeleton'
  },
  {
    tag: '第 4 课',
    title: '拆出光影与配色举一反三',
    desc: '告别死抄提示词，换个主题照样高级',
    img: '/images/visual/p4_migrated_street.jpg',
    link: '/02-visual/04-visual-gene-assets'
  }
]

// 4 大按需快捷入口门牌
const quickPaths = [
  {
    icon: '🎨',
    badge: '零基础推荐',
    title: '系统学 AI 画图（第 1–4 课）',
    desc: '从去掉塑料假人感，到批量出风格统一的套图，每一步都能直接照抄。',
    link: '/02-visual/01-remove-ai-plastic',
    cta: '去学基础课 →'
  },
  {
    icon: '🧱',
    badge: '在线工具',
    title: '不想背词？打开拼词工坊',
    desc: '像搭积木一样点选主体、场景、光线和质感，点一下就能直接复制去画图。',
    link: '/prompt-builder',
    cta: '立刻在线拼词 →'
  },
  {
    icon: '⚡',
    badge: '高频更新',
    title: 'AI 每日妙用',
    desc: '每天 1 个上班、生活里立马用得上的小妙招，几分钟省下两小时。',
    link: '/daily',
    cta: '看看今天妙招 →'
  },
  {
    icon: '🚀',
    badge: '持续连载',
    title: '自媒体涨粉与不露脸短视频',
    desc: '第 5 课已上线，更多低成本 AI 动画与起号实操正随公众号同步更新。',
    link: '/02-visual/05-cold-start-growth',
    cta: '看冷启动实战 →'
  }
]
</script>

<template>
  <div class="redbook-home">
    <!-- 1. 杂志书卷质感首屏：左侧大白话承诺 + 右侧直接可拖动的前后对比滑块 -->
    <section class="hero-surface">
      <div class="hero-inner">
        <div class="hero-copy">
          <div class="hero-pill">
            <span class="pill-dot" />
            <span>免费开源 · 随公众号「AI博物志」持续更新</span>
          </div>

          <h1 class="hero-title">
            不会写代码，<br />
            也能用 AI <span class="title-accent">做出好东西</span>
          </h1>

          <p class="hero-desc">
            不讲听不懂的英文黑话，只写普通人照着抄就能出活的实在步骤。跟着练，20 分钟做出第一件拿得出手的作品。
          </p>

          <div class="hero-actions">
            <a href="/02-visual/01-remove-ai-plastic" class="btn-primary">
              从第 1 课开始 →
            </a>
            <a href="/prompt-builder" class="btn-secondary">
              免费玩拼词工坊
            </a>
          </div>

          <div class="hero-trust">
            <span>✓ 全站免费阅读</span>
            <span>✓ 零代码门槛</span>
            <span>✓ 每课附实测对比与模板</span>
          </div>
        </div>

        <!-- 首屏王牌互动区：进站 3 秒就能亲手滑动感受差别 -->
        <div class="hero-interactive">
          <div class="demo-frame">
            <div class="demo-bar">
              <span class="demo-badge">👆 左右拖动滑块试试</span>
              <span class="demo-sub">第 1 课真实效果对比</span>
            </div>
            <div class="demo-slider-wrap">
              <BeforeAfterSlider
                before-src="/images/visual/p1_bad_plastic.jpg"
                after-src="/images/visual/p1_good_candid.jpg"
                before-label="常规写法（假塑料感）"
                after-label="改词后（手机实拍感）"
                caption="只改了 3 句大白话，人物质感立刻脱胎换骨"
                :initial-percent="48"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="home-container">
      <!-- 2. 真实成品画廊：全部高清真图、全部可点击直达 -->
      <section class="section-block">
        <div class="section-header">
          <span class="section-eyebrow">眼见为实</span>
          <h2 class="section-heading">照着红宝书，你能直接做出这些</h2>
          <p class="section-lead">点进任意一张成品图，就能看到完整的大白话步骤和可以直接复制的提示词。</p>
        </div>

        <div class="works-grid">
          <a
            v-for="item in showcaseWorks"
            :key="item.link"
            :href="item.link"
            class="work-card"
          >
            <div class="work-media">
              <img :src="item.img" :alt="item.title" loading="lazy" />
              <span class="work-tag">{{ item.tag }}</span>
            </div>
            <div class="work-body">
              <h3>{{ item.title }}</h3>
              <p>{{ item.desc }}</p>
              <span class="work-go">查看做法 →</span>
            </div>
          </a>
        </div>
      </section>

      <!-- 3. 按需快捷门牌：2 秒找到自己今天想干的事 -->
      <section class="section-block">
        <div class="section-header">
          <span class="section-eyebrow">快速导航</span>
          <h2 class="section-heading">今天你想先解决什么？</h2>
          <p class="section-lead">不用从头死啃，挑你眼下最用得上的那扇门直接进。</p>
        </div>

        <div class="paths-grid">
          <a
            v-for="path in quickPaths"
            :key="path.link"
            :href="path.link"
            class="path-card"
          >
            <div class="path-top">
              <span class="path-icon">{{ path.icon }}</span>
              <span class="path-badge">{{ path.badge }}</span>
            </div>
            <h3>{{ path.title }}</h3>
            <p>{{ path.desc }}</p>
            <span class="path-cta">{{ path.cta }}</span>
          </a>
        </div>
      </section>

      <!-- 4. 我是 C 叔：真人头像 + 实在战绩 -->
      <section class="section-block">
        <div class="author-card">
          <div class="author-left">
            <div class="author-head">
              <img src="/images/cshu-avatar.jpg" alt="C叔漫画头像" class="author-avatar" />
              <div>
                <span class="author-label">红宝书作者</span>
                <h2>我是 C 叔</h2>
              </div>
            </div>
            <p class="author-bio">
              理科生出身，但不会写代码。平时跨界聊历史，在中信出版社出版过《别长安》。过去一年多，我没雇全职员工，靠 AI 一个人同时运营 6 个平台，把踩过的坑和亲测管用的土办法，全部整理进了这本免费小册子。
            </p>
            <a href="/01-start/" class="author-link">看我的完整自述与初心 →</a>
          </div>

          <div class="author-right">
            <div class="stats-grid">
              <div class="stat-box">
                <strong>45万+</strong>
                <span>全网累计读者</span>
              </div>
              <div class="stat-box">
                <strong>6 个</strong>
                <span>同步运营平台</span>
              </div>
              <div class="stat-box">
                <strong>0 人</strong>
                <span>全职雇佣员工</span>
              </div>
            </div>
            <div class="platform-strip">
              头条 17万 · B站 16万 · 抖音 7.3万 · 微博 3万 · 小红书 2.1万 · 公众号
            </div>
          </div>
        </div>
      </section>

      <!-- 5. 底部读者通行证式公众号引导 -->
      <section class="section-block bottom-cta-wrap">
        <div class="pass-card">
          <div class="pass-info">
            <span class="pass-tag">读者更新通知</span>
            <h2>新课上线第一时间提醒，还能把作业发我点评</h2>
            <p class="pass-desc">
              微信搜公众号 <strong>「AI博物志」</strong>，后台回复
              <code class="keyword-pill">红宝书</code>
              ，随时获取最新目录和配套模板。
            </p>
          </div>
          <div class="pass-qr">
            <div class="qr-frame">
              <img :src="qrSrc" alt="公众号 AI博物志 二维码" @error="onQrError" />
            </div>
            <span>微信扫码关注 · 回复「红宝书」</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.redbook-home {
  width: 100%;
  overflow-x: hidden;
  padding-bottom: 64px;
}

/* ==================== 1. 首屏杂志书卷区 ==================== */
.hero-surface {
  position: relative;
  padding: 52px 24px 56px 24px;
  border-bottom: 1px solid var(--vp-c-divider);
  background:
    radial-gradient(ellipse 70% 60% at 15% 10%, rgba(201, 59, 43, 0.08), transparent 65%),
    radial-gradient(ellipse 60% 55% at 88% 20%, rgba(217, 119, 6, 0.07), transparent 65%),
    radial-gradient(var(--vp-c-divider) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 24px 24px;
}

.dark .hero-surface {
  background:
    radial-gradient(ellipse 70% 60% at 15% 10%, rgba(239, 100, 82, 0.14), transparent 65%),
    radial-gradient(ellipse 60% 55% at 88% 20%, rgba(245, 158, 11, 0.09), transparent 65%),
    radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 24px 24px;
}

.hero-inner {
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 44px;
  align-items: center;
}

.hero-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border: 1px solid rgba(201, 59, 43, 0.22);
  margin-bottom: 20px;
}

.pill-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  box-shadow: 0 0 0 3px rgba(201, 59, 43, 0.2);
}

.hero-title {
  margin: 0 0 18px 0;
  font-size: 44px;
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.025em;
  color: var(--vp-c-text-1);
}

.title-accent {
  background: linear-gradient(120deg, #c93b2b 10%, #e05a38 55%, #d97706 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.dark .title-accent {
  background: linear-gradient(120deg, #ff7b6b 10%, #f59e0b 90%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-desc {
  margin: 0 0 28px 0;
  font-size: 17px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
  max-width: 500px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 24px;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 30px;
  border-radius: 999px;
  font-size: 16px;
  font-weight: 700;
  color: #ffffff !important;
  text-decoration: none !important;
  background: linear-gradient(135deg, #c93b2b, #b02e20);
  box-shadow: 0 10px 24px rgba(201, 59, 43, 0.28);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(201, 59, 43, 0.36);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 24px;
  border-radius: 999px;
  font-size: 16px;
  font-weight: 600;
  color: var(--vp-c-text-1) !important;
  text-decoration: none !important;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  transition: border-color 0.2s ease, transform 0.2s ease, background-color 0.2s ease;
}

.btn-secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
  transform: translateY(-2px);
}

.hero-trust {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}

/* 右侧互动对比演示框 */
.demo-frame {
  border-radius: 18px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.08);
  overflow: hidden;
  padding: 12px 12px 6px 12px;
}

.dark .demo-frame {
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.45);
}

.demo-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 6px 10px 6px;
  font-size: 12.5px;
}

.demo-badge {
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.demo-sub {
  color: var(--vp-c-text-2);
}

.demo-slider-wrap :deep(.ba-wrapper) {
  margin: 0 !important;
}

/* ==================== 通用内容容器 ==================== */
.home-container {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px;
}

.section-block {
  margin-top: 68px;
}

.section-header {
  text-align: center;
  margin-bottom: 32px;
}

.section-eyebrow {
  display: inline-block;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 4px 12px;
  border-radius: 999px;
  margin-bottom: 10px;
}

.section-heading {
  margin: 0 0 10px 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.015em;
  color: var(--vp-c-text-1);
}

.section-lead {
  margin: 0 auto;
  max-width: 560px;
  font-size: 15.5px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

/* ==================== 2. 真实成品画廊 ==================== */
.works-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.work-card {
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  text-decoration: none !important;
  color: inherit !important;
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.work-card:hover {
  transform: translateY(-4px);
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 14px 30px rgba(201, 59, 43, 0.12);
}

.work-media {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--vp-c-bg-mute);
}

.work-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.work-card:hover .work-media img {
  transform: scale(1.04);
}

.work-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  background: rgba(20, 20, 24, 0.72);
  backdrop-filter: blur(6px);
}

.work-body {
  padding: 16px 16px 18px 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.work-body h3 {
  margin: 0 0 6px 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.4;
}

.work-body p {
  margin: 0 0 14px 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  flex: 1;
}

.work-go {
  font-size: 13px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

/* ==================== 3. 四大场景门牌 ==================== */
.paths-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.path-card {
  display: flex;
  flex-direction: column;
  padding: 24px 26px;
  border-radius: 16px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  text-decoration: none !important;
  color: inherit !important;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.path-card:hover {
  transform: translateY(-3px);
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 12px 26px rgba(201, 59, 43, 0.1);
}

.path-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.path-icon {
  font-size: 28px;
  line-height: 1;
}

.path-badge {
  font-size: 12px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.path-card h3 {
  margin: 0 0 8px 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.path-card p {
  margin: 0 0 16px 0;
  font-size: 14.5px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  flex: 1;
}

.path-cta {
  font-size: 14px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

/* ==================== 4. 作者区 ==================== */
.author-card {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 32px;
  align-items: center;
  padding: 32px 34px;
  border-radius: 20px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.author-head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.author-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--vp-c-brand-1);
  flex-shrink: 0;
}

.author-label {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  margin-bottom: 2px;
}

.author-head h2 {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 24px;
  font-weight: 800;
  color: var(--vp-c-text-1);
}

.author-bio {
  margin: 0 0 16px 0;
  font-size: 15px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

.author-link {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--vp-c-brand-1) !important;
  text-decoration: none !important;
}

.author-link:hover {
  text-decoration: underline !important;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 14px;
}

.stat-box {
  text-align: center;
  padding: 18px 10px;
  border-radius: 14px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

.stat-box strong {
  display: block;
  font-size: 24px;
  font-weight: 800;
  color: var(--vp-c-brand-1);
  line-height: 1.2;
  margin-bottom: 4px;
}

.stat-box span {
  font-size: 12.5px;
  color: var(--vp-c-text-2);
}

.platform-strip {
  text-align: center;
  font-size: 12.5px;
  color: var(--vp-c-text-2);
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px dashed var(--vp-c-divider);
}

/* ==================== 5. 底部读者通行证卡片 ==================== */
.pass-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: 32px 38px;
  border-radius: 20px;
  border: 1.5px solid rgba(201, 59, 43, 0.28);
  background:
    radial-gradient(circle at 90% 20%, rgba(201, 59, 43, 0.09), transparent 55%),
    var(--vp-c-bg-soft);
}

.pass-tag {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 4px 12px;
  border-radius: 999px;
  margin-bottom: 12px;
}

.pass-info h2 {
  margin: 0 0 10px 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 23px;
  font-weight: 800;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}

.pass-desc {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.keyword-pill {
  display: inline-block;
  padding: 2px 10px;
  margin: 0 2px;
  border-radius: 6px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.pass-qr {
  text-align: center;
  flex-shrink: 0;
}

.qr-frame {
  width: 136px;
  height: 136px;
  padding: 8px;
  margin: 0 auto 8px auto;
  border-radius: 14px;
  background: #ffffff;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}

.qr-frame img {
  width: 100%;
  height: 100%;
  display: block;
  border-radius: 8px;
}

.pass-qr span {
  font-size: 12px;
  color: var(--vp-c-text-2);
}

/* ==================== 移动端与平板响应式调优 ==================== */
@media (max-width: 960px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .hero-copy {
    text-align: center;
  }

  .hero-desc {
    margin-left: auto;
    margin-right: auto;
  }

  .hero-actions,
  .hero-trust {
    justify-content: center;
  }

  .works-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .author-card {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

@media (max-width: 640px) {
  .hero-surface {
    padding: 36px 16px 40px 16px;
  }

  .hero-title {
    font-size: 30px;
  }

  .hero-desc {
    font-size: 15.5px;
  }

  .hero-actions {
    flex-direction: column;
  }

  .btn-primary,
  .btn-secondary {
    width: 100%;
  }

  .home-container {
    padding: 0 16px;
  }

  .section-block {
    margin-top: 48px;
  }

  .section-heading {
    font-size: 22px;
  }

  .works-grid,
  .paths-grid {
    grid-template-columns: 1fr;
  }

  .author-card {
    padding: 22px 18px;
  }

  .pass-card {
    flex-direction: column;
    text-align: center;
    padding: 26px 20px;
    gap: 22px;
  }

  .pass-info h2 {
    font-size: 20px;
  }
}
</style>
