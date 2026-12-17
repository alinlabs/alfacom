import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface MobileSlideItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface MobileViewPagerProps {
  slides: MobileSlideItem[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
}

function isInteractiveControlTarget(target: EventTarget | null, dx: number): boolean {
  if (!(target instanceof Element)) return false;

  // Allow panning the real Leaflet map, scrubbing range sliders, or typing in inputs without hijacking into slide swipe
  if (
    target.closest(
      '.leaflet-container, input, textarea, select, [data-no-swipe="true"]'
    )
  ) {
    return true;
  }

  // If the user is touching inside a horizontally scrollable table that actually overflows, let the table scroll first
  let node: Element | null = target;
  while (node) {
    if (node instanceof HTMLElement && node.scrollWidth > node.clientWidth + 4) {
      const style = window.getComputedStyle(node);
      if (style.overflowX === 'auto' || style.overflowX === 'scroll') {
        const canScrollLeft = node.scrollLeft > 1;
        const canScrollRight = node.scrollLeft + node.clientWidth < node.scrollWidth - 1;
        if ((dx < 0 && canScrollRight) || (dx > 0 && canScrollLeft) || dx === 0) {
          return true;
        }
      }
    }
    node = node.parentElement;
  }

  return false;
}

export const MobileViewPager: React.FC<MobileViewPagerProps> = ({
  slides,
  activeIndex,
  onChangeIndex,
}) => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const activeIndexRef = useRef(activeIndex);
  const onChangeRef = useRef(onChangeIndex);
  const slideCountRef = useRef(slides.length);

  activeIndexRef.current = activeIndex;
  onChangeRef.current = onChangeIndex;
  slideCountRef.current = slides.length;

  const [dragOffsetPx, setDragOffsetPx] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const dragStateRef = useRef<{
    active: boolean;
    mode: 'touch' | 'mouse' | null;
    axis: 'pending' | 'x' | 'y';
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    currentDx: number;
    targetEl: EventTarget | null;
  }>({
    active: false,
    mode: null,
    axis: 'pending',
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    currentDx: 0,
    targetEl: null,
  });

  const suppressClickUntilRef = useRef<number>(0);

  const clampIndex = useCallback(
    (idx: number) => Math.max(0, Math.min(slides.length - 1, idx)),
    [slides.length]
  );

  const finishGesture = useCallback(() => {
    const st = dragStateRef.current;
    if (!st.active) return;

    const wasHorizontal = st.axis === 'x';
    const dx = st.currentDx;
    const velocity = st.velocityX;
    const containerWidth = viewportRef.current?.clientWidth || 360;
    const thresholdPx = Math.min(88, containerWidth * 0.22);

    st.active = false;
    st.mode = null;
    st.axis = 'pending';
    st.currentDx = 0;

    setIsDragging(false);
    setDragOffsetPx(0);

    if (!wasHorizontal) return;

    if (Math.abs(dx) > 10) {
      suppressClickUntilRef.current = Date.now() + 260;
    }

    const curr = activeIndexRef.current;
    const maxIdx = slideCountRef.current - 1;

    if ((dx < -thresholdPx || (dx < -22 && velocity < -0.32)) && curr < maxIdx) {
      onChangeRef.current(curr + 1);
    } else if ((dx > thresholdPx || (dx > 22 && velocity > 0.32)) && curr > 0) {
      onChangeRef.current(curr - 1);
    }
  }, []);

  const applyRubberBand = useCallback((rawDx: number): number => {
    const curr = activeIndexRef.current;
    const maxIdx = slideCountRef.current - 1;
    if ((curr === 0 && rawDx > 0) || (curr === maxIdx && rawDx < 0)) {
      return rawDx * 0.26;
    }
    return rawDx;
  }, []);

  // Touch events (non-passive touchmove so horizontal ViewPager slides smoothly without vertical drift)
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      if (isInteractiveControlTarget(e.target, 0)) return;

      const now = performance.now();
      dragStateRef.current = {
        active: true,
        mode: 'touch',
        axis: 'pending',
        startX: touch.clientX,
        startY: touch.clientY,
        lastX: touch.clientX,
        lastTime: now,
        velocityX: 0,
        currentDx: 0,
        targetEl: e.target,
      };
    };

    const onTouchMove = (e: TouchEvent) => {
      const st = dragStateRef.current;
      if (!st.active || st.mode !== 'touch' || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const rawDx = touch.clientX - st.startX;
      const rawDy = touch.clientY - st.startY;

      if (st.axis === 'pending') {
        if (Math.abs(rawDx) < 7 && Math.abs(rawDy) < 7) return;
        if (Math.abs(rawDx) > Math.abs(rawDy) * 1.1) {
          if (isInteractiveControlTarget(st.targetEl, rawDx)) {
            st.active = false;
            return;
          }
          st.axis = 'x';
          setIsDragging(true);
        } else {
          st.axis = 'y';
          st.active = false;
          return;
        }
      }

      if (st.axis === 'x') {
        if (e.cancelable) e.preventDefault();
        const now = performance.now();
        const dt = Math.max(8, now - st.lastTime);
        st.velocityX = (touch.clientX - st.lastX) / dt;
        st.lastX = touch.clientX;
        st.lastTime = now;
        st.currentDx = rawDx;
        setDragOffsetPx(applyRubberBand(rawDx));
      }
    };

    const onTouchEnd = () => {
      if (dragStateRef.current.mode === 'touch') {
        finishGesture();
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [applyRubberBand, finishGesture]);

  // Mouse drag support for touchless/pointer trackpad or desktop mobile emulation
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const st = dragStateRef.current;
      if (!st.active || st.mode !== 'mouse') return;

      const rawDx = e.clientX - st.startX;
      const rawDy = e.clientY - st.startY;

      if (st.axis === 'pending') {
        if (Math.abs(rawDx) < 7 && Math.abs(rawDy) < 7) return;
        if (Math.abs(rawDx) > Math.abs(rawDy) * 1.1) {
          if (isInteractiveControlTarget(st.targetEl, rawDx)) {
            st.active = false;
            return;
          }
          st.axis = 'x';
          setIsDragging(true);
        } else {
          st.axis = 'y';
          st.active = false;
          return;
        }
      }

      if (st.axis === 'x') {
        e.preventDefault();
        const now = performance.now();
        const dt = Math.max(8, now - st.lastTime);
        st.velocityX = (e.clientX - st.lastX) / dt;
        st.lastX = e.clientX;
        st.lastTime = now;
        st.currentDx = rawDx;
        setDragOffsetPx(applyRubberBand(rawDx));
      }
    };

    const onMouseUp = () => {
      if (dragStateRef.current.mode === 'mouse') {
        finishGesture();
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [applyRubberBand, finishGesture]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if (isInteractiveControlTarget(e.target, 0)) return;

    const now = performance.now();
    dragStateRef.current = {
      active: true,
      mode: 'mouse',
      axis: 'pending',
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: now,
      velocityX: 0,
      currentDx: 0,
      targetEl: e.target,
    };
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (Date.now() < suppressClickUntilRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const isFirst = activeIndex <= 0;
  const isLast = activeIndex >= slides.length - 1;

  return (
    <div
      data-testid="mobile-viewpager"
      className="flex-1 min-h-0 flex flex-col overflow-hidden bg-white select-none"
    >
      {/* Interactive Swipe Viewport */}
      <div
        ref={viewportRef}
        data-testid="mobile-viewpager-track-viewport"
        onMouseDown={handleMouseDown}
        onClickCapture={handleClickCapture}
        className="relative flex-1 min-h-0 overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
      >
        <div
          data-testid="mobile-viewpager-track"
          className="flex h-full w-full will-change-transform"
          style={{
            transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
            transition: isDragging ? 'none' : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              data-testid={`mobile-slide-${slide.id}`}
              aria-hidden={idx !== activeIndex}
              className="w-full h-full shrink-0 overflow-y-auto overflow-x-hidden overscroll-y-contain proposal-scrollbar select-text"
            >
              {slide.content}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Slide Indicator with Single Number + Bullets + Edge Chevrons */}
      <div
        data-testid="mobile-pager-indicator-bar"
        className="no-print shrink-0 bg-white/95 backdrop-blur-xs border-t border-slate-200 px-3 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-2"
      >
        <button
          type="button"
          data-testid="mobile-prev-btn"
          aria-label="Slide sebelumnya"
          disabled={isFirst}
          onClick={() => onChangeIndex(clampIndex(activeIndex - 1))}
          className="w-9 h-9 rounded-md flex items-center justify-center text-slate-600 hover:text-[#0167D2] hover:bg-blue-50/70 disabled:text-slate-300 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-default shrink-0"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center justify-center gap-1 min-w-0">
          <span
            data-testid="mobile-slide-number"
            className="text-[11px] font-bold text-[#0167D2] tabular-nums leading-none"
          >
            {activeIndex + 1}
          </span>

          <div
            role="tablist"
            aria-label="Indikator slide proposal"
            data-testid="mobile-slide-bullets"
            className="flex items-center justify-center gap-0.5"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${idx + 1}: ${slide.label}`}
                  data-testid={`mobile-bullet-${idx}`}
                  onClick={() => onChangeIndex(idx)}
                  className="p-1.5 flex items-center justify-center cursor-pointer focus:outline-none"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-5 bg-[#0167D2]'
                        : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          data-testid="mobile-next-btn"
          aria-label="Slide berikutnya"
          disabled={isLast}
          onClick={() => onChangeIndex(clampIndex(activeIndex + 1))}
          className="w-9 h-9 rounded-md flex items-center justify-center text-slate-600 hover:text-[#0167D2] hover:bg-blue-50/70 disabled:text-slate-300 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-default shrink-0"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
