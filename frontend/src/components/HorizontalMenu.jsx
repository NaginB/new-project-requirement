function HorizontalMenu({ options, value, onChange }) {
  return (
    <div className="horizontal-menu">
      {options.map(option => (
        <button
          key={option}
          className={`horizontal-menu-item ${
            value === option ? "horizontal-menu-item-active" : ""
          }`}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export default HorizontalMenu


