import { motion } from "motion/react";
import { identity, stacks, social } from "../data/content";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";
// Ícones mapeados por label
const icons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Instagram: FaInstagram,
  Email: FaEnvelope,
};

export default function About() {
  return (
    <section id="sobre" className="py-32 px-6 border-t border-[#1e1e1e]">
      <div className="max-w-6l mx-auto">
        <p
          className="text-[#39e97b] text-xs tracking-widest uppercase"
          style={{ fontFamily: "Fira Code, monecase" }}
        ></p>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-black leading-tight">
              Código Limpo,{"  "}
              <span className="text-[#39e97b]"> interface vivas.</span>
            </h2>
            <p className="mt-6 text-[#8a8a8a] leading-relaxed">
              {" "}
              Sou desenvolvedor frontend focado em criar experiências web que
              combinam performance técnica com cuidado visual. Cada pixel
              importa, cada animação tem propósito.
            </p>
            <p className="mt-4 text-[#8a8a8a] leading-relaxad">
              Trabalho com React e JavaScript, construindo desde landing pages
              de alta conversão até sistemas com integrações de API
            </p>
            <div className="mt-8 flex gap-3">
              {social.map((item) => {
                const Icon = icons[item.label];
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_black"
                    rel="noopener noreferrer"
                    className="p-3 border border-[#1e1e1e] text-[#8a8a8a] hover:border-[#39e97b] hover:text-[#39e97b] transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
          <div>
            <p
              className="text-xs text-[#8a8a8a] tracking-widest uppercase mb-6"
              style={{ fontFamily: "Fira Code, monocase" }}
            ></p>
            <div className="flex flex-wrap gap-2">
              {stacks.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="px-3 py-1.5 border border-[#1e1e1e] text-sm text-[#8a8a8a] hover:border-[#39e97b] hover:text-[#39e97b] transition-colors cursor-default"
                  style={{ fontFamily: "Fira Code, monospace" }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
            <div className="mt-10 bg-[#141414] border border-[#1e1e1e] p-6">
              <div className="flex gap-1.5 mb-5">
                <div className="w-3 h-3 rounded-full bg-blue-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-[#39e97b]/70" />
              </div>
              <div
                className="space-y-1.5 text-xs"
                style={{ fontFamily: "Fira Code, monocase" }}
              >
                <p>
                  <span className="text-[#39e97b]">$ </span>
                  <span className="text-[#f5f5f0]">npm run dev</span>
                </p>
                <p className="text-[#8a8a8a] pl-4">✓ Ready in 0.4s</p>
                <p>
                  <span className="text-[#39e97b]">$ </span>
                  <span className="text-[#f5f5f0]">git log --oneline -3</span>
                </p>
                <p className="text-[#8a8a8a] pl-4">
                  a3f1c9d feat: hero animado
                </p>
                <p className="text-[#8a8a8a] pl-4">
                  7b2e481 fix: nav responsivo
                </p>
                <p className="text-[#8a8a8a] pl-4">
                  c4d9f02 chore: setup projeto
                </p>
                <p className="mt-2">
                  <span className="text-[#39e97b]">$ </span>
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="inline-block w-2 h-3.5 bg-[#39e97b] align-middle"
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
