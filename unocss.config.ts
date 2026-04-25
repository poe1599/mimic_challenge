import { defineConfig, presetUno, presetAttributify, presetIcons } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
      warn: true
    })
  ],
  theme: {
    colors: {
      primary: '#e94560',
      secondary: '#0f3460',
      dark: '#1a1a2e',
      darker: '#16213e',
      accent: '#533483'
    }
  },
  shortcuts: {
    'btn-base': 'inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 cursor-pointer select-none',
    'btn-primary': 'btn-base bg-primary text-white hover:opacity-90 active:scale-95',
    'btn-secondary': 'btn-base bg-secondary text-white hover:opacity-90 active:scale-95',
    'btn-outline': 'btn-base border-2 border-primary text-primary hover:bg-primary hover:text-white active:scale-95',
    'card-base': 'rounded-2xl shadow-lg overflow-hidden',
    'text-gradient': 'bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'
  }
})
