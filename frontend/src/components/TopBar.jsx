import IconButton from "./base/IconButton"
import TextInput from "./base/TextInput"

function TopBar({ onToggleMenu, search, onSearchChange, user, onLogout }) {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <IconButton label="Menu" onClick={onToggleMenu}>
          <span className="icon-lines" />
        </IconButton>
        <span className="topbar-title">Employee Overview</span>
      </div>
      <div className="topbar-right">
        {search !== undefined && onSearchChange && (
          <TextInput
            placeholder="Search by name or team"
            value={search}
            onChange={e => onSearchChange(e.target.value)}
          />
        )}
        {user && (
          <div className="topbar-user">
            <span className="user-badge">{user.role}</span>
            <span className="user-email">{user.email}</span>
            <button className="logout-btn" onClick={onLogout} title="Logout">
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default TopBar


