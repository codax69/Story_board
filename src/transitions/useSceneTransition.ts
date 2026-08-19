import { useState, useCallback, useRef } from 'react';
import { gsap } from 'gsap';

export type TransitionState = 'idle' | 'leaving' | 'transitioning' | 'entering';

export interface TransitionConfig {
  duration?: number;
  onLeave?: () => void | Promise<void>;
  onTransition?: (progress: number) => void;
  onEnter?: () => void | Promise<void>;
  onComplete?: () => void;
}

export function useSceneTransition() {
  const [status, setStatus] = useState<TransitionState>('idle');
  const progressRef = useRef<{ value: number }>({ value: 0 });

  const executeTransition = useCallback(
    (config: TransitionConfig = {}) => {
      const {
        duration = 1.2,
        onLeave,
        onTransition,
        onEnter,
        onComplete
      } = config;

      setStatus('leaving');
      if (onLeave) onLeave();

      const tl = gsap.timeline({
        onComplete: () => {
          setStatus('idle');
          if (onComplete) onComplete();
        }
      });

      progressRef.current.value = 0;

      tl.to(progressRef.current, {
        value: 1,
        duration: duration,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (onTransition) {
            onTransition(progressRef.current.value);
          }
          if (progressRef.current.value > 0.5 && status !== 'entering') {
            setStatus('entering');
            if (onEnter) onEnter();
          }
        }
      });

      return tl;
    },
    [status]
  );

  return {
    status,
    progress: progressRef.current.value,
    executeTransition
  };
}

export default useSceneTransition;
