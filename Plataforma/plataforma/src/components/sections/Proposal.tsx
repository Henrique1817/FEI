"use client";

import { motion } from "framer-motion";
import { Terminal, Code2, Gamepad2, Blocks } from "lucide-react";

export default function Proposal() {
  const items = [
    {
      icon: <Terminal className="w-8 h-8 text-neon-green" />,
      title: "Codifique",
      desc: "Escreva código real no editor integrado.",
    },
    {
      icon: <Gamepad2 className="w-8 h-8 text-arcade-orange" />,
      title: "Jogue",
      desc: "Suas linhas de código alteram o mundo do jogo.",
    },
    {
      icon: <Blocks className="w-8 h-8 text-pixel-purple" />,
      title: "Construa",
      desc: "Crie algoritmos para resolver puzzles.",
    },
    {
      icon: <Code2 className="w-8 h-8 text-white" />,
      title: "Aprenda",
      desc: "Domine Python e Web moderno na prática.",
    },
  ];

  return (
    <section className="py-24 px-4 bg-dark-bg border-b-4 border-pixel-purple/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-pixel text-4xl md:text-5xl text-pixel-purple mb-4">A Proposta</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Esqueça tutoriais chatos. Aqui o seu código é o controle. Mude variáveis, crie funções e veja a fazendinha ganhar vida.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 1, scale: 1 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-dark-panel p-6 border-2 border-gray-800 hover:border-pixel-purple pixel-borders transition-colors group flex flex-col items-center text-center"
            >
              <div className="mb-4 p-4 bg-black rounded-lg border border-gray-800 group-hover:border-pixel-purple transition-colors">
                {item.icon}
              </div>
              <h3 className="font-pixel text-xl mb-2 text-white">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
