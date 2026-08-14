'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import HeroFrameSequence, { HeroFrameSequenceHandle } from './HeroFrameSequence';
import HeroIntro from './HeroIntro';

const SCROLL_CAPTIONS = [
  'Identity fraud is centuries old, but today’s environment has changed everything.',
  'Generative AI has turned a manageable threat into a critical operational challenge.',
  'Anyone can now fabricate identities, exploit personal data, and attack at unprecedented scale.',
  'Identity is trust.',
];

const FRAME_COUNT = 100;
const FRAME_URLS = Array.from(
  { length: FRAME_COUNT },
  (_, index) => `/hero-frames/frame_${String(index + 1).padStart(3, '0')}.jpg`,
);

const SECTION_HEIGHT_VH = 500;

// Tracking runs from 'start start' to 'end start' (see useScroll below), i.e.
// all the way until the section has fully scrolled past the top of the
// viewport — not just until the sticky child stops being sticky. That adds
// one extra viewport-height's worth of scroll (the sticky box physically
// sliding off-screen) onto the end of the range, which is why the fractions
// below are the original intended breakpoints scaled down by this ratio.
const PINNED_RATIO = (SECTION_HEIGHT_VH - 100) / SECTION_HEIGHT_VH;

// Fraction of the section's full scroll range spent on each phase: intro
// fade-out, then frame scrubbing + captions, then a slow zoom on the last
// frame that keeps going until the section is completely scrolled away.
const SCRUB_START = 0.08 * PINNED_RATIO;
const SCRUB_END = 0.85 * PINNED_RATIO;

const easeOut = [0.16, 1, 0.3, 1] as const;

const Hero = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const frameSequenceRef = useRef<HeroFrameSequenceHandle>(null);
  const currentFrameIndexRef = useRef(0);
  const [activeCaption, setActiveCaption] = useState<number | null>(null);
  const [showIntro, setShowIntro] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Smoothing lags a beat behind the raw scroll position and keeps easing
  // toward it (spring physics) even after scrolling stops, instead of
  // snapping to the scrollbar 1:1.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 10,
    mass: 0.5,
  });

  const outroScale = useTransform(smoothProgress, [SCRUB_END, 1], [1, 1.6]);

  const handleReady = useCallback(() => {
    frameSequenceRef.current?.setFrame(currentFrameIndexRef.current);
  }, []);

  // Drawing happens on its own rAF loop, decoupled from the scroll event's
  // firing rate, so the canvas never redraws more than once per animation
  // frame (and never falls behind it either).
  useEffect(() => {
    let rafId: number;
    let lastDrawnFrame = -1;

    const draw = () => {
      if (currentFrameIndexRef.current !== lastDrawnFrame) {
        frameSequenceRef.current?.setFrame(currentFrameIndexRef.current);
        lastDrawnFrame = currentFrameIndexRef.current;
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => cancelAnimationFrame(rafId);
  }, []);

  useMotionValueEvent(smoothProgress, 'change', progress => {
    setShowIntro(progress < SCRUB_START);

    const scrubProgress = Math.min(
      1,
      Math.max(0, (progress - SCRUB_START) / (SCRUB_END - SCRUB_START)),
    );

    currentFrameIndexRef.current = scrubProgress * (FRAME_COUNT - 1);

    if (progress < SCRUB_START) {
      setActiveCaption(null);

      return;
    }

    const captionIndex = Math.min(
      SCROLL_CAPTIONS.length - 1,
      Math.floor(scrubProgress * SCROLL_CAPTIONS.length),
    );
    setActiveCaption(captionIndex);
  });

  return (
    <section ref={sectionRef} style={{ height: `${SECTION_HEIGHT_VH}vh` }} className='relative'>
      <div className='sticky top-0 h-screen w-full overflow-hidden bg-black'>
        <motion.div style={{ scale: outroScale }} className='absolute inset-0'>
          <HeroFrameSequence
            ref={frameSequenceRef}
            frameUrls={FRAME_URLS}
            onReady={handleReady}
            className='h-full w-full'
          />
        </motion.div>

        <HeroIntro visible={showIntro} />

        <div className='absolute inset-0 flex items-center justify-center px-8'>
          <AnimatePresence mode='wait'>
            {activeCaption !== null && (
              <motion.p
                key={activeCaption}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { type: 'spring', stiffness: 170, damping: 12 },
                }}
                exit={{ opacity: 0, y: -20, transition: { duration: 0.3, ease: easeOut } }}
                className='max-w-3xl text-center text-2xl leading-snug text-white md:text-[38px]'
              >
                {SCROLL_CAPTIONS[activeCaption]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Hero;
