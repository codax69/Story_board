import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scenes } from './scenes/sceneConfig';
import { SharedCanvas } from './three/Canvas';
import { SceneGraph } from './three/SceneGraph';
import { Scene01Cover } from './scenes/Scene01Cover';
import { Volume2, VolumeX } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const lenisRef = useRef<Lenis | null>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [activeSceneId, setActiveSceneId] = useState<string>('01');
  const [scene01Progress, setScene01Progress] = useState<number>(0);

  // 1. Detect WebGL support
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setHasWebGL(Boolean(gl));
    } catch {
      setHasWebGL(false);
    }
  }, []);

  // 2. Lenis + GSAP ScrollTrigger ticker wiring
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;

    // Connect Lenis scroll to ScrollTrigger
    const onScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', onScroll);

    // Add Lenis RAF loop to GSAP ticker
    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Scene detection observers for remaining scenes
    const triggers: ScrollTrigger[] = [];
    scenes.forEach((scene) => {
      const el = document.getElementById(`scene-${scene.id}`);
      if (el) {
        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveSceneId(scene.id),
          onEnterBack: () => setActiveSceneId(scene.id)
        });
        triggers.push(st);
      }
    });

    return () => {
      triggers.forEach((st) => st.kill());
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const toggleAudio = () => {
    setIsAudioPlaying((prev) => !prev);
  };

  const handleOpenBook = () => {
    if (lenisRef.current) {
      const scene02El = document.getElementById('scene-02');
      if (scene02El) {
        lenisRef.current.scrollTo(scene02El, { duration: 1.6 });
      }
    }
  };

  return (
    <main className="relative min-h-screen bg-[#08080a] text-[#f7f3ea] selection:bg-amber-500/30 selection:text-amber-100">
      {/* 1. Single Persistent Canvas (Background 3D / Shaders) */}
      {hasWebGL ? (
        <SharedCanvas isInteractive={activeSceneId === '03'}>
          <SceneGraph
            activeSceneId={activeSceneId}
            scene01Progress={scene01Progress}
          />
        </SharedCanvas>
      ) : (
        <div className="no-webgl-fallback" role="alert">
          <p className="font-title text-xl text-amber-300 mb-2">एक छोटी सी किताब</p>
          <p className="text-sm opacity-80">WebGL is not supported on this browser. Displaying text-only edition.</p>
        </div>
      )}

      {/* 2. Persistent Audio Toggle UI (PRD F2) */}
      <nav
        className="fixed top-6 right-6 z-50 flex items-center gap-2 pointer-events-auto"
        aria-label="Sound controls"
      >
        <button
          onClick={toggleAudio}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/20 bg-[#121216]/80 backdrop-blur-md text-amber-200/90 text-xs font-ui tracking-wider transition-all duration-300 hover:border-amber-500/40 hover:bg-[#181820]"
          title={isAudioPlaying ? 'Mute background audio' : 'Play background audio'}
          aria-pressed={isAudioPlaying}
        >
          {isAudioPlaying ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>संगीत चालू</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-neutral-400" />
              <span>संगीत बंद</span>
            </>
          )}
        </button>
      </nav>

      {/* 3. DOM Scroll Container */}
      <section className="scenes-container">
        {/* Scene 01: Fully authored Cover */}
        <Scene01Cover
          onOpenBook={handleOpenBook}
          onUpdateProgress={setScene01Progress}
        />

        {/* Scenes 02–12 Container Scaffolds */}
        {scenes.slice(1).map((scene) => (
          <article
            key={scene.id}
            id={`scene-${scene.id}`}
            data-scene-id={scene.id}
            className="scene-section border-b border-white/[0.03] transition-opacity duration-700"
            style={{
              minHeight: `${scene.pinHeightVh}vh`
            }}
          >
            <div className="scene-content">
              <span className="font-ui text-[11px] uppercase tracking-widest text-amber-500/50 block mb-3">
                Scene {scene.id} — {scene.name}
              </span>
              <h2 className="font-title text-2xl md:text-3xl text-amber-100/90 mb-4">
                {scene.name}
              </h2>
              <p className="text-neutral-400 text-sm font-ui max-w-md mx-auto leading-relaxed">
                {scene.isQuietScene ? '✨ Visually Quiet Scene' : '🎬 Dynamic Parallax & Shaders'}
              </p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};

export default App;
