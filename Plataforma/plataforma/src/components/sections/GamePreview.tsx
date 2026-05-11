"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { Play, Terminal } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

export default function GamePreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const codeTextRef = useRef<HTMLPreElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Setup text reveal animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          toggleActions: "play none none reverse",
        }
      });

      // Typewriter effect in IDE
      const text = `def move_player():\n    player.x += 50\n    player.state = "walking"\n\nmove_player()`;
      
      tl.to(codeTextRef.current, {
        text: {
          value: text,
          delimiter: ""
        },
        duration: 2,
        ease: "none",
        onUpdate: function() {
          if (codeTextRef.current) {
            const progress = this.progress();
            codeTextRef.current.innerText = text.substring(0, Math.floor(text.length * progress));
          }
        }
      });

      // After typing, "run" the code -> Move player in the game container
      tl.to(playerRef.current, {
        x: 150,
        duration: 1,
        ease: "power2.inOut"
      }, "+=0.5");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-4 bg-black border-b-4 border-arcade-orange/20 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-pixel text-4xl md:text-5xl text-arcade-orange mb-4">Preview do Jogo</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Veja a relação direta entre o que você codifica e o que acontece no mundo virtual.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 bg-dark-panel p-4 rounded-xl border-2 border-gray-800">
          
          {/* Left: IDE */}
          <div className="flex-1 bg-[#1e1e1e] rounded-lg border border-gray-700 overflow-hidden shadow-2xl">
            <div className="flex items-center px-4 py-2 bg-[#2d2d2d] border-b border-gray-700">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="ml-4 text-xs font-mono text-gray-400 flex items-center">
                <Terminal className="w-3 h-3 mr-2" /> script.py
              </div>
            </div>
            <div className="p-6 h-64 font-mono text-sm md:text-base text-green-400">
              <pre ref={codeTextRef} className="whitespace-pre-wrap"></pre>
              <span className="animate-pulse">_</span>
            </div>
          </div>

          {/* Right: Game Screen */}
          <div className="flex-1 bg-green-900/30 rounded-lg border-2 border-green-800/50 relative overflow-hidden h-64 lg:h-auto pixel-borders">
            {/* Run overlay button */}
            <div className="absolute top-4 right-4 bg-black/50 p-2 rounded border border-gray-600 flex items-center text-xs font-pixel text-white">
              <Play className="w-4 h-4 mr-2 text-neon-green" fill="currentColor" /> RUNNING
            </div>

            {/* Game Background Grid */}
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.5) 1px, transparent 1px)',
              backgroundSize: '32px 32px'
            }}></div>

            {/* Player Sprite Dummy */}
            <div 
              ref={playerRef}
              className="absolute top-1/2 left-8 w-12 h-12 bg-arcade-orange pixel-borders -translate-y-1/2 shadow-[0_0_15px_#ff5500]"
            >
              <div className="w-full h-full flex items-center justify-center font-pixel text-xs text-black">
                P1
              </div>
            </div>
            
            {/* Finish flag */}
            <div className="absolute top-1/2 right-16 w-8 h-12 border-l-4 border-white -translate-y-1/2">
              <div className="w-8 h-6 bg-pixel-purple"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
