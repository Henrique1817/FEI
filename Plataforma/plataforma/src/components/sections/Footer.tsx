"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  
  // Countdown Logic (Mock target date: June 1st)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Current year's June 1st
    const targetDate = new Date();
    targetDate.setMonth(5); // June is 5 (0-indexed)
    targetDate.setDate(1);
    targetDate.setHours(0, 0, 0, 0);
    
    if (targetDate.getTime() < new Date().getTime()) {
      targetDate.setFullYear(targetDate.getFullYear() + 1);
    }

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setEmail("");
    }
  };

  return (
    <footer className="py-24 px-4 bg-dark-bg border-t border-gray-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-neon-green/10 via-dark-bg to-dark-bg pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        <div className="mb-16">
          <h2 className="font-pixel text-3xl md:text-4xl text-white mb-6">Lançamento em Junho</h2>
          <div className="flex justify-center gap-4 font-pixel text-neon-green text-2xl md:text-4xl">
            <div className="flex flex-col items-center">
              <span className="bg-dark-panel border border-neon-green p-4 rounded pixel-borders">{String(timeLeft.days).padStart(2, '0')}</span>
              <span className="text-xs text-gray-500 mt-2">DIAS</span>
            </div>
            <span className="py-4">:</span>
            <div className="flex flex-col items-center">
              <span className="bg-dark-panel border border-neon-green p-4 rounded pixel-borders">{String(timeLeft.hours).padStart(2, '0')}</span>
              <span className="text-xs text-gray-500 mt-2">HRS</span>
            </div>
            <span className="py-4">:</span>
            <div className="flex flex-col items-center">
              <span className="bg-dark-panel border border-neon-green p-4 rounded pixel-borders">{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span className="text-xs text-gray-500 mt-2">MIN</span>
            </div>
            <span className="py-4">:</span>
            <div className="flex flex-col items-center">
              <span className="bg-dark-panel border border-neon-green p-4 rounded pixel-borders">{String(timeLeft.seconds).padStart(2, '0')}</span>
              <span className="text-xs text-gray-500 mt-2">SEG</span>
            </div>
          </div>
        </div>

        <div className="bg-black border-2 border-gray-800 p-8 rounded-xl pixel-borders max-w-2xl mx-auto">
          <h3 className="font-pixel text-xl mb-4 text-white flex items-center justify-center">
            <Terminal className="w-6 h-6 mr-2 text-pixel-purple" />
            Join the Waitlist
          </h3>
          
          <form onSubmit={handleSubmit} className="relative">
            <div className="flex items-center border-b-2 border-gray-700 focus-within:border-neon-green transition-colors pb-2">
              <span className="text-neon-green font-mono mr-2">{">"}</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="digite seu email _"
                className="w-full bg-transparent outline-none font-mono text-gray-300 placeholder-gray-600"
                required
              />
              <button 
                type="submit"
                className="font-pixel text-black bg-neon-green px-4 py-2 hover:bg-white transition-colors uppercase text-sm ml-4"
              >
                Enter
              </button>
            </div>
          </form>
          
          {submitted && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-neon-green font-mono text-sm mt-4 text-left"
            >
              Sucesso: Acesso antecipado concedido. Aguarde instruções.
            </motion.p>
          )}
        </div>

        <p className="mt-16 text-xs font-mono text-gray-600">
          © {new Date().getFullYear()} DevQuest. All rights reserved. <br/>
          Built with Next.js, Tailwind, GSAP & Three.js
        </p>
      </div>
    </footer>
  );
}
