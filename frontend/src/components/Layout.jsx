function Layout({ header, sidebar, children, sidebarVisible }) {
  return (
    <div className="app-root">
      <div className="app-shell">
        <header className="app-header">{header}</header>
        <div
          className={`app-body ${
            sidebarVisible ? "" : "app-body-sidebar-hidden"
          }`}
        >
          <aside
            className={`app-sidebar ${
              sidebarVisible ? "" : "app-sidebar-hidden"
            }`}
          >
            {sidebar}
          </aside>
          <main className="app-main">{children}</main>
        </div>
      </div>
    </div>
  )
}

export default Layout


