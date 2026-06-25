import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from "react-icons/fa";
import { social } from "../data/content";
import emailjs from "@emailjs/browser";

const icons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Email: FaEnvelope,
  Instagram: FaInstagram,
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [enviado, setEnviado] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    console.log("Enviado...", form);

    emailjs
      .send(
        "service_sja909s",
        "template_2su7q6p",
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        "28h0s4OWrjQjcS40p",
      )
      .then(() => {
        setEnviado(true);
        setLoading(false);
      })
      .catch(() => {
        alert("Erro ao enviar. Tente novamente.");
        setLoading(false);
      });
  }

  return (
    <section id="contato" className="py-32 px-6 border-t border-[#1e1e1e]">
      <div className="max-w-6xl mx-auto">
        <p
          className="text-[#39e97b] text-xs tracking-widest uppercase"
          style={{ fontFamily: "Fira Code, monospace" }}
        >
          {"// contato"}
        </p>

        <h2 className="text-4xl font-black mt-4 leading-tight">
          Vamos <span className="text-[#39e97b]">trabalhar</span>
          <br />
          juntos?
        </h2>

        <p className="text-[#8a8a8a] max-w-md mt-5 mb-16 leading-relaxed">
          Estou disponível para projetos freelance e colaborações. Me manda uma
          mensagem — respondo em até 24h.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <AnimatePresence mode="wait">
            {enviado ? (
              <motion.div
                key="confirmacao"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="border border-[#39e97b] p-8"
              >
                <p
                  className="text-[#39e97b] text-sm mb-3"
                  style={{ fontFamily: "Fira Code, monospace" }}
                >
                  {"// mensagem enviada ✓"}
                </p>
                <p className="text-[#f5f5f0]">
                  Obrigado! Entrarei em contato em breve.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="formulario"
                onSubmit={handleSubmit}
                className="space-y-4"
                exit={{ opacity: 0 }}
              >
                <div>
                  <label
                    className="text-xs text-[#8a8a8a] tracking-widest uppercase block mb-2"
                    style={{ fontFamily: "Fira Code, monospace" }}
                  >
                    nome
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Seu nome"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-[#141414] border border-[#1e1e1e] px-4 py-3 text-[#f5f5f0] text-sm focus:outline-none focus:border-[#39e97b] transition-colors placeholder:text-[#8a8a8a]/40"
                    style={{ fontFamily: "Fira Code, monospace" }}
                  />
                </div>

                <div>
                  <label
                    className="text-xs text-[#8a8a8a] tracking-widest uppercase block mb-2"
                    style={{ fontFamily: "Fira Code, monospace" }}
                  >
                    email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="seu@email.com"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full bg-[#141414] border border-[#1e1e1e] px-4 py-3 text-[#f5f5f0] text-sm focus:outline-none focus:border-[#39e97b] transition-colors placeholder:text-[#8a8a8a]/40"
                    style={{ fontFamily: "Fira Code, monospace" }}
                  />
                </div>

                <div>
                  <label
                    className="text-xs text-[#8a8a8a] tracking-widest uppercase block mb-2"
                    style={{ fontFamily: "Fira Code, monospace" }}
                  >
                    mensagem
                  </label>
                  <textarea
                    name="message"
                    placeholder="Descreva seu projeto..."
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full bg-[#141414] border border-[#1e1e1e] px-4 py-3 text-[#f5f5f0] text-sm focus:outline-none focus:border-[#39e97b] transition-colors placeholder:text-[#8a8a8a]/40 resize-none"
                    style={{ fontFamily: "Fira Code, monospace" }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-[#39e97b] text-[#0a0a0a] text-sm font-semibold tracking-wider hover:opacity-90 transition-opacity disabled:opacity-50"
                  style={{ fontFamily: "Fira Code, monospace" }}
                >
                  {loading ? "enviando..." : "enviar mensagem →"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div>
            <p
              className="text-xs text-[#8a8a8a] tracking-widest uppercase mb-8"
              style={{ fontFamily: "Fira Code, monospace" }}
            >
              Outras formas de contato
            </p>

            <div className="space-y-3">
              {social.map((item) => {
                const Icon = icons[item.label];
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 border border-[#1e1e1e] hover:border-[#39e97b] group transition-colors"
                  >
                    <div className="p-2 border border-[#1e1e1e] group-hover:border-[#39e97b] transition-colors">
                      <Icon
                        size={16}
                        className="text-[#8a8a8a] group-hover:text-[#39e97b] transition-colors"
                      />
                    </div>
                    <div>
                      <p
                        className="text-xs text-[#8a8a8a] tracking-wider uppercase"
                        style={{ fontFamily: "Fira Code, monospace" }}
                      >
                        {item.label}
                      </p>
                      <p className="text-sm text-[#f5f5f0] mt-0.5">
                        {item.href
                          .replace("mailto:", "")
                          .replace("https://", "")}
                      </p>
                    </div>
                    <span className="ml-auto text-[#8a8a8a] group-hover:text-[#39e97b] transition-colors text-xs">
                      ↗
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
