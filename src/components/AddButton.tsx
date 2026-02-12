type AddButtonProps = {
  label: string
  onClick: () => void
  variant?: 'primary' | 'ghost'
}

const AddButton = ({ label, onClick, variant = 'primary' }: AddButtonProps) => {
  return (
    <button className={`add-button ${variant}`} onClick={onClick} type="button">
      {label}
    </button>
  )
}

export default AddButton
