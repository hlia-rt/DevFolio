const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#Projects" },
  { label: "Contacts", href: "#contacts" },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="home" className="logo">
        Dev <span>Filio</span>
      </a>

      <div className="nav-links">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </div>

      <div>
        <a href="#contact" className="nav-button">
          Let's talk <span>↗</span>
        </a>
      </div>
    </nav>
  );
}
