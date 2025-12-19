import EmployeeTile from "./EmployeeTile"

function EmployeeGrid({ loading, employees, onView, onEdit, onFlag, onDelete }) {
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

  return (
    <div className="employee-grid">
      {employees.map((employee, index) => (
        <EmployeeTile
          key={employee.id || `employee-${index}`}
          employee={employee}
          onView={() => onView(employee)}
          onEdit={() => onEdit(employee)}
          onFlag={() => onFlag(employee)}
          onDelete={() => onDelete(employee)}
          isFlagged={!!employee.flagged}
        />
      ))}
    </div>
  )
}

export default EmployeeGrid


