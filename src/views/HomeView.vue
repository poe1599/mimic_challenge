<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useGame } from '@/composables/useGame'
import BaseButton from '@/components/BaseButton.vue'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'

const { t } = useI18n()
const router = useRouter()
const { store, refreshGameData } = useGame()

onMounted(() => {
  refreshGameData()
})

function startNew() {
  store.startGame()
  router.push('/game')
}

function continueGame() {
  store.loadGame()
  router.push('/game')
}
</script>

<template>
  <div class="h-full flex flex-col items-center justify-between p-6 safe-area-top safe-area-bottom">
    <div class="flex justify-end w-full max-w-sm">
      <LanguageSwitcher />
    </div>

    <div class="flex flex-col items-center text-center gap-6 w-full max-w-sm">
      <div
        class="w-24 h-24 rounded-full bg-gradient-to-br from-[#e94560] to-[#533483] flex items-center justify-center shadow-2xl"
      >
        <span class="text-4xl">🎭</span>
      </div>
      <div>
        <h1 class="text-4xl font-black text-white mb-2">{{ t('app.title') }}</h1>
        <p class="text-[#9ca3af] text-base">{{ t('app.tagline') }}</p>
      </div>
    </div>

    <div class="flex flex-col gap-3 w-full max-w-sm safe-area-bottom">
      <BaseButton
        v-if="store.hasSavedGame()"
        variant="secondary"
        size="lg"
        :full-width="true"
        @click="continueGame"
      >
        {{ t('home.continue') }}
      </BaseButton>
      <BaseButton variant="primary" size="lg" :full-width="true" @click="startNew">
        {{ t('home.start') }}
      </BaseButton>
    </div>
  </div>
</template>
