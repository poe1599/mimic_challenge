<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useGame } from '@/composables/useGame'
import BaseButton from '@/components/BaseButton.vue'

const { t } = useI18n()
const router = useRouter()
const { store, currentScene, refreshGameData } = useGame()

onMounted(() => {
  refreshGameData()
})

const endingType = computed(() => currentScene.value?.endingType ?? 'neutral')

const endingConfig = computed(() => {
  const type = endingType.value
  return {
    emoji: type === 'good' ? '🏆' : type === 'bad' ? '💀' : '🌙',
    titleKey: `ending.${type}.title`,
    messageKey: `ending.${type}.message`,
    bgFrom: type === 'good' ? '#f59e0b' : type === 'bad' ? '#ef4444' : '#8b5cf6',
    bgTo: type === 'good' ? '#d97706' : type === 'bad' ? '#dc2626' : '#6d28d9'
  }
})

function restartGame() {
  store.restartGame()
  router.push('/game')
}

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="h-full flex flex-col items-center justify-between p-6 safe-area-top safe-area-bottom">
    <div class="flex-1 flex flex-col items-center justify-center gap-8 w-full max-w-sm text-center">
      <div
        class="w-28 h-28 rounded-full flex items-center justify-center shadow-2xl text-5xl"
        :style="{ background: `linear-gradient(135deg, ${endingConfig.bgFrom}, ${endingConfig.bgTo})` }"
      >
        {{ endingConfig.emoji }}
      </div>

      <div>
        <h1 class="text-3xl font-black text-white mb-3">{{ t(endingConfig.titleKey) }}</h1>
        <p class="text-[#e0e0e0] text-base leading-relaxed">{{ t(endingConfig.messageKey) }}</p>
      </div>

      <div v-if="currentScene" class="w-full bg-white/5 rounded-2xl p-4 border border-white/10">
        <p class="text-[#9ca3af] text-sm mb-1">{{ t('ending.finalScene') }}</p>
        <p class="text-white font-semibold">{{ currentScene.title }}</p>
      </div>
    </div>

    <div class="flex flex-col gap-3 w-full max-w-sm">
      <BaseButton variant="primary" size="lg" :full-width="true" @click="restartGame">
        🔄 {{ t('ending.restart') }}
      </BaseButton>
      <BaseButton variant="ghost" size="lg" :full-width="true" @click="goHome">
        🏠 {{ t('ending.home') }}
      </BaseButton>
    </div>
  </div>
</template>
