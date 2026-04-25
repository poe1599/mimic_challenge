import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSettingsStore = defineStore('settings', () => {
  const SETTINGS_KEY = 'mimic_settings'

  const language = ref<string>('en')
  const soundEnabled = ref<boolean>(true)
  const theme = ref<'dark' | 'light'>('dark')

  function loadSettings() {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        language.value = parsed.language ?? 'en'
        soundEnabled.value = parsed.soundEnabled ?? true
        theme.value = parsed.theme ?? 'dark'
      }
    } catch {
      // ignore errors
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({
          language: language.value,
          soundEnabled: soundEnabled.value,
          theme: theme.value
        })
      )
    } catch {
      // ignore errors
    }
  }

  function setLanguage(lang: string) {
    language.value = lang
    saveSettings()
  }

  function toggleSound() {
    soundEnabled.value = !soundEnabled.value
    saveSettings()
  }

  function setTheme(t: 'dark' | 'light') {
    theme.value = t
    saveSettings()
  }

  loadSettings()

  return {
    language,
    soundEnabled,
    theme,
    setLanguage,
    toggleSound,
    setTheme,
    loadSettings,
    saveSettings
  }
})
