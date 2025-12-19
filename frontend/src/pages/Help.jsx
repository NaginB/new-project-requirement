function Help() {
  return (
    <div>
      <div className="help-header">
        <h2 className="page-title">Help & Support</h2>
      </div>

      <div className="help-content">
        <div className="help-section">
          <h3 className="help-title">Getting Started</h3>
          <p className="help-text">
            Welcome to the Employee Management System. This application helps you manage
            employee information, track attendance, and generate reports.
          </p>
        </div>

        <div className="help-section">
          <h3 className="help-title">Features</h3>
          <ul className="help-list">
            <li>View employees in grid or tile view</li>
            <li>Search and filter employees by department</li>
            <li>Sort employees by various criteria</li>
            <li>Flag employees for review</li>
            <li>Generate attendance and performance reports</li>
          </ul>
        </div>

        <div className="help-section">
          <h3 className="help-title">User Roles</h3>
          <div className="help-roles">
            <div className="help-role">
              <strong>Admin:</strong> Full access to create, edit, and delete employees
            </div>
            <div className="help-role">
              <strong>Employee:</strong> View and edit employee information (limited)
            </div>
          </div>
        </div>

        <div className="help-section">
          <h3 className="help-title">Navigation</h3>
          <p className="help-text">
            Use the sidebar menu to navigate between different sections. The hamburger
            menu icon in the top-left allows you to collapse or expand the sidebar.
          </p>
        </div>

        <div className="help-section">
          <h3 className="help-title">Need More Help?</h3>
          <p className="help-text">
            For additional support, please contact your system administrator or refer
            to the documentation.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Help

