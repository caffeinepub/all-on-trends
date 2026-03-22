import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 500, suffix: "+", label: "Clients Served" },
  { value: 98, suffix: "%", label: "Satisfaction Rate" },
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 1200, suffix: "+", label: "Projects Delivered" },
];

function CounterItem({
  value,
  suffix,
  label,
  start,
}: { value: number; suffix: string; label: string; start: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let current = 0;
    const duration = 2000;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = value / steps;

    const timer = setInterval(() => {
      current = Math.min(current + increment, value);
      setCount(Math.floor(current));
      if (current >= value) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [start, value]);

  return (
    <div className="text-center px-6">
      <div className="text-4xl lg:text-5xl font-black gradient-text mb-2">
        {count}
        {suffix}
      </div>
      <div className="text-white/60 text-sm font-medium tracking-wide">
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.4 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats" ref={ref} className="py-16 relative">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-3xl py-12 px-6 relative overflow-hidden"
        >
          {/* Glow effect */}
          <div
            className="absolute inset-0 rounded-3xl"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.63 0.28 295 / 5%), oklch(0.62 0.22 250 / 5%))",
            }}
          />
          <div
            className="absolute -top-px left-1/2 -translate-x-1/2 w-1/2 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.63 0.28 295 / 60%), transparent)",
            }}
          />

          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x-0 lg:divide-x divide-white/10">
            {stats.map((stat) => (
              <CounterItem
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                start={started}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
