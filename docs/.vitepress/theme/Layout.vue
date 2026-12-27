<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { nextTick, onMounted, watch } from 'vue'
import HomePage from './HomePage.vue'
import Splash from './Splash.vue'

const { frontmatter, page } = useData()

function decorateScreenshotSlots() {
  document.querySelectorAll('blockquote').forEach((element) => {
    const text = element.textContent?.trim() ?? ''
    if (!text.startsWith('截图：') || element.classList.contains('screenshot-slot')) return

    element.className = 'screenshot-slot'
    element.innerHTML = `
      <span class="screenshot-slot__index">SCREENSHOT SLOT</span>
      <strong>${text.replace(/^截图：/, '')}</strong>
      <small>产品截图位置已预留，后续替换时请隐藏域名、密钥、Token 与个人信息。</small>
    `
  })
}

function setupLightbox() {
  document.addEventListener('click', (event) => {
    const img = (event.target as HTMLElement).closest('.vp-doc img') as HTMLImageElement | null
    if (!img) return
    const overlay = document.createElement('div')
    overlay.className = 'dp-lightbox'
    const big = document.createElement('img')
    big.src = img.currentSrc || img.src
    big.alt = img.alt
    overlay.appendChild(big)
    overlay.addEventListener('click', () => overlay.remove())
    document.body.appendChild(overlay)
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') document.querySelector('.dp-lightbox')?.remove()
  })
}

onMounted(() => { decorateScreenshotSlots(); setupLightbox() })
watch(() => page.value.relativePath, () => nextTick(decorateScreenshotSlots))
</script>

<template>
  <template v-if="frontmatter.layout === 'custom-home'"><Splash /><HomePage /></template>
  <DefaultTheme.Layout v-else />
</template>
