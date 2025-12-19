import { useState } from "react"
import { useParams } from "react-router-dom"

function Admin() {
  const { section } = useParams() // "settings" or "users"

  return (
    <div>
      <div className="admin-header">
        <h2 className="page-title">
          {section === "settings" ? "Admin Settings" : "User Management"}
        </h2>
      </div>

      {section === "settings" && (
        <div className="admin-section">
          <div className="settings-card">
            <h3 className="settings-title">Application Settings</h3>
            <div className="settings-item">
              <label className="settings-label">System Name</label>
              <input
                type="text"
                className="text-input"
                defaultValue="Employee Management System"
                readOnly
              />
            </div>
            <div className="settings-item">
              <label className="settings-label">Version</label>
              <input type="text" className="text-input" defaultValue="1.0.0" readOnly />
            </div>
            <div className="settings-item">
              <label className="settings-label">Database</label>
              <input type="text" className="text-input" defaultValue="MongoDB" readOnly />
            </div>
          </div>
        </div>
      )}

      {section === "users" && (
        <div className="admin-section">
          <div className="users-card">
            <h3 className="settings-title">User Management</h3>
            <p className="settings-description">
              User management features will be available in a future update.
            </p>
            <div className="users-list">
              <div className="user-item">
                <div className="user-info">
                  <div className="user-name">Admin User</div>
                  <div className="user-email">admin@test.com</div>
                </div>
                <div className="user-role-badge admin">ADMIN</div>
              </div>
              <div className="user-item">
                <div className="user-info">
                  <div className="user-name">Employee User</div>
                  <div className="user-email">employee@test.com</div>
                </div>
                <div className="user-role-badge employee">EMPLOYEE</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Admin

