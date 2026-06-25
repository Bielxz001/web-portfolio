import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/content";

// ─── CARD ────────────────────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative border border-[#1e1e1e] p-8 overflow-hidden transition-colors duration-300"
      style={{ borderColor: hovered ? project.accent + "55" : undefined }}
    >
      {/* Brilho de fundo no hover */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 30% 50%, ${project.accent}08 0%, transparent 60%)`,
        }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Conteúdo */}
      <div className="relative z-10">
        {/* Número e ano */}
        <div className="flex items-center justify-between mb-6">
          <span
            className="text-xs text-[#8a8a8a]"
            style={{ fontFamily: "Fira Code, monospace" }}
          >
            {project.num}
          </span>

          <div className="flex items-center gap-3">
            <span
              className="text-xs text-[#8a8a8a]"
              style={{ fontFamily: "Fira Code, monospace" }}
            >
              {project.year}
            </span>
            <motion.div
              animate={{
                rotate: hovered ? 45 : 0,
                x: hovered ? 2 : 0,
                y: hovered ? -2 : 0,
              }}
              transition={{ duration: 0.2 }}
            >
              <ArrowUpRight
                size={16}
                className="text-[#8a8a8a] transition-colors"
                style={{ color: hovered ? project.accent : undefined }}
              />
            </motion.div>
          </div>
        </div>

        {/* Título */}
        <h3 className="text-xl font-bold mb-3">{project.title}</h3>

        {/* Descrição */}
        <p className="text-[#8a8a8a] text-sm leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 border border-[#1e1e1e] text-[#8a8a8a]"
              style={{ fontFamily: "Fira Code, monospace", fontSize: "10px" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Linha animada no hover */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5"
        style={{ backgroundColor: project.accent }}
        animate={{ width: hovered ? "100%" : "0%" }}
        transition={{ duration: 0.35 }}
      />
    </motion.article>
  );
}

// ─── SECTION ─────────────────────────────────────────────────────────────────
export default function Projects() {
  return (
    <section id="projetos" className="py-32 px-6 border-t border-[#1e1e1e]">
      <div className="max-w-6xl mx-auto">
        {/* Cabeçalho */}
        <p
          className="text-[#39e97b] text-xs tracking-widest uppercase"
          style={{ fontFamily: "Fira Code, monospace" }}
        >
          {"// projetos"}
        </p>

        <div className="flex items-end justify-between mt-4 mb-16">
          <h2 className="text-4xl font-black leading-tight">
            O que eu <span className="text-[#39e97b]">já construí.</span>
          </h2>
          <span
            className="text-xs text-[#8a8a8a]"
            style={{ fontFamily: "Fira Code, monospace" }}
          >
            {projects.length} projetos selecionados
          </span>
        </div>

        {/* Grid de cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
