export const createId = () => {
  const rand = Math.random().toString(36).slice(2, 9)
  return `${Date.now().toString(36)}-${rand}`
}

export const clamp = (value: number, min: number, max: number) => {
  return Math.min(Math.max(value, min), max)
}
