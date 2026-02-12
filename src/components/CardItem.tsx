import type { Card } from '../types'

type CardItemProps = {
  card: Card
  onOpen: (cardId: string) => void
  onDelete: (cardId: string) => void
  onMoveUp: (cardId: string) => void
  onMoveDown: (cardId: string) => void
  onMoveLeft: (cardId: string) => void
  onMoveRight: (cardId: string) => void
  canMoveUp: boolean
  canMoveDown: boolean
  canMoveLeft: boolean
  canMoveRight: boolean
}

const CardItem = ({
  card,
  onOpen,
  onDelete,
  onMoveUp,
  onMoveDown,
  onMoveLeft,
  onMoveRight,
  canMoveUp,
  canMoveDown,
  canMoveLeft,
  canMoveRight,
}: CardItemProps) => {
  return (
    <article className="card-item" aria-label={`Card ${card.title}`}>
      <button className="card-title" onClick={() => onOpen(card.id)} type="button">
        {card.title}
      </button>
      <div className="card-meta">{new Date(card.createdAt).toLocaleDateString()}</div>
      <div className="card-actions">
        <button onClick={() => onMoveUp(card.id)} disabled={!canMoveUp} type="button">
          Up
        </button>
        <button onClick={() => onMoveDown(card.id)} disabled={!canMoveDown} type="button">
          Down
        </button>
        <button onClick={() => onMoveLeft(card.id)} disabled={!canMoveLeft} type="button">
          Left
        </button>
        <button onClick={() => onMoveRight(card.id)} disabled={!canMoveRight} type="button">
          Right
        </button>
        <button className="danger" onClick={() => onDelete(card.id)} type="button">
          Delete
        </button>
      </div>
    </article>
  )
}

export default CardItem
