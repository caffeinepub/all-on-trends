import { Lightbulb, TrendingUp, Zap } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-purple-400 mb-4">
              Who We Are
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              About <span className="gradient-text">ALL ON TRENDS</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              We are a creative digital marketing agency driven by innovation,
              data, and trends. Our mission is to help startups and businesses
              grow faster by leveraging cutting-edge digital strategies that
              keep you ahead of the competition.
            </p>
            <p className="text-white/50 leading-relaxed mb-10">
              With over a decade of experience, our team of experts combines
              analytical precision with creative vision to deliver measurable
              results. We don't just follow trends — we set them.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Lightbulb, label: "Innovation" },
                { icon: TrendingUp, label: "Growth" },
                { icon: Zap, label: "Trends" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-purple-500/30 text-sm font-semibold text-white/80 hover:border-purple-500/60 hover:text-white transition-all duration-200"
                >
                  <Icon size={14} className="text-purple-400" />
                  {label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500/20 animate-[spin_20s_linear_infinite]" />
              {/* Inner glow card */}
              <div
                className="absolute inset-8 rounded-3xl glass-card flex items-center justify-center overflow-hidden"
                style={{ boxShadow: "0 0 80px oklch(0.63 0.28 295 / 20%)" }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, oklch(0.63 0.28 295 / 20%), transparent 60%), radial-gradient(circle at 70% 70%, oklch(0.62 0.22 250 / 20%), transparent 60%)",
                  }}
                />
                <div className="relative text-center p-8">
                  <img
                    src="/assets/uploads/1000036820-1.png"
                    alt="ALL ON TRENDS"
                    className="h-24 w-auto mx-auto mb-4 object-contain drop-shadow-2xl"
                  />
                  <div className="text-2xl font-black gradient-text">
                    ALL ON TRENDS
                  </div>
                  <div className="text-white/50 text-sm mt-1">
                    Digital Excellence
                  </div>
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 right-8 glass px-4 py-2 rounded-full text-xs font-semibold text-purple-300 border border-purple-500/30 animate-float">
                10+ Years
              </div>
              <div
                className="absolute -bottom-4 left-8 glass px-4 py-2 rounded-full text-xs font-semibold text-blue-300 border border-blue-500/30 animate-float"
                style={{ animationDelay: "1s" }}
              >
                500+ Clients
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
