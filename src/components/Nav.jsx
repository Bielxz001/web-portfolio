import { useState, useEffect } from "react";
import { navLinks, identity } from "../data/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#1e1e1e]" : ""}`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="text-[#39e97b] text-sm font-medium tracking-wider"
          style={{ fontFamily: "'Fira Code', monospace" }}
        >
          {`<${identity.nome.split(" ")[0].toLowerCase()} />`}
        </a>

        
        <ul className="flex gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="
                  text-[#8a8a8a] hover:text-[#f5f5f0]
                  transition-colors text-xs tracking-widest uppercase
                "
                style={{ fontFamily: "'Fira Code', monospace" }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
