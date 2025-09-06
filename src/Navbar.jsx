import React, { useState } from "react";

const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("about");

  React.useEffect(() => {
    const handleScroll = () => {
      const offsets = navLinks.map((link) => {
        const el = document.getElementById(link.id);
        return el ? el.offsetTop - 80 : 0;
      });
      const scrollY = window.scrollY;
      for (let i = offsets.length - 1; i >= 0; i--) {
        if (scrollY >= offsets[i]) {
          setActive(navLinks[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur z-50 shadow-sm">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="text-xl font-heading font-bold text-primary cursor-pointer select-none">
          MyPortfolio
        </div>
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`font-medium transition-colors duration-200 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                active === link.id
                  ? "text-accent"
                  : "text-text hover:text-primary"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
        <button
          className="md:hidden cursor-pointer flex flex-col gap-1.5 p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
          onClick={() => setMenuOpen((m) => !m)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-accent"></span>
          <span className="block w-6 h-0.5 bg-accent"></span>
          <span className="block w-6 h-0.5 bg-accent"></span>
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-white/95 shadow-lg px-4 pb-4 flex flex-col gap-3 animate-fade-in-down">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-left font-medium px-2 py-2 rounded transition-colors duration-200 ${
                active === link.id
                  ? "text-accent"
                  : "text-text hover:text-primary"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
