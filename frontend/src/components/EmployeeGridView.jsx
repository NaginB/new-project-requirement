import { Eye, Edit, Flag, Trash2 } from "lucide-react"

function EmployeeGridView({
  loading,
  employees,
  onView,
  onEdit,
  onFlag,
  onDelete
}) {
  if (loading) {
    return (
      <div className="grid-placeholder">
        <div className="grid-placeholder-line" />
        <div className="grid-placeholder-line" />
        <div className="grid-placeholder-line" />
      </div>
    )
  }

  if (!employees.length) {
    return <div className="grid-empty">No employees found</div>
  }

  const columns = [
    "Name",
    "Age",
    "Class",
    "Subject 1",
    "Subject 2",
    "Subject 3",
    "Attendance",
    "Status",
    "Actions"
  ]

  return (
    <div className="employee-table-container">
      <table className="employee-table">
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {employees.map(employee => (
            <tr key={employee.id} className="employee-table-row">
              <td>
                <div className="table-cell-name">
                  <div className="table-avatar-small">
                    {employee.name.charAt(0)}
                  </div>
                  <span>{employee.name}</span>
                </div>
              </td>
              <td>{employee.age}</td>
              <td>
                <span className="table-badge">{employee.className}</span>
              </td>
              <td>{employee.subjects[0] || "-"}</td>
              <td>{employee.subjects[1] || "-"}</td>
              <td>{employee.subjects[2] || "-"}</td>
              <td>
                <div className="table-attendance">
                  <span className="attendance-value">{employee.attendance}%</span>
                  <div className="attendance-bar">
                    <div
                      className="attendance-fill"
                      style={{ width: `${employee.attendance}%` }}
                    />
                  </div>
                </div>
              </td>
              <td>
                {employee.flagged ? (
                  <span className="table-flag">Flagged</span>
                ) : (
                  <span className="table-active">Active</span>
                )}
              </td>
              <td>
                <div className="table-actions">
                  <button
                    className="table-action-btn"
                    onClick={() => onView(employee)}
                    title="View"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    className="table-action-btn"
                    onClick={() => onEdit(employee)}
                    title="Edit"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    className="table-action-btn"
                    onClick={() => onFlag(employee)}
                    title="Flag"
                  >
                    <Flag size={16} />
                  </button>
                  <button
                    className="table-action-btn table-action-danger"
                    onClick={() => onDelete(employee)}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default EmployeeGridView

