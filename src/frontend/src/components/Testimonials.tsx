import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const stars = ["s1", "s2", "s3", "s4", "s5"];

const testimonials = [
  {
    text: "ALL ON TRENDS transformed our digital presence completely. Our sales doubled in just 3 months! Their team understood our vision and executed flawlessly.",
    name: "Rahul Sharma",
    title: "CEO, TechCo",
    initials: "RS",
    color: "from-purple-500 to-violet-500",
  },
  {
    text: "Best digital marketing agency we've ever worked with. Data-driven and incredibly creative. They delivered beyond our expectations with outstanding ROI.",
    name: "Priya Mehta",
    title: "Founder, StartupX",
    initials: "PM",
    color: "from-blue-500 to-cyan-500",
  },
  {
    text: "From zero to hero — our brand is now recognized everywhere thanks to their strategies. The team is responsive, professional, and truly results-oriented.",
    name: "Amit Verma",
    title: "Director, BrandCo",
    initials: "AV",
    color: "from-fuchsia-500 to-pink-500",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.63 0.28 295 / 40%), transparent)",
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-purple-400 mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="glass-card rounded-3xl p-8 lg:p-12 text-center"
              data-ocid={`testimonials.item.${current + 1}`}
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {stars.map((s) => (
                  <Star
                    key={s}
                    size={18}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              <blockquote className="text-white/80 text-lg lg:text-xl leading-relaxed mb-8 italic">
                "{t.text}"
              </blockquote>

              <div className="flex items-center justify-center gap-4">
                <div
                  className={`w-14 h-14 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}
                >
                  {t.initials}
                </div>
                <div className="text-left">
                  <div className="text-white font-bold">{t.name}</div>
                  <div className="text-white/50 text-sm">{t.title}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              type="button"
              onClick={prev}
              className="glass w-12 h-12 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:border-purple-500/50 transition-all border border-white/20"
              data-ocid="testimonials.secondary_button"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((item, idx) => (
                <button
                  type="button"
                  key={item.name}
                  onClick={() => {
                    setDirection(idx > current ? 1 : -1);
                    setCurrent(idx);
                  }}
                  className={`rounded-full transition-all duration-300 ${
                    idx === current
                      ? "w-8 h-2 gradient-bg"
                      : "w-2 h-2 bg-white/20 hover:bg-white/40"
                  }`}
                  data-ocid="testimonials.toggle"
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="glass w-12 h-12 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:border-purple-500/50 transition-all border border-white/20"
              data-ocid="testimonials.primary_button"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
