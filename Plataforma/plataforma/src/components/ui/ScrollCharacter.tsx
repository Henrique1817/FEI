import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export const ScrollCharacter: React.FC = () => {
  const characterRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!characterRef.current) return;

    // A sprite sheet tem 8 frames, sendo a imagem total 512px de largura.
    // Cada frame tem 64px de largura por 64px de altura.
    // Para percorrer todos os frames (1 ao 8), o background-position-x deve ir de 0 a -448px.
    // O Easing "steps(7)" divide a animação de -448px em 7 pulos precisos (8 estados), 
    // criando o efeito de pixel art brusco em vez de deslizar a imagem suavemente.
    
    ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5, // Suavidade ao parar de rolar
      animation: gsap.to(characterRef.current, {
        backgroundPositionX: -448, // Posição final (512 - 64)
        ease: "steps(7)", // Crucial: transição brusca em 7 passos
      }),
      onUpdate: (self) => {
        // self.direction: 1 significa scroll para baixo, -1 scroll para cima
        if (self.direction === 1) {
          gsap.set(characterRef.current, { scaleX: 1 });
        } else if (self.direction === -1) {
          gsap.set(characterRef.current, { scaleX: -1 });
        }
      }
    });
  }, { scope: characterRef });

  return (
    <div
      ref={characterRef}
      className="fixed bottom-10 right-10 z-[9999] overflow-hidden"
      style={{
        width: '64px',
        height: '64px',
        backgroundImage: "url('/assets/character-sprite.png')",
        backgroundRepeat: 'no-repeat',
        backgroundPosition: '0px 0px',
        // imageRendering: 'pixelated' ajuda muito para manter o visual retro sem blur
        imageRendering: 'pixelated'
      }}
    />
  );
};

export default ScrollCharacter;
