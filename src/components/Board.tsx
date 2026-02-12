import type { BoardData } from '../types'
import AddButton from './AddButton'
import ListColumn from './ListColumn'

type BoardProps = {
  board: BoardData
  onDeleteList: (listId: string) => void
  onMoveListLeft: (listId: string) => void
  onMoveListRight: (listId: string) => void
  onRenameList: (listId: string, title: string) => void
  onAddCard: (listId: string, title: string) => void
  onOpenCard: (cardId: string) => void
  onDeleteCard: (listId: string, cardId: string) => void
  onMoveCardUp: (listId: string, cardId: string) => void
  onMoveCardDown: (listId: string, cardId: string) => void
  onMoveCardLeft: (listId: string, cardId: string) => void
  onMoveCardRight: (listId: string, cardId: string) => void
  onNewListDraftChange: (value: string) => void
  onConfirmAddList: () => void
  newListDraft: string
  isAddingList: boolean
  setIsAddingList: (value: boolean) => void
}

const Board = ({
  board,
  onDeleteList,
  onMoveListLeft,
  onMoveListRight,
  onRenameList,
  onAddCard,
  onOpenCard,
  onDeleteCard,
  onMoveCardUp,
  onMoveCardDown,
  onMoveCardLeft,
  onMoveCardRight,
  onNewListDraftChange,
  onConfirmAddList,
  newListDraft,
  isAddingList,
  setIsAddingList,
}: BoardProps) => {
  return (
    <section className="board">
      <div className="board-header">
        <div>
          <h1>Task board</h1>
          <p>Organize your work with lists and cards.</p>
        </div>
        <div className="board-actions">
          {isAddingList ? (
            <div className="inline-form">
              <input
                value={newListDraft}
                onChange={(event) => onNewListDraftChange(event.target.value)}
                placeholder="List title"
                autoFocus
              />
              <button onClick={onConfirmAddList} type="button">
                Add
              </button>
              <button onClick={() => setIsAddingList(false)} type="button">
                Cancel
              </button>
            </div>
          ) : (
            <AddButton label="Add list" onClick={() => setIsAddingList(true)} />
          )}
        </div>
      </div>
      <div className="list-grid">
        {board.lists.map((list, index) => (
          <ListColumn
            key={list.id}
            list={list}
            listIndex={index}
            totalLists={board.lists.length}
            onAddCard={onAddCard}
            onDeleteList={onDeleteList}
            onMoveListLeft={onMoveListLeft}
            onMoveListRight={onMoveListRight}
            onRenameList={onRenameList}
            onOpenCard={onOpenCard}
            onDeleteCard={onDeleteCard}
            onMoveCardUp={onMoveCardUp}
            onMoveCardDown={onMoveCardDown}
            onMoveCardLeft={onMoveCardLeft}
            onMoveCardRight={onMoveCardRight}
          />
        ))}
      </div>
    </section>
  )
}

export default Board
