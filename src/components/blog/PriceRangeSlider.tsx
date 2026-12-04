'use client';

import React, { useRef, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface PriceRangeSliderProps {
  min: number;
  max: number;
  minValue: number;
  maxValue: number;
  onMinChange: (value: number) => void;
  onMaxChange: (value: number) => void;
}

export function PriceRangeSlider({
  min,
  max,
  minValue,
  maxValue,
  onMinChange,
  onMaxChange,
}: PriceRangeSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeThumb, setActiveThumb] = useState<'min' | 'max' | null>(null);

  const safeMax = Math.max(max, min + 1);
  const clampedMin = Math.min(Math.max(minValue, min), safeMax);
  const clampedMax = Math.max(Math.min(maxValue, safeMax), clampedMin);

  const minPercent = ((clampedMin - min) / (safeMax - min)) * 100;
  const maxPercent = ((clampedMax - min) / (safeMax - min)) * 100;

  const getValueFromClientX = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) return min;
      const rect = track.getBoundingClientRect();
      if (rect.width <= 0) return min;
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      return Math.round(min + ratio * (safeMax - min));
    },
    [min, safeMax]
  );

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Ignore if user clicked directly on a thumb button
    if ((e.target as HTMLElement).dataset.thumb) return;
    const clickedVal = getValueFromClientX(e.clientX);
    const distToMin = Math.abs(clickedVal - clampedMin);
    const distToMax = Math.abs(clickedVal - clampedMax);

    if (distToMin <= distToMax) {
      onMinChange(Math.min(clickedVal, clampedMax));
    } else {
      onMaxChange(Math.max(clickedVal, clampedMin));
    }
  };

  const startThumbDrag = (thumb: 'min' | 'max') => (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setActiveThumb(thumb);
  };

  const handleThumbMove = (thumb: 'min' | 'max') => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (activeThumb !== thumb) return;
    const val = getValueFromClientX(e.clientX);
    if (thumb === 'min') {
      onMinChange(Math.min(val, clampedMax));
    } else {
      onMaxChange(Math.max(val, clampedMin));
    }
  };

  const endThumbDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setActiveThumb(null);
  };

  const handleKeyDown = (thumb: 'min' | 'max') => (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const step = Math.max(1, Math.round((safeMax - min) / 100));
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (thumb === 'min') {
        onMinChange(Math.max(min, clampedMin - step));
      } else {
        onMaxChange(Math.max(clampedMin, clampedMax - step));
      }
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (thumb === 'min') {
        onMinChange(Math.min(clampedMax, clampedMin + step));
      } else {
        onMaxChange(Math.min(safeMax, clampedMax + step));
      }
    }
  };

  return (
    <div dir="ltr" className="pt-2 pb-1 select-none">
      {/* Interactive Track Area */}
      <div
        ref={trackRef}
        onPointerDown={handleTrackPointerDown}
        className="relative h-7 flex items-center cursor-pointer touch-none"
      >
        {/* Base Track */}
        <div className="w-full h-1.5 rounded-full bg-slate-200/90 overflow-hidden" />

        {/* Active Selected Fill */}
        <div
          className="absolute h-1.5 rounded-full bg-gradient-to-r from-primary to-emerald-600 transition-[left,width] duration-75"
          style={{
            left: `${minPercent}%`,
            width: `${Math.max(0, maxPercent - minPercent)}%`,
          }}
        />

        {/* Min Handle */}
        <button
          type="button"
          role="slider"
          data-thumb="min"
          aria-label="Minimum price"
          aria-valuemin={min}
          aria-valuemax={clampedMax}
          aria-valuenow={clampedMin}
          onPointerDown={startThumbDrag('min')}
          onPointerMove={handleThumbMove('min')}
          onPointerUp={endThumbDrag}
          onPointerCancel={endThumbDrag}
          onKeyDown={handleKeyDown('min')}
          style={{ left: `${minPercent}%` }}
          className={cn(
            'absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border-[2.5px] border-primary shadow-md flex items-center justify-center cursor-grab active:cursor-grabbing transition-transform duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/25',
            activeThumb === 'min'
              ? 'scale-115 ring-4 ring-primary/20 z-30'
              : 'hover:scale-110 hover:ring-4 hover:ring-primary/15 z-20',
            minPercent > 90 && activeThumb !== 'max' && 'z-30'
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary pointer-events-none" />
        </button>

        {/* Max Handle */}
        <button
          type="button"
          role="slider"
          data-thumb="max"
          aria-label="Maximum price"
          aria-valuemin={clampedMin}
          aria-valuemax={safeMax}
          aria-valuenow={clampedMax}
          onPointerDown={startThumbDrag('max')}
          onPointerMove={handleThumbMove('max')}
          onPointerUp={endThumbDrag}
          onPointerCancel={endThumbDrag}
          onKeyDown={handleKeyDown('max')}
          style={{ left: `${maxPercent}%` }}
          className={cn(
            'absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border-[2.5px] border-primary shadow-md flex items-center justify-center cursor-grab active:cursor-grabbing transition-transform duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/25',
            activeThumb === 'max'
              ? 'scale-115 ring-4 ring-primary/20 z-30'
              : 'hover:scale-110 hover:ring-4 hover:ring-primary/15 z-20'
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary pointer-events-none" />
        </button>
      </div>

      {/* Subtle Min / Max Scale Labels */}
      <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 tabular-nums mt-1 px-0.5">
        <span>${min}</span>
        <span>${safeMax}</span>
      </div>
    </div>
  );
}
