import { useState } from 'react'
import type { Card, ListColumn as ListColumnType } from '../types'
import AddButton from './AddButton'
import CardItem from './CardItem'

type ListColumnProps = {
  list: ListColumnType
  listIndex: number
  totalLists: number
  onAddCard: (listId: string, title: string) => void
  onDeleteList: (listId: string) => void
  onMoveListLeft: (listId: string) => void
  onMoveListRight: (listId: string) => void
  onRenameList: (listId: string, title: string) => void
  onOpenCard: (cardId: string) => void
  onDeleteCard: (listId: string, cardId: string) => void
  onMoveCardUp: (listId: string, cardId: string) => void
  onMoveCardDown: (listId: string, cardId: string) => void
  onMoveCardLeft: (listId: string, cardId: string) => void
  onMoveCardRight: (listId: string, cardId: string) => void
}

const ListColumn = ({
  list,
  listIndex,
  totalLists,
  onAddCard,
  onDeleteList,
  onMoveListLeft,
  onMoveListRight,
  onRenameList,
  onOpenCard,
  onDeleteCard,
  onMoveCardUp,
  onMoveCardDown,
  onMoveCardLeft,
  onMoveCardRight,
}: ListColumnProps) => {
  const [isAdding, setIsAdding] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [isRenaming, setIsRenaming] = useState(false)
  const [listTitle, setListTitle] = useState(list.title)

  const handleAddCard = () => {
    const trimmed = newTitle.trim()
    if (!trimmed) return
    onAddCard(list.id, trimmed)
    setNewTitle('')
    setIsAdding(false)
  }

  const handleRename = () => {
    const trimmed = listTitle.trim()
    if (!trimmed) return
    onRenameList(list.id, trimmed)
    setIsRenaming(false)
  }

  return (
    <section className="list-column">
      <header className="list-header">
        {isRenaming ? (
          <div className="inline-form">
            <input
              value={listTitle}
              onChange={(event) => setListTitle(event.target.value)}
              autoFocus
            />
            <button onClick={handleRename} type="button">
              Save
            </button>
          </div>
        ) : (
          <h2>{list.title}</h2>
        )}
        <div className="list-actions">
          <button onClick={() => setIsRenaming((value) => !value)} type="button">
            {isRenaming ? 'Cancel' : 'Edit'}
          </button>
          <button onClick={() => onMoveListLeft(list.id)} disabled={listIndex === 0} type="button">
            Left
          </button>
          <button
            onClick={() => onMoveListRight(list.id)}
            disabled={listIndex === totalLists - 1}
            type="button"
          >
            Right
          </button>
          <button className="danger" onClick={() => onDeleteList(list.id)} type="button">
            Delete
          </button>
        </div>
      </header>

      <div className="list-cards">
        {list.cards.length === 0 && <p className="empty-state">No cards yet.</p>}
        {list.cards.map((card: Card, index: number) => (
          <CardItem
            key={card.id}
            card={card}
            onOpen={onOpenCard}
            onDelete={(cardId) => onDeleteCard(list.id, cardId)}
            onMoveUp={(cardId) => onMoveCardUp(list.id, cardId)}
            onMoveDown={(cardId) => onMoveCardDown(list.id, cardId)}
            onMoveLeft={(cardId) => onMoveCardLeft(list.id, cardId)}
            onMoveRight={(cardId) => onMoveCardRight(list.id, cardId)}
            canMoveUp={index > 0}
            canMoveDown={index < list.cards.length - 1}
            canMoveLeft={listIndex > 0}
            canMoveRight={listIndex < totalLists - 1}
          />
        ))}
      </div>

      <div className="list-footer">
        {isAdding ? (
          <div className="inline-form">
            <input
              value={newTitle}
              onChange={(event) => setNewTitle(event.target.value)}
              placeholder="Card title"
              autoFocus
            />
            <button onClick={handleAddCard} type="button">
              Add
            </button>
            <button onClick={() => setIsAdding(false)} type="button">
              Cancel
            </button>
          </div>
        ) : (
          <AddButton label="Add card" onClick={() => setIsAdding(true)} variant="ghost" />
        )}
      </div>
    </section>
  )
}

export default ListColumn
