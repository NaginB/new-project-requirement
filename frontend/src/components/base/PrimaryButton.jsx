function PrimaryButton({ label, tone = "primary", onClick, disabled = false, type = "button" }) {
  return (
    <button
      type={type}
      className={`primary-button primary-button-${tone}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  )
}

export default PrimaryButton


