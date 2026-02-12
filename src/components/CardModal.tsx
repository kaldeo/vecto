import { useState, type FormEvent } from 'react'
import type { Card } from '../types'

type CardModalProps = {
  card: Card
  onClose: () => void
  onSave: (cardId: string, title: string, description: string) => void
}

const CardModal = ({ card, onClose, onSave }: CardModalProps) => {
  const [title, setTitle] = useState(card.title)
  const [description, setDescription] = useState(card.description)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSave(card.id, title.trim() || 'Untitled', description.trim())
    onClose()
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <header className="modal-header">
          <h3>Edit card</h3>
          <button onClick={onClose} type="button">
            Close
          </button>
        </header>
        <form className="modal-body" onSubmit={handleSubmit}>
          <label className="field">
            Title
            <input value={title} onChange={(event) => setTitle(event.target.value)} />
          </label>
          <label className="field">
            Description
            <textarea
              rows={5}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </label>
          <div className="modal-actions">
            <button type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CardModal
