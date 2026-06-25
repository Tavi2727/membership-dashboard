const Navbar = () => {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "long", year: "numeric"
  });

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div className="brand-icon">⚡</div>
        <span className="brand-name">MemberHub</span>
      </div>
      <div className="navbar-right">
        <span className="nav-date">{today}</span>
        <div className="avatar">AD</div>
      </div>
    </nav>
  );
};

export default Navbar;
