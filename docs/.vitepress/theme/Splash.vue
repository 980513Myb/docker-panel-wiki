<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const show = ref(typeof sessionStorage === 'undefined' || !sessionStorage.getItem('dp-splash-seen'))
const leaving = ref(false)

function enter() {
  try { sessionStorage.setItem('dp-splash-seen', '1') } catch {}
  leaving.value = true
  document.body.style.overflow = ''
  setTimeout(() => { show.value = false }, 1300)
}

let raf = 0
onMounted(() => {
  if (!show.value) return
  document.body.style.overflow = 'hidden'
  const canvas = document.querySelector('.dp-splash-canvas') as HTMLCanvasElement | null
  if (!canvas) return
  const ctx = canvas.getContext('2d')!
  const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight }
  resize(); addEventListener('resize', resize)
  const pts = Array.from({ length: Math.min(90, innerWidth / 14) }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45,
    r: Math.random() * 1.8 + .6
  }))
  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (const a of pts) {
      a.x += a.vx; a.y += a.vy
      if (a.x < 0 || a.x > canvas.width) a.vx *= -1
      if (a.y < 0 || a.y > canvas.height) a.vy *= -1
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 7)
      ctx.fillStyle = 'rgba(165,200,255,.75)'; ctx.fill()
      for (const b of pts) {
        const dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy
        if (d < 16900) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(120,160,255,${(1 - d / 16900) * .28})`; ctx.stroke()
        }
      }
    }
    raf = requestAnimationFrame(tick)
  }
  tick()
})
onUnmounted(() => cancelAnimationFrame(raf))

function onLeave() {
  document.body.style.overflow = ''
}
</script>

<template>
  <div v-if="show" class="dp-splash" :class="{ leaving }" @after-leave="onLeave">
    <div class="dp-splash-glow glow-a"></div>
    <div class="dp-splash-glow glow-b"></div>
    <div class="dp-splash-glow glow-c"></div>
    <div class="dp-splash-grid"></div>
    <canvas class="dp-splash-canvas"></canvas>
    <div class="dp-splash-ring"></div>
    <button class="dp-splash-skip" @click="enter">跳过</button>
    <div class="dp-splash-inner">
      <p class="dp-splash-line line-1">容器一多，地址记不住、面板乱成一团？</p>
      <h1 class="dp-splash-title line-2">一个面板，<span>全部搞定</span></h1>
      <div class="dp-splash-features">
        <div class="dp-splash-card card-1">
          <strong>多节点，一处管</strong>
          <small>NAS、VPS、云服务器，一个面板全管</small>
        </div>
        <div class="dp-splash-card card-2">
          <strong>容器自动上墙</strong>
          <small>自动获取端口、填好内外网地址、匹配图标，不用手动录</small>
        </div>
        <div class="dp-splash-card card-3">
          <strong>浏览器里开终端</strong>
          <small>SSH 直接连，手机上也能救急</small>
        </div>
        <div class="dp-splash-card card-4">
          <strong>一条龙</strong>
          <small>导航、Compose、监控、通知，一个面板全包</small>
        </div>
      </div>
      <div class="dp-splash-brand line-3">
        <img class="dp-splash-logo" src="/assets/brand-logo.png" alt="Docker-Panel" />
        <div class="dp-splash-name">Docker-Panel</div>
      </div>
      <button class="dp-splash-enter line-4" @click="enter">点击进入</button>
    </div>
  </div>
</template>
