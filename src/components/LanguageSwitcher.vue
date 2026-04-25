<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useSettingsStore } from '@/stores/settings'
import { useGame } from '@/composables/useGame'

const { locale } = useI18n()
const settings = useSettingsStore()
const { refreshGameData } = useGame()

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'ja', label: 'JA' },
  { code: 'zh-TW', label: '繁' }
]

function selectLanguage(code: string) {
  settings.setLanguage(code)
  locale.value = code
  refreshGameData()
}
</script>

<template>
  <div class="flex gap-1 bg-white/10 rounded-xl p-1">
    <button
      v-for="lang in languages"
      :key="lang.code"
      class="px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
      :class="
        settings.language === lang.code
          ? 'bg-[#e94560] text-white shadow-sm'
          : 'text-[#9ca3af] hover:text-white hover:bg-white/10'
      "
      @click="selectLanguage(lang.code)"
    >
      {{ lang.label }}
    </button>
  </div>
</template>
