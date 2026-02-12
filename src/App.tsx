import { useMemo, useState } from 'react'
import './App.css'
import Board from './components/Board'
import CardModal from './components/CardModal'
import { loadBoard, saveBoard } from './storage'
import type { BoardData, Card } from './types'
import { createId, clamp } from './utils'

const createDefaultBoard = (): BoardData => {
  const now = new Date().toISOString()
  return {
    lastUpdated: now,
    lists: [
      { id: createId(), title: 'Backlog', cards: [] },
      { id: createId(), title: 'In progress', cards: [] },
      { id: createId(), title: 'Done', cards: [] },
    ],
  }
}

const App = () => {
  const [board, setBoard] = useState<BoardData>(() => loadBoard() ?? createDefaultBoard())
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null)
  const [newListDraft, setNewListDraft] = useState('')
  const [isAddingList, setIsAddingList] = useState(false)

  const selectedCard = useMemo(() => {
    if (!selectedCardId) return null
    for (const list of board.lists) {
      const found = list.cards.find((card) => card.id === selectedCardId)
      if (found) return found
    }
    return null
  }, [board.lists, selectedCardId])

  const updateBoard = (updater: (current: BoardData) => BoardData) => {
    setBoard((current) => {
      const next = updater(current)
      const updated = { ...next, lastUpdated: new Date().toISOString() }
      saveBoard(updated)
      return updated
    })
  }

  const addList = (title: string) => {
    updateBoard((current) => ({
      ...current,
      lists: [...current.lists, { id: createId(), title, cards: [] }],
    }))
  }

  const confirmAddList = () => {
    const trimmed = newListDraft.trim()
    if (!trimmed) return
    addList(trimmed)
    setNewListDraft('')
    setIsAddingList(false)
  }

  const deleteList = (listId: string) => {
    updateBoard((current) => ({
      ...current,
      lists: current.lists.filter((list) => list.id !== listId),
    }))
  }

  const renameList = (listId: string, title: string) => {
    updateBoard((current) => ({
      ...current,
      lists: current.lists.map((list) =>
        list.id === listId ? { ...list, title } : list,
      ),
    }))
  }

  const moveList = (listId: string, direction: -1 | 1) => {
    updateBoard((current) => {
      const index = current.lists.findIndex((list) => list.id === listId)
      if (index < 0) return current
      const nextIndex = clamp(index + direction, 0, current.lists.length - 1)
      if (index === nextIndex) return current
      const lists = [...current.lists]
      const [moved] = lists.splice(index, 1)
      lists.splice(nextIndex, 0, moved)
      return { ...current, lists }
    })
  }

  const addCard = (listId: string, title: string) => {
    updateBoard((current) => ({
      ...current,
      lists: current.lists.map((list) =>
        list.id === listId
          ? {
              ...list,
              cards: [
                ...list.cards,
                { id: createId(), title, description: '', createdAt: new Date().toISOString() },
              ],
            }
          : list,
      ),
    }))
  }

  const updateCard = (cardId: string, title: string, description: string) => {
    updateBoard((current) => ({
      ...current,
      lists: current.lists.map((list) => ({
        ...list,
        cards: list.cards.map((card) =>
          card.id === cardId ? { ...card, title, description } : card,
        ),
      })),
    }))
  }

  const deleteCard = (listId: string, cardId: string) => {
    updateBoard((current) => ({
      ...current,
      lists: current.lists.map((list) =>
        list.id === listId ? { ...list, cards: list.cards.filter((card) => card.id !== cardId) } : list,
      ),
    }))
  }

  const moveCardWithin = (listId: string, cardId: string, direction: -1 | 1) => {
    updateBoard((current) => {
      const lists = current.lists.map((list) => {
        if (list.id !== listId) return list
        const index = list.cards.findIndex((card) => card.id === cardId)
        if (index < 0) return list
        const nextIndex = clamp(index + direction, 0, list.cards.length - 1)
        if (index === nextIndex) return list
        const cards = [...list.cards]
        const [moved] = cards.splice(index, 1)
        cards.splice(nextIndex, 0, moved)
        return { ...list, cards }
      })
      return { ...current, lists }
    })
  }

  const moveCardAcross = (listId: string, cardId: string, direction: -1 | 1) => {
    updateBoard((current) => {
      const listIndex = current.lists.findIndex((list) => list.id === listId)
      const targetIndex = clamp(listIndex + direction, 0, current.lists.length - 1)
      if (listIndex < 0 || listIndex === targetIndex) return current

      let movingCard: Card | null = null
      const lists = current.lists.map((list, index) => {
        if (index === listIndex) {
          const cards = list.cards.filter((card) => {
            if (card.id === cardId) {
              movingCard = card
              return false
            }
            return true
          })
          return { ...list, cards }
        }
        return list
      })

      if (!movingCard) return current

      const targetList = lists[targetIndex]
      const updatedTarget = {
        ...targetList,
        cards: [...targetList.cards, movingCard],
      }
      lists[targetIndex] = updatedTarget
      return { ...current, lists }
    })
  }

  return (
    <div className="app">
      <Board
        board={board}
        onDeleteList={deleteList}
        onMoveListLeft={(listId) => moveList(listId, -1)}
        onMoveListRight={(listId) => moveList(listId, 1)}
        onRenameList={renameList}
        onAddCard={addCard}
        onOpenCard={setSelectedCardId}
        onDeleteCard={deleteCard}
        onMoveCardUp={(listId, cardId) => moveCardWithin(listId, cardId, -1)}
        onMoveCardDown={(listId, cardId) => moveCardWithin(listId, cardId, 1)}
        onMoveCardLeft={(listId, cardId) => moveCardAcross(listId, cardId, -1)}
        onMoveCardRight={(listId, cardId) => moveCardAcross(listId, cardId, 1)}
        onNewListDraftChange={setNewListDraft}
        onConfirmAddList={confirmAddList}
        newListDraft={newListDraft}
        isAddingList={isAddingList}
        setIsAddingList={setIsAddingList}
      />
      {selectedCard && (
        <CardModal card={selectedCard} onClose={() => setSelectedCardId(null)} onSave={updateCard} />
      )}
    </div>
  )
}

export default App
