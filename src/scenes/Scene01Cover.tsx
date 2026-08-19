import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { poetry } from '../content/poetry';
import { ChevronDown, Sparkles } from 'lucide-react';

interface Scene01CoverProps {
  onOpenBook?: () => void;
  onUpdateProgress?: (progress: number) => void;
}

export const Scene01Cover: React.FC<Scene01CoverProps> = ({
  onOpenBook,
  onUpdateProgress
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const line1Ref = useRef<HTMLParagraphElement>(null);
  const line2Ref = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [typedLine1, setTypedLine1] = useState('');
  const [typedLine2, setTypedLine2] = useState('');

  const scenePoetry = poetry['01'];
  const fullLine1 = scenePoetry.linesHindi[0] || scenePoetry.lines[0];
  const fullLine2 = scenePoetry.linesHindi[1] || scenePoetry.lines[1];

  // 1. Line-by-line typing hook animation on load
  useEffect(() => {
    let currentIdx1 = 0;
    let currentIdx2 = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    // Type line 1
    const typeLine1 = () => {
      if (currentIdx1 <= fullLine1.length) {
        setTypedLine1(fullLine1.slice(0, currentIdx1));
        currentIdx1++;
        timeoutId = setTimeout(typeLine1, 45);
      } else {
        // Pause briefly before line 2
        timeoutId = setTimeout(typeLine2, 400);
      }
    };

    // Type line 2
    const typeLine2 = () => {
      if (currentIdx2 <= fullLine2.length) {
        setTypedLine2(fullLine2.slice(0, currentIdx2));
        currentIdx2++;
        timeoutId = setTimeout(typeLine2, 45);
      } else {
        // Reveal CTA
        if (ctaRef.current) {
          gsap.to(ctaRef.current, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power2.out'
          });
        }
      }
    };

    const initialDelay = setTimeout(() => {
      typeLine1();
    }, 600);

    return () => {
      clearTimeout(initialDelay);
      clearTimeout(timeoutId);
    };
  }, [fullLine1, fullLine2]);

  // 2. ScrollTrigger pin and scrub
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=100%',
        pin: true,
        scrub: 0.8,
        onUpdate: (self) => {
          const p = self.progress;
          if (onUpdateProgress) {
            onUpdateProgress(p);
          }

          // Fade out DOM text as book opens
          if (titleRef.current && line1Ref.current && line2Ref.current && ctaRef.current) {
            const textOpacity = Math.max(0, 1 - p * 2.2);
            gsap.set([titleRef.current, line1Ref.current, line2Ref.current, ctaRef.current], {
              opacity: textOpacity,
              y: -p * 50
            });
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [onUpdateProgress]);

  const handleCtaClick = () => {
    if (onOpenBook) {
      onOpenBook();
    } else {
      // Scroll down to scene 02
      const nextEl = document.getElementById('scene-02');
      if (nextEl) {
        nextEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div
      ref={containerRef}
      id="scene-01"
      className="relative w-full h-screen flex flex-col items-center justify-between py-16 px-6 text-center select-none"
    >
      {/* Subtle atmospheric vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-[#08080a]/30 to-[#08080a]/90 pointer-events-none" />

      {/* Top Header Badge */}
      <header className="relative z-10 pt-4 flex items-center justify-center gap-2 text-amber-400/70 font-ui text-xs tracking-[0.25em] uppercase">
        <Sparkles className="w-3.5 h-3.5 text-amber-400/80 animate-spin-slow" />
        <span>Ek Chhoti Si Kitaab</span>
        <Sparkles className="w-3.5 h-3.5 text-amber-400/80 animate-spin-slow" />
      </header>

      {/* Center Poetry & Title */}
      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center my-auto">
        <h1
          ref={titleRef}
          className="font-title text-4xl sm:text-5xl md:text-6xl text-amber-100/95 tracking-wide mb-8 drop-shadow-[0_4px_24px_rgba(234,179,8,0.25)]"
        >
          एक छोटी सी किताब
        </h1>

        <div className="min-h-[120px] flex flex-col justify-center space-y-4">
          <p
            ref={line1Ref}
            className="font-poetry text-lg sm:text-xl md:text-2xl text-amber-50/90 leading-relaxed poetry-line"
          >
            {typedLine1}
            {typedLine1.length < fullLine1.length && (
              <span className="inline-block w-0.5 h-5 bg-amber-400 ml-1 animate-pulse" />
            )}
          </p>

          <p
            ref={line2Ref}
            className="font-poetry text-lg sm:text-xl md:text-2xl text-amber-200/90 leading-relaxed poetry-line"
          >
            {typedLine2}
            {typedLine1.length >= fullLine1.length && typedLine2.length < fullLine2.length && (
              <span className="inline-block w-0.5 h-5 bg-amber-400 ml-1 animate-pulse" />
            )}
          </p>
        </div>
      </div>

      {/* Bottom CTA Button */}
      <footer className="relative z-10 pb-6">
        <button
          ref={ctaRef}
          onClick={handleCtaClick}
          className="opacity-0 translate-y-4 group flex flex-col items-center gap-2 px-6 py-3 rounded-full border border-amber-500/30 bg-[#121218]/70 backdrop-blur-md text-amber-200 text-sm font-ui tracking-wider transition-all duration-500 hover:border-amber-400/60 hover:bg-[#1a1a24] hover:shadow-[0_0_24px_rgba(234,179,8,0.2)] focus:outline-none"
        >
          <span className="font-poetry text-base text-amber-100">पहला पन्ना खोलें</span>
          <ChevronDown className="w-4 h-4 text-amber-400 animate-bounce group-hover:text-amber-300" />
        </button>
      </footer>
    </div>
  );
};

export default Scene01Cover;
