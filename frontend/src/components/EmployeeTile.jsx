import { useState } from "react"
import IconButton from "./base/IconButton"

function EmployeeTile({ employee, onView, onEdit, onFlag, onDelete, isFlagged }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function handleMenu(action) {
    if (action === "view") {
      onView()
    } else if (action === "edit") {
      onEdit()
    } else if (action === "flag") {
      onFlag()
    } else if (action === "delete") {
      onDelete()
    }
    setMenuOpen(false)
  }

  return (
    <div className="employee-tile">
      <div className="employee-tile-header">
        <div className="employee-avatar">
          <span>{employee.name.charAt(0)}</span>
        </div>
        <div className="employee-main">
          <div className="employee-name">{employee.name}</div>
          <div className="employee-meta">
            <span>{employee.className}</span>
            <span>{employee.age} yrs</span>
            {isFlagged && <span className="flagged-dot" />}
          </div>
        </div>
        <div className="employee-actions">
          <div className="tile-menu-wrapper">
            <IconButton label="More" onClick={() => setMenuOpen(v => !v)}>
              <span className="icon-dots" />
            </IconButton>
            {menuOpen && (
              <div className="tile-menu">
                <button className="tile-menu-item" onClick={() => handleMenu("view")}>
                  View
                </button>
                <button className="tile-menu-item" onClick={() => handleMenu("edit")}>
                  Edit
                </button>
                <button className="tile-menu-item" onClick={() => handleMenu("flag")}>
                  Flag
                </button>
                <button className="tile-menu-item tile-menu-item-danger" onClick={() => handleMenu("delete")}>
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="employee-tile-body">
        <div className="employee-subjects">
          {employee.subjects.slice(0, 3).map(subject => (
            <span key={subject} className="chip">
              {subject}
            </span>
          ))}
        </div>
        <div className="employee-attendance">
          <span className="attendance-label">Attendance</span>
          <span className="attendance-value">{employee.attendance}%</span>
        </div>
      </div>
      <button className="employee-tile-footer" onClick={() => handleMenu("view")}>
        View profile
      </button>
    </div>
  )
}

export default EmployeeTile


