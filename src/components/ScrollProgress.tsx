import { m, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  return <m.div aria-hidden="true" className="no-print fixed inset-x-0 top-0 z-[70] h-px origin-left bg-inverted" style={{ scaleX }} />;
}
