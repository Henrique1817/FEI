"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const skills = [
  { name: "Python", color: "text-blue-400", bg: "hover:bg-blue-900/20", border: "hover:border-blue-500" },
  { name: "HTML5", color: "text-orange-500", bg: "hover:bg-orange-900/20", border: "hover:border-orange-500" },
  { name: "CSS3", color: "text-blue-500", bg: "hover:bg-blue-900/20", border: "hover:border-blue-500" },
  { name: "JavaScript", color: "text-yellow-400", bg: "hover:bg-yellow-900/20", border: "hover:border-yellow-500" },
];

function TiltCard({ skill }: { skill: typeof skills[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative w-full h-64 bg-dark-panel border-2 border-gray-800 pixel-borders transition-colors duration-300 flex flex-col items-center justify-center cursor-pointer group ${skill.bg} ${skill.border}`}
    >
      <div
        style={{ transform: "translateZ(50px)" }}
        className="flex flex-col items-center pointer-events-none"
      >
        <motion.div
          whileHover={{ y: -15, scale: 1.2, filter: "drop-shadow(0 0 10px currentColor)" }}
          transition={{ type: "spring", stiffness: 300 }}
          className={`font-pixel text-6xl mb-4 ${skill.color}`}
        >
          {skill.name.charAt(0)}
        </motion.div>
        <div className="font-pixel text-2xl text-white">
          {skill.name}
        </div>
      </div>
      
      {/* Level UP text on hover */}
      <motion.div 
        className="absolute top-4 right-4 font-pixel text-neon-green opacity-0 group-hover:opacity-100"
        initial={{ y: 10 }}
        whileHover={{ y: -10, opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{ transform: "translateZ(30px)" }}
      >
        +1 LVL
      </motion.div>
    </motion.div>
  );
}

export default function SkillMap() {
  return (
    <section className="py-24 px-4 bg-dark-bg border-b-4 border-gray-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-pixel text-4xl md:text-5xl text-white mb-4">Mapa de Habilidades</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Sua jornada épica para se tornar um desenvolvedor mestre começa dominando as linguagens fundamentais.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
          {skills.map((skill, i) => (
            <TiltCard key={i} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
