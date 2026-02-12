export type Card = {
  id: string
  title: string
  description: string
  createdAt: string
}

export type ListColumn = {
  id: string
  title: string
  cards: Card[]
}

export type BoardData = {
  lists: ListColumn[]
  lastUpdated: string
}
