import { useState } from "react"

function NavButton({ label, active, subItems, onClick }) {
  const [expanded, setExpanded] = useState(false)
  const hasSubItems = subItems && subItems.length > 0

  return (
    <div className="nav-button-wrapper">
      <button
        className={`nav-button ${active ? "nav-button-active" : ""}`}
        onClick={() => {
          if (hasSubItems) {
            setExpanded(!expanded)
          } else if (onClick) {
            onClick()
          }
        }}
      >
        <span className="nav-indicator" />
        <span className="nav-label">{label}</span>
        {hasSubItems && (
          <span className={`nav-arrow ${expanded ? "nav-arrow-expanded" : ""}`}>
            ▶
          </span>
        )}
      </button>
      {hasSubItems && expanded && (
        <div className="nav-submenu">
          {subItems.map((item, idx) => (
            <button
              key={idx}
              className="nav-submenu-item"
              onClick={() => {
                if (item.onClick) item.onClick()
                setExpanded(false)
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default NavButton
