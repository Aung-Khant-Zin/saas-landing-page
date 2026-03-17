const footerLinks = [
  {
    title: "Company",
    links: ["About", "Careers", "Blog"],
  },
  {
    title: "Product",
    links: ["Features", "Pricing", "Roadmap"],
  },
  {
    title: "Support",
    links: ["Help Center", "Status", "Contact"],
  },
];

function Footer() {
  return (
    <footer className="footer">
      <div>
        <p className="logo">FlowTask</p>
        <p className="muted">
          FlowTask is the modern operating system for high-performing teams.
        </p>
        <div className="socials">
          <a href="#">Twitter</a>
          <a href="#">LinkedIn</a>
          <a href="#">YouTube</a>
        </div>
      </div>
      <div className="footer-links">
        {footerLinks.map((group) => (
          <div key={group.title}>
            <p className="title">{group.title}</p>
            <ul>
              {group.links.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
