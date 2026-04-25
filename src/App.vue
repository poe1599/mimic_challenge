<script setup lang="ts">
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSettingsStore } from '@/stores/settings'
import { useGame } from '@/composables/useGame'

const { locale } = useI18n()
const settings = useSettingsStore()
const { refreshGameData } = useGame()

watch(
  () => settings.language,
  (lang) => {
    locale.value = lang
    refreshGameData()
  },
  { immediate: true }
)
</script>

<template>
  <div class="app-container" :class="settings.theme">
    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
