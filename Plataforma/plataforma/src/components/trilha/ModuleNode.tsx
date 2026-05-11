"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect } from "react";
import { CheckCircle2, Lock, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ModuleNodeProps {
  id: string;
  title: string;
  description: string;
  snippet: string;
  status: "locked" | "unlocked" | "completed";
  position?: "left" | "right";
  themeColor?: string;
  previewType?: "terminal" | "html-render";
}

export default function ModuleNode({
  id,
  title,
  description,
  snippet,
  status,
  position = "right",
  themeColor = "#39ff14",
  previewType = "terminal"
}: ModuleNodeProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const isLocked = status === "locked";
  const isFinishedTyping = typedText.length === snippet.length && snippet.length > 0;

  useEffect(() => {
    let timeout: NodeJS.Timeout | undefined;
    let resetTimeout: NodeJS.Timeout | undefined;
    if (isHovered && !isLocked) {
      let currentIndex = 0;
      resetTimeout = setTimeout(() => {
        setTypedText("");
      }, 0);
      
      const typeChar = () => {
        if (currentIndex < snippet.length) {
          currentIndex++;
          setTypedText(snippet.slice(0, currentIndex));
          timeout = setTimeout(typeChar, 20); // Fast typing for HTML
        }
      };
      
      timeout = setTimeout(typeChar, 100);
    } else {
      resetTimeout = setTimeout(() => {
        setTypedText("");
      }, 0);
    }
    
    return () => {
      if (timeout) clearTimeout(timeout);
      if (resetTimeout) clearTimeout(resetTimeout);
    };
  }, [isHovered, snippet, isLocked]);

  const Icon = status === "completed" ? CheckCircle2 : isLocked ? Lock : Play;

  // Dynamic hover styles based on status and theme color
  const statusColorStyle = status === "completed" || status === "unlocked" ? {
    borderColor: isHovered ? themeColor : `${themeColor}66`, // 40% opacity when not hovered
  } : {
    borderColor: "#27272a", // zinc-800
  };

  const terminalWidth = previewType === "html-render" ? 420 : 320;
  const xShift = (isDesktop && isHovered && position === "right" && !isLocked) ? -terminalWidth : 0;

  return (
    <div 
      className={cn(
        "relative flex w-full",
        position === "left" 
          ? "md:justify-end md:pr-12 justify-start pl-8 md:pl-0" 
          : "justify-start md:pl-12 pl-8 md:pl-0"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Node Dot / Connector point */}
      <div 
        className={cn(
          "absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 bg-dark-bg z-10 flex items-center justify-center transition-all duration-300",
          position === "left" 
            ? "md:-right-3 left-[-11px] md:left-auto" 
            : "md:-left-3 left-[-11px] md:left-auto"
        )}
        style={{
          borderColor: isLocked ? "#3f3f46" : themeColor, // zinc-700
          color: isLocked ? "#71717a" : themeColor, // zinc-500
          backgroundColor: isLocked ? "transparent" : `${themeColor}1a`,
          boxShadow: isLocked ? "none" : `0 0 15px ${themeColor}80`
        }}
      >
        <Icon className="w-3 h-3" />
      </div>

      <motion.div
        animate={{ x: xShift }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        whileHover={!isLocked ? { scale: 1.02 } : {}}
        className={cn(
          "relative flex w-max shrink-0 max-w-[90vw] rounded-lg border pixel-borders overflow-hidden bg-dark-panel transition-colors duration-300",
          isLocked ? "opacity-70" : "",
          isHovered ? "z-50 shadow-2xl" : "z-10"
        )}
        style={statusColorStyle}
      >
        {/* Main Card Content */}
        <div className="w-[280px] sm:w-[320px] md:w-[360px] shrink-0 p-5 md:p-6 z-10 relative bg-dark-panel flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <span 
              className="font-pixel text-xs px-2 py-1 rounded border bg-zinc-900"
              style={{
                color: isLocked ? "#71717a" : themeColor,
                borderColor: isLocked ? "#27272a" : `${themeColor}4d`
              }}
            >
              {id}
            </span>
            <h3 className={cn(
              "font-pixel text-lg md:text-xl m-0 leading-none mt-1",
              isLocked ? "text-zinc-400" : "text-white"
            )}>
              {title}
            </h3>
          </div>
          <p className="text-xs md:text-sm text-zinc-400 mt-2 font-sans line-clamp-2 md:line-clamp-none">
            {description}
          </p>
        </div>

        {/* Hover Mini Terminal / Preview */}
        {!isLocked && (
          <motion.div 
            initial={false}
            animate={{ 
              width: isHovered ? `${terminalWidth}px` : "0px",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="hidden lg:flex flex-row bg-black border-l border-zinc-800 overflow-hidden shrink-0"
          >
            {/* Terminal / Code Left Side */}
            <div className="flex flex-col flex-1 border-r border-zinc-800 min-w-[200px]">
              <div className="flex items-center px-3 py-2 border-b border-zinc-800 bg-zinc-950 w-full">
                <div className="flex gap-1.5 shrink-0">
                  <div className="w-2 h-2 rounded-full bg-zinc-700" />
                  <div className="w-2 h-2 rounded-full bg-zinc-700" />
                  <div className="w-2 h-2 rounded-full bg-zinc-700" />
                </div>
                <span className="text-[10px] text-zinc-500 font-pixel ml-3 mt-0.5 shrink-0">
                  {previewType === "html-render" ? "index.html" : "script.py"}
                </span>
              </div>
              <div 
                className="p-4 font-pixel text-xs flex-1 whitespace-pre-wrap break-all overflow-hidden flex flex-col justify-center"
                style={{ color: previewType === "html-render" ? "#a8a8b3" : themeColor }} // Subtle text for HTML, full color for Python
              >
                <div className="break-words">
                  {/* Basic syntax highlighting simulation */}
                  <span dangerouslySetInnerHTML={{ 
                    __html: typedText
                      .replace(/</g, "&lt;")
                      .replace(/>/g, "&gt;")
                      .replace(/(&lt;\/?)(div|span|a|h1|p|ul|li)(\b|&gt;)/g, `$1<span style="color: ${themeColor}">$2</span>$3`)
                  }} />
                  <motion.span 
                    animate={{ opacity: [1, 0] }} 
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-2 h-3 ml-1 align-middle"
                    style={{ backgroundColor: themeColor }}
                  />
                </div>
              </div>
            </div>

            {/* Split Screen Render Preview (Only for HTML) */}
            {previewType === "html-render" && (
              <div className="flex-1 bg-zinc-950 relative min-w-[180px] overflow-hidden flex items-center justify-center">
                {/* Blueprint grid background */}
                <div 
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage: `
                      linear-gradient(${themeColor} 1px, transparent 1px),
                      linear-gradient(90deg, ${themeColor} 1px, transparent 1px)
                    `,
                    backgroundSize: "10px 10px",
                  }}
                />
                
                {/* Materialized Block */}
                <AnimatePresence>
                  {isFinishedTyping && (
                    <motion.div
                      initial={{ y: -50, opacity: 0, rotate: -10 }}
                      animate={{ y: 0, opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ type: "spring", bounce: 0.5 }}
                      className="relative z-10 w-24 h-24 bg-zinc-800 border-2 pixel-borders flex items-center justify-center shadow-2xl"
                      style={{ borderColor: themeColor }}
                    >
                      <div className="w-16 h-16 opacity-50 flex items-center justify-center font-pixel text-xs" style={{ color: themeColor }}>
                        &lt;{title.substring(0, 3)}/&gt;
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
