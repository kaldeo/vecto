import type { BoardData } from './types'

const STORAGE_KEY = 'trello-like-board'

export const loadBoard = (): BoardData | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as BoardData
  } catch {
    return null
  }
}

export const saveBoard = (board: BoardData) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board))
  } catch {
    // Ignore storage errors to keep UI responsive
  }
}
