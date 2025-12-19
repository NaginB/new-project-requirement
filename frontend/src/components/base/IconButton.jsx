function IconButton({ children, onClick, label }) {
  return (
    <button className="icon-button" onClick={onClick} aria-label={label}>
      {children}
    </button>
  )
}

export default IconButton


