import { computed } from 'vue'
import { useGameStore } from '@/stores/game'
import { useI18n } from 'vue-i18n'
import type { GameData } from '@/types/game'

export function useGame() {
  const store = useGameStore()
  const { tm } = useI18n()

  function buildGameData(): GameData {
    const scenes = tm('scenes') as Record<string, any>
    const startSceneId = 'start'

    const processedScenes: GameData['scenes'] = {}

    for (const [id, scene] of Object.entries(scenes)) {
      processedScenes[id] = {
        id,
        title: scene.title as string,
        content: scene.content as string,
        choices: (scene.choices as any[] ?? []).map((c: any) => ({
          id: c.id as string,
          text: c.text as string,
          nextSceneId: c.nextSceneId as string
        })),
        isEnding: scene.isEnding as boolean | undefined,
        endingType: scene.endingType as 'good' | 'bad' | 'neutral' | undefined
      }
    }

    return { startSceneId, scenes: processedScenes }
  }

  function refreshGameData() {
    const data = buildGameData()
    store.setGameData(data)
  }

  return {
    store,
    refreshGameData,
    currentScene: computed(() => store.currentScene),
    isAtEnding: computed(() => store.isAtEnding),
    canGoBack: computed(() => store.canGoBack),
    progress: computed(() => store.progress)
  }
}
