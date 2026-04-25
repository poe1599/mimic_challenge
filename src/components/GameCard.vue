<script setup lang="ts">
import type { Scene } from '@/types/game'

interface Props {
  scene: Scene
  progress?: number
}

defineProps<Props>()
</script>

<template>
  <div class="bg-[#16213e] rounded-2xl shadow-2xl overflow-hidden border border-white/10">
    <div v-if="progress !== undefined" class="px-6 pt-4">
      <div class="text-xs text-[#9ca3af] mb-1">{{ $t('game.progress', { count: progress }) }}</div>
      <div class="h-1 bg-white/10 rounded-full">
        <div
          class="h-full bg-gradient-to-r from-[#e94560] to-[#533483] rounded-full transition-all duration-500"
          :style="{ width: `${Math.min(progress * 10, 100)}%` }"
        />
      </div>
    </div>
    <div class="p-6">
      <h2 class="text-xl font-bold text-white mb-4 leading-tight">{{ scene.title }}</h2>
      <p class="text-[#e0e0e0] text-base leading-relaxed">{{ scene.content }}</p>
    </div>
  </div>
</template>
