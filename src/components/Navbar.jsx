const menuItems = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
];

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <div className="logo">FlowTask</div>
        <nav>
          <ul>
            {menuItems.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <a className="ghost" href="#login">
            Log In
          </a>
          <a className="cta" href="#pricing">
            Start Free Trial
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
