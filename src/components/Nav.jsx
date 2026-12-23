import React, { useEffect, useRef } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { LuSparkles } from 'react-icons/lu';

const LEAD_SPRING = { type: 'spring', stiffness: 380, damping: 32 };
const TAIL_SPRING = { type: 'spring', stiffness: 130, damping: 20 };

// The highlight is two pills on springs of different speeds, joined by a neck.
// The goo filter melts them together, so the highlight stretches between tabs.
const LiquidHighlight = ({ activeId, itemRefs }) => {
  const reduceMotion = useReducedMotion();
  const placed = useRef(false);
  const leadX = useMotionValue(0);
  const leadWidth = useMotionValue(0);
  const tailX = useMotionValue(0);
  const tailWidth = useMotionValue(0);

  const neckX = useTransform([leadX, tailX], ([a, b]) => Math.min(a, b) + 14);
  const neckWidth = useTransform([leadX, leadWidth, tailX, tailWidth], ([a, aw, b, bw]) =>
    Math.max(0, Math.max(a + aw, b + bw) - Math.min(a, b) - 28)
  );
  const neckScale = useTransform([leadX, tailX], ([a, b]) => Math.max(0.3, 1 - Math.abs(a - b) / 130));
  const tailScale = useTransform([leadX, tailX], ([a, b]) => Math.max(0.6, 1 - Math.abs(a - b) / 260));

  // Not a layout effect: the tab refs attach after this component's layout effects run.
  useEffect(() => {
    const item = itemRefs.current[activeId];
    if (!item) return undefined;

    const x = item.offsetLeft;
    const width = item.offsetWidth;

    if (!placed.current || reduceMotion) {
      placed.current = true;
      leadX.set(x);
      tailX.set(x);
      leadWidth.set(width);
      tailWidth.set(width);
      return undefined;
    }

    const running = [
      animate(leadX, x, LEAD_SPRING),
      animate(leadWidth, width, LEAD_SPRING),
      animate(tailX, x, TAIL_SPRING),
      animate(tailWidth, width, TAIL_SPRING),
    ];
    return () => running.forEach((animation) => animation.stop());
  }, [activeId, itemRefs, reduceMotion, leadX, leadWidth, tailX, tailWidth]);

  // Tab sizes change when the web font loads or a breakpoint is crossed.
  useEffect(() => {
    const item = itemRefs.current[activeId];
    if (!item || typeof ResizeObserver === 'undefined') return undefined;

    let lastWidth = item.offsetWidth;
    let lastX = item.offsetLeft;
    const observer = new ResizeObserver(() => {
      if (item.offsetWidth === lastWidth && item.offsetLeft === lastX) return;
      lastWidth = item.offsetWidth;
      lastX = item.offsetLeft;
      [leadX, tailX].forEach((value) => value.set(lastX));
      [leadWidth, tailWidth].forEach((value) => value.set(lastWidth));
    });
    Object.values(itemRefs.current).forEach((element) => element && observer.observe(element));
    return () => observer.disconnect();
  }, [activeId, itemRefs, leadX, leadWidth, tailX, tailWidth]);

  return (
    <>
      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="nav-goo" x="-20%" y="-60%" width="140%" height="220%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
          </filter>
        </defs>
      </svg>
      <div className="nav-goo" aria-hidden="true">
        <motion.span className="nav-blob" style={{ x: tailX, width: tailWidth, scaleY: tailScale }} />
        <motion.span className="nav-blob" style={{ x: neckX, width: neckWidth, scaleY: neckScale }} />
        <motion.span className="nav-blob" style={{ x: leadX, width: leadWidth }} />
      </div>
    </>
  );
};

const Nav = ({ items, activeId }) => {
  const itemRefs = useRef({});

  return (
    <nav className="fixed left-0 right-0 top-4 z-50 px-4 sm:px-8 2xl:top-6 2xl:px-12">
      <div className="mx-auto w-full max-w-4xl 2xl:max-w-6xl">
        <motion.div className="nav-crazy-shell" whileHover={{ y: -1 }} transition={{ duration: 0.2 }}>
          <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 text-[var(--accent)] opacity-70 sm:block">
            <LuSparkles size={18} />
          </div>
          <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 text-[var(--accent)] opacity-70 sm:block">
            <LuSparkles size={18} />
          </div>

          <div className="flex justify-center p-3 sm:p-4 2xl:p-5">
            <div className="relative flex items-center gap-1 sm:gap-6 2xl:gap-9">
              <LiquidHighlight activeId={activeId} itemRefs={itemRefs} />
              {items.map(({ id, label }) => (
                <a
                  key={id}
                  ref={(element) => {
                    itemRefs.current[id] = element;
                  }}
                  href={`#${id}`}
                  aria-current={activeId === id ? 'page' : undefined}
                  className={`nav-crazy-item ${activeId === id ? 'active' : ''}`}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </nav>
  );
};

export default Nav;
