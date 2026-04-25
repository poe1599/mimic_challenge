import type { GameState } from '@/types/game'

const SAVE_KEY = 'mimic_game_save'

export function usePersistence() {
  function saveGame(state: GameState): void {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state))
    } catch {
      // Storage might be full or unavailable
    }
  }

  function loadGame(): GameState | null {
    try {
      const raw = localStorage.getItem(SAVE_KEY)
      if (!raw) return null
      return JSON.parse(raw) as GameState
    } catch {
      return null
    }
  }

  function hasSave(): boolean {
    return localStorage.getItem(SAVE_KEY) !== null
  }

  function clearSave(): void {
    try {
      localStorage.removeItem(SAVE_KEY)
    } catch {
      // ignore
    }
  }

  return { saveGame, loadGame, hasSave, clearSave }
}
