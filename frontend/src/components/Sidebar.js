import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside style={sidebarStyle}>
            {/* Logo Section */}
            <div style={logoSectionStyle}>
                <div style={logoIconStyle}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                </div>
                <h2 style={logoTextStyle}>Task Tracker</h2>
            </div>

            {/* User Profile Section */}
            <div style={userSectionStyle}>
                <div style={avatarStyle}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </div>
                <div style={userInfoStyle}>
                    <span style={userNameStyle}>Guest User</span>

                </div>
            </div>

            {/* Navigation Links */}
            <nav style={navStyle}>
                <NavLink
                    to="/"
                    style={({ isActive }) => (isActive ? activeNavStyle : navItemStyle)}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                    Home
                </NavLink>

                <NavLink
                    to="/trash"
                    style={({ isActive }) => (isActive ? activeNavStyle : navItemStyle)}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    Trash
                </NavLink>
            </nav>
        </aside>
    );
}

/* ================= STYLES ================= */

const sidebarStyle = {
    width: "280px",
    height: "100vh",
    position: "fixed",
    left: 0,
    top: 0,
    backgroundColor: "white",
    borderRight: "1px solid #f1f5f9",
    display: "flex",
    flexDirection: "column",
};

const logoSectionStyle = {
    padding: "24px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    borderBottom: "1px solid #f1f5f9",
};

const logoIconStyle = {
    width: "32px",
    height: "32px",
    backgroundColor: "#0f172a",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
};

const logoTextStyle = {
    fontSize: "18px",
    fontWeight: "700",
    color: "#0f172a",
    margin: 0,
};

const userSectionStyle = {
    padding: "24px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    borderBottom: "1px solid #f1f5f9",
};

const avatarStyle = {
    width: "40px",
    height: "40px",
    backgroundColor: "#f1f5f9",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
};

const userInfoStyle = {
    display: "flex",
    flexDirection: "column",
};

const userNameStyle = {
    fontSize: "14px",
    fontWeight: "600",
    color: "#0f172a",
};

const userEmailStyle = {
    fontSize: "12px",
    color: "#64748b",
};

const navStyle = {
    padding: "16px",
    flex: 1, // Takes up remaining space
    display: "flex",
    flexDirection: "column",
    gap: "4px",
};

const navItemStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 16px",
    borderRadius: "8px",
    textDecoration: "none",
    color: "#64748b",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.2s",
};

const activeNavStyle = {
    ...navItemStyle,
    backgroundColor: "#0f172a",
    color: "white",
};

export default Sidebar;