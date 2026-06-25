import { li, link } from "motion/react-client";
import { identity, navLinks, social } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e1e] py-8 px-6">
      <div className="max-w-6x1 mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span
          className="text-xs text-[#8a8a8a]"
          style={{ fontFamily: "Fira Code, monospace" }}
        >
          {`<${identity.nome.split(" ")[0].toLowerCase()} />`} .{" "}
          {new Date().getFullYear()}
        </span>

        <ul className="flex gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs text-[#8a8a8a] hover:text-[#39e97b]
              tracking-widest uppercase transition-colors"
                style={{ fontFamily: "Fira Code. monospace" }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="flex gap-4">
          {social.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#8a8a8a] hover:text-[#39e97b] tracking-widest uppercase transition-colors"
                style={{ fontFamily: "Fira Code, monospace" }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
