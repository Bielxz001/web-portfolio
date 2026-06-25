import { div } from "motion/react-client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { identity, roles, stats } from "../data/content";

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((i) => (i + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center overflow-hidden px-6 pt-16"
    >
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: ` linear-gradient(rgba(57,233,123,0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(57,233,123,0.6) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      ></div>
      <div
        className="absolute top-1/3 left-1/4 w-125 h-125 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, #39e97b 0%, transparent 65%)",
        }}
      />

      <div className="max-w-6xl mx-auto w-full relative z-10">
       
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="text-[#39e97b] tracking-[0.2em] uppercase text-xs"
          style={{ fontFamily: "'Fira Code', monospace" }}
        >
          {`// disponível para projetos`}
        </motion.div>

      
        <motion.h1
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.75,
            delay: 0.25,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mt-6 text-[clamp(3.5rem,11vw,9rem)] font-black leading-[0.88] tracking-tight"
        >
          {identity.nome.split(" ")[0]}
          <br />
          <span className="text-[#39e97b]">{identity.nome.split(" ")[1]}</span>
        </motion.h1>


        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-6 h-10 flex items-center overflow-hidden"
        >
          <span className="text-[clamp(1rem,2.8vw,1.6rem)] text-[#8a8a8a] font-light flex items-center gap-1">
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIdx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="inline-block"
              >
                {roles[roleIdx]}
              </motion.span>
            </AnimatePresence>

            {/* Cursor piscando */}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="text-[#39e97b] ml-0.5"
            >
              _
            </motion.span>
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-8 max-w-md text-[#8a8a8a] leading-relaxed text-base"
        >
          Crio interfaces que vão além do visual — rápidas, acessíveis e cheias
          de detalhe. Especialista em React e animações web, pronto para
          transformar seu próximo projeto.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-12 flex flex-wrap gap-4"
        >
          <a
            href="#projetos"
            className="px-8 py-3.5 bg-[#39e97b] text-[#0a0a0a] text-sm font-semibold tracking-wider hover:opacity-90 transition-opacity"
            style={{ fontFamily: "'Fira Code', monospace" }}
          >
            ver projetos →
          </a>
          <a
            href="#contato"
            className="px-8 py-3.5 border border-[#1e1e1e] text-[#f5f5f0] text-sm tracking-wider hover:border-[#39e97b] hover:text-[#39e97b] transition-colors"
            style={{ fontFamily: "'Fira Code', monospace" }}
          >
            falar comigo
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="mt-20 flex flex-wrap gap-12"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-black text-[#39e97b]">
                {stat.value}
              </div>
              <div
                className="text-xs text-[#8a8a8a] mt-1 tracking-wider"
                style={{ fontFamily: "'Fira Code', monospace" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-[#8a8a8a] tracking-[0.3em] uppercase"
          style={{ fontFamily: "'Fira Code', monospace", fontSize: "10px" }}
        >
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="text-[#8a8a8a] text-xs"
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  );
}
