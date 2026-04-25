export interface Choice {
  id: string
  text: string
  nextSceneId: string
}

export interface Scene {
  id: string
  title: string
  content: string
  choices: Choice[]
  isEnding?: boolean
  endingType?: 'good' | 'bad' | 'neutral'
}

export interface GameState {
  currentSceneId: string
  history: string[]
}

export interface GameData {
  startSceneId: string
  scenes: Record<string, Scene>
}
