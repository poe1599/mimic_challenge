import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import router from './router'
import { useSettingsStore } from './stores/settings'

import 'virtual:uno.css'
import '@unocss/reset/tailwind.css'
import './styles/main.css'

import en from './locales/en.json'
import ja from './locales/ja.json'
import zhTW from './locales/zh-TW.json'

const pinia = createPinia()

const settingsStore = useSettingsStore(pinia)

const i18n = createI18n({
  legacy: false,
  locale: settingsStore.language,
  fallbackLocale: 'en',
  messages: {
    en,
    ja,
    'zh-TW': zhTW
  }
})

const app = createApp(App)
app.use(pinia)
app.use(router)
app.use(i18n)
app.mount('#app')
