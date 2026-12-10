import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "../shared/ThemeToggle";

function Navigation({ items, activeSection, dark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function renderLinks(className = "") {
    return items.map(([label, id]) => (
      <a
        key={id}
        href={`#${id}`}
        className={`${className}${activeSection === id ? " active" : ""}`.trim()}
        aria-current={activeSection === id ? "location" : undefined}
        onClick={() => setMenuOpen(false)}
      >
        {label}
      </a>
    ));
  }

  return (
    <header className="nav-shell">
      <nav className="nav" aria-label="Primary navigation">
        <a className="wordmark" href="#top" aria-label="Sumatra Pal, top">
          SUMATRA PAL<span>.</span>
        </a>
        <div className="nav-links">{renderLinks()}</div>
        <div className="nav-actions">
          <ThemeToggle dark={dark} onToggle={onToggleTheme} />
          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <nav
        id="mobile-navigation"
        className="mobile-menu"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        {renderLinks()}
      </nav>
    </header>
  );
}

export default Navigation;
