'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface HeroFrameSequenceHandle {
  setFrame: (index: number) => void;
}

interface HeroFrameSequenceProps {
  frameUrls: string[];
  onReady?: () => void;
  className?: string;
}

const drawCovered = (
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
  alpha: number,
) => {
  if (!image.complete || !image.naturalWidth) return;

  const imageRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;

  let drawWidth = canvasWidth;
  let drawHeight = canvasHeight;

  if (imageRatio > canvasRatio) {
    drawHeight = canvasHeight;
    drawWidth = drawHeight * imageRatio;
  } else {
    drawWidth = canvasWidth;
    drawHeight = drawWidth / imageRatio;
  }

  ctx.globalAlpha = alpha;
  ctx.drawImage(
    image,
    (canvasWidth - drawWidth) / 2,
    (canvasHeight - drawHeight) / 2,
    drawWidth,
    drawHeight,
  );
};

const HeroFrameSequence = forwardRef<HeroFrameSequenceHandle, HeroFrameSequenceProps>(
  ({ frameUrls, onReady, className }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const currentIndexRef = useRef(0);
    const drawFrameRef = useRef<(index: number) => void>(() => {});

    drawFrameRef.current = (floatIndex: number) => {
      const canvas = canvasRef.current;
      const images = imagesRef.current;
      if (!canvas || images.length === 0) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const clampedIndex = Math.max(0, Math.min(images.length - 1, floatIndex));
      const lowerIndex = Math.floor(clampedIndex);
      const upperIndex = Math.min(lowerIndex + 1, images.length - 1);
      const blend = clampedIndex - lowerIndex;

      const { width: canvasWidth, height: canvasHeight } = canvas;

      ctx.imageSmoothingQuality = 'high';
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      drawCovered(ctx, images[lowerIndex], canvasWidth, canvasHeight, 1);
      if (blend > 0.01 && upperIndex !== lowerIndex) {
        drawCovered(ctx, images[upperIndex], canvasWidth, canvasHeight, blend);
      }
      ctx.globalAlpha = 1;
    };

    useImperativeHandle(ref, () => ({
      setFrame: index => {
        currentIndexRef.current = index;
        drawFrameRef.current(index);
      },
    }));

    useEffect(() => {
      let loadedCount = 0;

      const images = frameUrls.map((url, index) => {
        const image = new window.Image();
        image.src = url;
        image.onload = () => {
          loadedCount += 1;
          if (index === 0) drawFrameRef.current(0);
          if (loadedCount === frameUrls.length) onReady?.();
        };

        return image;
      });

      imagesRef.current = images;
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [frameUrls]);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return undefined;

      const handleResize = () => {
        const parent = canvas.parentElement;
        if (!parent) return;

        const dpr = window.devicePixelRatio || 1;
        canvas.width = parent.clientWidth * dpr;
        canvas.height = parent.clientHeight * dpr;
        drawFrameRef.current(currentIndexRef.current);
      };

      handleResize();
      window.addEventListener('resize', handleResize);

      return () => window.removeEventListener('resize', handleResize);
    }, []);

    return <canvas ref={canvasRef} className={className} />;
  },
);

HeroFrameSequence.displayName = 'HeroFrameSequence';

export default HeroFrameSequence;
