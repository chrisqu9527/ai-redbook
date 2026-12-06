<script setup lang="ts">
import { ref } from 'vue'

// 前后对比拖动滑块组件：支持桌面鼠标拖动与移动端手指触摸滑动
const props = withDefaults(defineProps<{
  beforeSrc: string
  afterSrc: string
  beforeLabel?: string
  afterLabel?: string
  caption?: string
  initialPercent?: number
}>(), {
  beforeLabel: '常规写法',
  afterLabel: '进阶技巧',
  caption: '左右拖动中间滑块，直观对比前后效果',
  initialPercent: 50
})

const percent = ref(props.initialPercent)
const containerRef = ref<HTMLElement | null>(null)
const isDragging = ref(false)

const updateFromClientX = (clientX: number) => {
  const el = containerRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const raw = ((clientX - rect.left) / rect.width) * 100
  percent.value = Math.max(4, Math.min(96, raw))
}

const onPointerDown = (e: PointerEvent) => {
  isDragging.value = true
  ;(e.currentTarget as HTMLElement)?.setPointerCapture?.(e.pointerId)
  updateFromClientX(e.clientX)
}

const onPointerMove = (e: PointerEvent) => {
  if (!isDragging.value) return
  updateFromClientX(e.clientX)
}

const onPointerUp = () => {
  isDragging.value = false
}
</script>

<template>
  <figure class="ba-wrapper">
    <div
      ref="containerRef"
      class="ba-stage"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
    >
      <!-- 底层：优化后（右侧完整显示） -->
      <img :src="afterSrc" :alt="afterLabel" class="ba-img ba-after" draggable="false" />

      <!-- 顶层：优化前（通过 clip-path 动态裁切左侧区域） -->
      <img
        :src="beforeSrc"
        :alt="beforeLabel"
        class="ba-img ba-before"
        :style="{ clipPath: `inset(0 ${100 - percent}% 0 0)` }"
        draggable="false"
      />

      <!-- 左右角标 -->
      <span class="ba-badge ba-badge-left">{{ beforeLabel }}</span>
      <span class="ba-badge ba-badge-right">{{ afterLabel }}</span>

      <!-- 分割线与拖动圆柄 -->
      <div class="ba-divider" :style="{ left: `${percent}%` }">
        <div class="ba-handle" aria-label="拖动对比滑块">
          <span>‹ ›</span>
        </div>
      </div>
    </div>
    <figcaption v-if="caption" class="ba-caption">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.ba-wrapper {
  margin: 24px 0;
  padding: 0;
}

.ba-stage {
  position: relative;
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.12);
  cursor: ew-resize;
  user-select: none;
  touch-action: none;
  background: #141414;
}

.ba-img {
  display: block;
  width: 100%;
  height: auto;
  pointer-events: none;
}

.ba-before {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ba-badge {
  position: absolute;
  top: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  background: rgba(20, 20, 20, 0.72);
  backdrop-filter: blur(6px);
  pointer-events: none;
  letter-spacing: 0.3px;
}

.ba-badge-left {
  left: 12px;
}

.ba-badge-right {
  right: 12px;
  background: rgba(201, 59, 43, 0.88);
}

.ba-divider {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background: rgba(255, 255, 255, 0.92);
  transform: translateX(-50%);
  pointer-events: none;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.45);
}

.ba-handle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ffffff;
  color: #163d42;
  font-size: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
  border: 2px solid #c93b2b;
}

.ba-caption {
  margin-top: 10px;
  text-align: center;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>
