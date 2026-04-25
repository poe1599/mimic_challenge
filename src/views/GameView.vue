<script setup lang="ts">
import { watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useGame } from '@/composables/useGame'
import GameCard from '@/components/GameCard.vue'
import ChoiceButton from '@/components/ChoiceButton.vue'
import BaseButton from '@/components/BaseButton.vue'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
import type { Choice } from '@/types/game'

const { t } = useI18n()
const router = useRouter()
const { store, currentScene, isAtEnding, canGoBack, progress, refreshGameData } = useGame()

onMounted(() => {
  refreshGameData()
  if (!store.currentSceneId) {
    if (!store.loadGame()) {
      store.startGame()
    }
  }
})

watch(isAtEnding, (ending) => {
  if (ending) {
    router.push('/ending')
  }
})

function selectChoice(choice: Choice) {
  store.goToScene(choice.nextSceneId)
}

function goBack() {
  store.goBack()
}

function goHome() {
  router.push('/')
}
</script>

<template>
  <div class="h-full flex flex-col p-4 gap-4 safe-area-top safe-area-bottom overflow-y-auto">
    <div class="flex items-center justify-between">
      <BaseButton variant="ghost" size="sm" @click="goHome">
        ← {{ t('nav.home') }}
      </BaseButton>
      <LanguageSwitcher />
    </div>

    <div v-if="currentScene" class="flex flex-col gap-4 flex-1">
      <GameCard :scene="currentScene" :progress="progress" />

      <div class="flex flex-col gap-3">
        <p class="text-[#9ca3af] text-sm text-center">{{ t('game.choices') }}</p>
        <ChoiceButton
          v-for="(choice, index) in currentScene.choices"
          :key="choice.id"
          :choice="choice"
          :index="index"
          @select="selectChoice"
        />
      </div>

      <div v-if="canGoBack" class="flex justify-center mt-2">
        <BaseButton variant="ghost" size="sm" @click="goBack">
          ↩ {{ t('game.back') }}
        </BaseButton>
      </div>
    </div>

    <div v-else class="flex-1 flex items-center justify-center">
      <p class="text-[#9ca3af]">{{ t('game.loading') }}</p>
    </div>
  </div>
</template>
