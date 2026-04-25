import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { GameState, Scene, GameData } from '@/types/game'
import { usePersistence } from '@/composables/usePersistence'

export const useGameStore = defineStore('game', () => {
  const persistence = usePersistence()

  const gameData = ref<GameData | null>(null)
  const currentSceneId = ref<string>('')
  const history = ref<string[]>([])
  const isLoading = ref(false)

  const currentScene = computed<Scene | null>(() => {
    if (!gameData.value || !currentSceneId.value) return null
    return gameData.value.scenes[currentSceneId.value] ?? null
  })

  const isAtEnding = computed(() => currentScene.value?.isEnding ?? false)
  const canGoBack = computed(() => history.value.length > 0)
  const progress = computed(() => history.value.length)

  function setGameData(data: GameData) {
    gameData.value = data
  }

  function startGame() {
    if (!gameData.value) return
    history.value = []
    currentSceneId.value = gameData.value.startSceneId
    saveGame()
  }

  function goToScene(sceneId: string) {
    if (!gameData.value?.scenes[sceneId]) return
    history.value.push(currentSceneId.value)
    currentSceneId.value = sceneId
    saveGame()
  }

  function goBack() {
    const prev = history.value.pop()
    if (prev) {
      currentSceneId.value = prev
      saveGame()
    }
  }

  function restartGame() {
    history.value = []
    currentSceneId.value = gameData.value?.startSceneId ?? ''
    persistence.clearSave()
  }

  function saveGame() {
    const state: GameState = {
      currentSceneId: currentSceneId.value,
      history: [...history.value]
    }
    persistence.saveGame(state)
  }

  function loadGame() {
    const saved = persistence.loadGame()
    if (saved && gameData.value?.scenes[saved.currentSceneId]) {
      currentSceneId.value = saved.currentSceneId
      history.value = saved.history
      return true
    }
    return false
  }

  function hasSavedGame() {
    return persistence.hasSave()
  }

  return {
    gameData,
    currentSceneId,
    history,
    isLoading,
    currentScene,
    isAtEnding,
    canGoBack,
    progress,
    setGameData,
    startGame,
    goToScene,
    goBack,
    restartGame,
    saveGame,
    loadGame,
    hasSavedGame
  }
})
