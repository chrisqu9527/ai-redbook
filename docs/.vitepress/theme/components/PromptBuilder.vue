<script setup lang="ts">
import { computed, ref } from 'vue'

// 积木式 AI 生图提示词拼装器：面向非技术普通人，点选模块实时生成并支持微信端一键复制
const ratio = ref('竖版 9:16')
const subject = ref('一位亚洲年轻女生，黑色直发配碎刘海，穿简约吊带背心和牛仔裤')
const scene = ref('热闹的夜晚街头夜市，背景霓虹灯自然虚化')
const action = ref('正在摊位前好奇地侧头张望，完全不是僵硬摆拍')
const expression = ref('自然松弛，不刻意看镜头')
const camera = ref('手机暗光偷拍/抓拍视角，自然生活照构图')
const lighting = ref('柔和自然环境光，暗部带轻微真实噪点')
const selectedFlaws = ref<string[]>([
  '保留真实皮肤毛孔和细碎碎发',
  '严禁过度磨皮',
  '画面边缘带轻微动感模糊',
  '低光手机拍摄的轻微颗粒质感'
])

const ratioOptions = ['竖版 9:16', '竖版 3:4', '横版 16:9', '方图 1:1']

const flawOptions = [
  '保留真实皮肤毛孔和细碎碎发',
  '严禁过度磨皮',
  '脸颊带极淡自然红晕（不重腮红）',
  '画面边缘带轻微动感模糊',
  '低光手机拍摄的轻微颗粒质感',
  '锁骨和额头带细微汗珠反光',
  '正面近距离手机直闪，前景高亮背景压暗'
]

const expressionPresets = [
  { label: '自然松弛（默认）', val: '自然松弛，不刻意看镜头' },
  { label: '奶凶（被偷拍撒娇）', val: '刚被男朋友拿手机偷拍烦了，一边嫌弃轻皱眉头微鼓嘴，一边又藏不住撒娇对抗感斜眼看镜头，一副“再拍不理你了”的奶凶表情' },
  { label: '俏皮挑逗（小野猫）', val: '情侣间的私密玩笑互动，像一只俏皮小野猫凑近镜头，半咬嘴唇坏笑' },
  { label: '松弛疲惫（刚下班）', val: '加完班刚推开家门、把包随手一扔陷进沙发里长舒一口气的松弛神态' },
  { label: '冷淡御姐（回头压迫）', val: '微微回头冷淡俯视镜头，眼神带一点疏离与压迫感' }
]

const cameraPresets = [
  { label: '手机暗光抓拍', val: '手机暗光偷拍/抓拍视角，自然生活照构图' },
  { label: '50mm 人像浅景深', val: '50mm 镜头近景人像，浅景深自然虚化背景' },
  { label: '贴地 10cm 超广角仰拍', val: '相机贴地约 10 厘米极低机位，18mm 超广角强仰拍，前景靴子与衣摆夸张放大，形成强烈近大远小透视' },
  { label: '85mm 胶片特写', val: '85mm f/1.4 人像特写，奶油焦外虚化，35mm 复古胶片质感' },
  { label: '鱼眼梦泡视角', val: '超广角鱼眼镜头俯拍，球面透视效果带来独特氛围感' }
]

const lightingPresets = [
  { label: '夜市暗光霓虹', val: '柔和自然环境光，暗部带轻微真实噪点' },
  { label: '柔和室内窗光', val: '自然柔和的室内侧窗光，温暖通透，阴影边界柔和' },
  { label: '雨夜强逆光电影感', val: '身后一盏强逆光街灯在雨雾中形成光晕，潮湿地面倒映灯光，冷灰蓝电影调色' },
  { label: '阴天户外巨型柔光箱', val: '阴天自然散射光，皮肤高光不爆，背景略暗以突出人物主体' },
  { label: '黑白高反差明暗', val: '单侧强主光打造高反差明暗对照（伦勃朗光），黑白复古胶片摄影' }
]

const applyPreset = (id: string) => {
  if (id === 'nightmarket') {
    ratio.value = '竖版 9:16'
    subject.value = '一位亚洲年轻女生，黑色直发配碎刘海，穿简约吊带背心和牛仔裤'
    scene.value = '热闹的夜晚街头夜市，背景霓虹灯自然虚化'
    action.value = '正在摊位前好奇地侧头张望，完全不是僵硬摆拍'
    expression.value = expressionPresets[0].val
    camera.value = cameraPresets[0].val
    lighting.value = lightingPresets[0].val
    selectedFlaws.value = ['保留真实皮肤毛孔和细碎碎发', '严禁过度磨皮', '画面边缘带轻微动感模糊', '低光手机拍摄的轻微颗粒质感']
  } else if (id === 'naixiong') {
    ratio.value = '竖版 9:16'
    subject.value = '一位亚洲年轻女生，居家休闲针织衫，几缕碎发自然落在脸侧'
    scene.value = '温馨的居家客厅浅色沙发'
    action.value = '侧靠在沙发上回头看向镜头'
    expression.value = expressionPresets[1].val
    camera.value = cameraPresets[1].val
    lighting.value = lightingPresets[1].val
    selectedFlaws.value = ['保留真实皮肤毛孔和细碎碎发', '严禁过度磨皮', '脸颊带极淡自然红晕（不重腮红）']
  } else if (id === 'rainbridge') {
    ratio.value = '竖版 9:16'
    subject.value = '一位穿黑色长款风衣与长靴的冷艳女生，黑长直发随风飘起'
    scene.value = '雨夜空旷的城市天桥，远处零星城市灯点散景'
    action.value = '侧身向前迈步，衣摆被夜风向后吹起'
    expression.value = expressionPresets[4].val
    camera.value = cameraPresets[2].val
    lighting.value = lightingPresets[2].val
    selectedFlaws.value = ['保留真实皮肤毛孔和细碎碎发', '严禁过度磨皮']
  }
}

const toggleFlaw = (item: string) => {
  const idx = selectedFlaws.value.indexOf(item)
  if (idx >= 0) selectedFlaws.value.splice(idx, 1)
  else selectedFlaws.value.push(item)
}

const generatedPrompt = computed(() => {
  const parts = [
    `${ratio.value} 真人实拍风格，${camera.value}。`,
    `${subject.value}，身处${scene.value}，${action.value}。`,
    `神态与表情：${expression.value}。`,
    `光线与氛围：${lighting.value}。`
  ]
  if (selectedFlaws.value.length > 0) {
    parts.push(`真实感细节：${selectedFlaws.value.join('，')}，完全未修图的自然质感。`)
  }
  return parts.join('\n')
})

const copied = ref(false)
const copyPrompt = async () => {
  const text = generatedPrompt.value
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
    } else {
      throw new Error('fallback')
    }
  } catch {
    // 兼容微信内置浏览器兜底复制方案
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.focus()
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  }
  copied.value = true
  setTimeout(() => { copied.value = false }, 2200)
}
</script>

<template>
  <div class="pb-card">
    <div class="pb-header">
      <div>
        <div class="pb-title">积木式 AI 生图提示词拼装器</div>
        <div class="pb-sub">不用背英文、不用改括号，点选积木立刻拼出“零 AI 味”实拍提示词</div>
      </div>
      <div class="pb-presets">
        <span class="pb-preset-label">一键套用案例：</span>
        <button type="button" class="pb-preset-btn" @click="applyPreset('nightmarket')">夜市抓拍</button>
        <button type="button" class="pb-preset-btn" @click="applyPreset('naixiong')">奶凶微表情</button>
        <button type="button" class="pb-preset-btn" @click="applyPreset('rainbridge')">雨夜贴地大片</button>
      </div>
    </div>

    <div class="pb-grid">
      <div class="pb-field">
        <label>1. 画幅比例</label>
        <div class="pb-pills">
          <button
            v-for="r in ratioOptions"
            :key="r"
            type="button"
            class="pb-pill"
            :class="{ active: ratio === r }"
            @click="ratio = r"
          >{{ r }}</button>
        </div>
      </div>

      <div class="pb-field">
        <label>2. 主角与穿搭（可直接改字）</label>
        <input v-model="subject" type="text" class="pb-input" />
      </div>

      <div class="pb-field">
        <label>3. 所处环境/场景</label>
        <input v-model="scene" type="text" class="pb-input" />
      </div>

      <div class="pb-field">
        <label>4. 正在干什么（告别僵硬摆拍）</label>
        <input v-model="action" type="text" class="pb-input" />
      </div>

      <div class="pb-field">
        <label>5. 微表情“情景说戏”</label>
        <select v-model="expression" class="pb-select">
          <option v-for="e in expressionPresets" :key="e.label" :value="e.val">{{ e.label }}</option>
        </select>
      </div>

      <div class="pb-field">
        <label>6. 相机机位与焦段</label>
        <select v-model="camera" class="pb-select">
          <option v-for="c in cameraPresets" :key="c.label" :value="c.val">{{ c.label }}</option>
        </select>
      </div>

      <div class="pb-field pb-full">
        <label>7. 光线与整体氛围</label>
        <select v-model="lighting" class="pb-select">
          <option v-for="l in lightingPresets" :key="l.label" :value="l.val">{{ l.label }}</option>
        </select>
      </div>

      <div class="pb-field pb-full">
        <label>8. 去“塑料感”物理小瑕疵开关（建议勾选 2–4 项）</label>
        <div class="pb-pills">
          <button
            v-for="f in flawOptions"
            :key="f"
            type="button"
            class="pb-pill"
            :class="{ active: selectedFlaws.includes(f) }"
            @click="toggleFlaw(f)"
          >{{ selectedFlaws.includes(f) ? '✓ ' : '+ ' }}{{ f }}</button>
        </div>
      </div>
    </div>

    <div class="pb-output-box">
      <div class="pb-output-head">
        <span>实时生成的完整提示词（直接贴进即梦 / 豆包 / GPT / MJ 即可）</span>
        <button type="button" class="pb-copy-btn" :class="{ copied }" @click="copyPrompt">
          {{ copied ? '✓ 已复制！去生图工具粘贴吧' : '一键复制提示词' }}
        </button>
      </div>
      <pre class="pb-output-text">{{ generatedPrompt }}</pre>
    </div>
  </div>
</template>

<style scoped>
.pb-card {
  margin: 24px 0;
  padding: 22px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.pb-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 18px;
  padding-bottom: 14px;
  border-bottom: 1px dashed var(--vp-c-divider);
}

.pb-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.pb-sub {
  font-size: 13px;
  color: var(--vp-c-text-2);
  margin-top: 4px;
}

.pb-presets {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.pb-preset-label {
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.pb-preset-btn {
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 6px;
  border: 1px solid #c93b2b;
  color: #c93b2b;
  background: transparent;
  cursor: pointer;
  transition: all 0.15s;
}

.pb-preset-btn:hover {
  background: #c93b2b;
  color: #fff;
}

.pb-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

@media (max-width: 680px) {
  .pb-grid {
    grid-template-columns: 1fr;
  }
}

.pb-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.pb-full {
  grid-column: 1 / -1;
}

.pb-field label {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.pb-input,
.pb-select {
  width: 100%;
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
  box-sizing: border-box;
}

.pb-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pb-pill {
  padding: 6px 11px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.15s;
}

.pb-pill.active {
  border-color: #c93b2b;
  background: rgba(201, 59, 43, 0.12);
  color: #c93b2b;
  font-weight: 600;
}

.pb-output-box {
  margin-top: 18px;
  border-radius: 10px;
  border: 1px solid rgba(201, 59, 43, 0.35);
  background: var(--vp-c-bg);
  overflow: hidden;
}

.pb-output-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: rgba(201, 59, 43, 0.08);
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.pb-copy-btn {
  padding: 7px 14px;
  border-radius: 8px;
  border: none;
  background: #c93b2b;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
}

.pb-copy-btn:hover {
  opacity: 0.9;
}

.pb-copy-btn.copied {
  background: #1a7f5a;
}

.pb-output-text {
  margin: 0;
  padding: 14px;
  font-size: 14px;
  line-height: 1.7;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--vp-c-text-1);
  font-family: inherit;
}
</style>
