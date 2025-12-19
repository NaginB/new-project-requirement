import PrimaryButton from "./base/PrimaryButton"

function EmployeeDetail({ employee, onEdit, onFlag, onDelete, isAdmin }) {
  return (
    <div className="employee-detail">
      <div className="employee-detail-header">
        <div className="employee-detail-avatar">
          <span>{employee.name.charAt(0)}</span>
        </div>
        <div className="employee-detail-main">
          <div className="employee-detail-name">{employee.name}</div>
          <div className="employee-detail-meta">
            <span>{employee.className}</span>
            <span>{employee.age} yrs</span>
            <span>{employee.attendance}% attendance</span>
            {employee.flagged && <span className="flagged-badge">Flagged</span>}
          </div>
        </div>
      </div>
      <div className="employee-detail-section">
        <div className="section-title">Subjects</div>
        <div className="employee-detail-subjects">
          {employee.subjects.map(subject => (
            <span key={subject} className="chip">
              {subject}
            </span>
          ))}
        </div>
      </div>
      <div className="employee-detail-section">
        <div className="section-title">Quick actions</div>
        <div className="employee-detail-actions">
          <PrimaryButton label="Edit" tone="primary" onClick={onEdit} />
          <PrimaryButton
            label={employee.flagged ? "Unflag" : "Flag"}
            tone="neutral"
            onClick={onFlag}
          />
          {isAdmin && (
            <PrimaryButton label="Delete" tone="danger" onClick={onDelete} />
          )}
        </div>
      </div>
    </div>
  )
}

export default EmployeeDetail


