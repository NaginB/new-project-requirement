import { useLocation, useNavigate } from "react-router-dom"
import NavButton from "./base/NavButton"

function SideMenu({ onToggle, userRole }) {
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = path => location.pathname === path || location.pathname.startsWith(path + "/")

  return (
    <div className="side-menu">
      <div className="side-menu-header">
        <span className="side-menu-title">Navigation</span>
      </div>
      <div className="side-menu-items">
        <NavButton
          label="Dashboard"
          active={isActive("/dashboard")}
          onClick={() => navigate("/dashboard")}
        />
        <NavButton
          label="Employees"
          active={isActive("/employees")}
          subItems={[
            {
              label: "All Employees",
              onClick: () => navigate("/employees/all")
            },
            {
              label: "By Department",
              onClick: () => navigate("/employees/department")
            },
            {
              label: "Flagged",
              onClick: () => navigate("/employees/flagged")
            }
          ]}
        />
        <NavButton
          label="Reports"
          active={isActive("/reports")}
          subItems={[
            {
              label: "Attendance",
              onClick: () => navigate("/reports/attendance")
            },
            {
              label: "Performance",
              onClick: () => navigate("/reports/performance")
            }
          ]}
        />
        {userRole === "ADMIN" && (
          <NavButton
            label="Admin"
            active={isActive("/admin")}
            subItems={[
              {
                label: "Settings",
                onClick: () => navigate("/admin/settings")
              },
              {
                label: "Users",
                onClick: () => navigate("/admin/users")
              }
            ]}
          />
        )}
        <NavButton
          label="Help"
          active={isActive("/help")}
          onClick={() => navigate("/help")}
        />
      </div>
    </div>
  )
}

export default SideMenu



