import { useEffect, useRef, type ReactNode } from "react";
import {
  animate,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { EASE } from "./motion-utils";


/** Fade-and-rise on first scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/**
 * Counts a metric such as "95%", "~90%", "20+" or "10,000+" up from zero
 * once it scrolls into view. Prefix and suffix stay fixed, so the layout
 * does not jump. Users who prefer reduced motion see the final value.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  // The server-rendered HTML always holds the real value, so crawlers and
  // no-JS readers see "95%", not "0%". After hydration, a metric that is
  // still below the fold is reset to zero and counts up when it arrives.
  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!el || !match || reduce) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // already visible: leave it
    const [, prefix, num, suffix] = match;
    const target = Number(num.replace(/,/g, ""));
    const decimals = num.includes(".") ? num.split(".")[1].length : 0;
    const grouped = num.includes(",");
    const render = (v: number) => {
      const n = decimals ? v.toFixed(decimals) : Math.round(v).toString();
      el.textContent = `${prefix}${grouped ? Number(n).toLocaleString("en-US") : n}${suffix}`;
    };
    render(0);
    let controls: ReturnType<typeof animate> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        controls = animate(0, target, { duration: 1.4, ease: EASE, onUpdate: render });
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      controls?.stop();
      el.textContent = value;
    };
  }, [value, reduce]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

/** Thin reading-progress bar pinned to the top edge. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}
