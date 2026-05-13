import { useEffect, useState } from "react";

const links = [
  { label: 'Início',    href: '#hero'      },
  { label: 'Sobre',     href: '#sobre'     },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Contato',   href: '#contato'   },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? 'rgba(250,246,241,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        borderBottom: scrolled ? '1px solid #F0E6D8' : '1px solid transparent',
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => handleLinkClick('#hero')}
          className="text-2xl font-light tracking-widest uppercase cursor-pointer bg-transparent border-none"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-espresso)' }}
        >
          Isabela Rocha
        </button>

        {/* Links desktop */}
        <ul className="hidden md:flex gap-10 list-none">
          {links.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleLinkClick(link.href)}
                className="text-sm tracking-widest uppercase bg-transparent border-none cursor-pointer opacity-70 hover:opacity-100 transition-opacity duration-300"
                style={{ color: 'var(--color-espresso)', fontFamily: 'var(--font-body)' }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Botão menu mobile */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 bg-transparent border-none cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span
            className="block w-6 h-px transition-all duration-300"
            style={{
              backgroundColor: 'var(--color-espresso)',
              transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
            }}
          />
          <span
            className="block w-6 h-px transition-all duration-300"
            style={{
              backgroundColor: 'var(--color-espresso)',
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-6 h-px transition-all duration-300"
            style={{
              backgroundColor: 'var(--color-espresso)',
              transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
            }}
          />
        </button>
      </nav>

      {/* Menu mobile */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? '300px' : '0',
          backgroundColor: 'rgba(250,246,241,0.97)',
        }}
      >
        <ul className="flex flex-col items-center gap-6 py-8 list-none">
          {links.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleLinkClick(link.href)}
                className="text-sm tracking-widest uppercase bg-transparent border-none cursor-pointer"
                style={{ color: 'var(--color-espresso)', fontFamily: 'var(--font-body)' }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}