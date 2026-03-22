import { BarChart3, Heart, Lightbulb, Rocket } from "lucide-react";
import { motion } from "motion/react";

const reasons = [
  {
    icon: BarChart3,
    title: "Data-Driven Results",
    description:
      "Every strategy is backed by deep analytics and performance data. We measure what matters and optimize relentlessly to maximize your ROI.",
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20",
  },
  {
    icon: Lightbulb,
    title: "Creative Strategies",
    description:
      "We blend creativity with strategy to craft campaigns that break through the noise and create lasting impressions on your target audience.",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: Rocket,
    title: "Fast Growth",
    description:
      "Our proven frameworks deliver rapid, scalable growth. We identify quick wins while building sustainable long-term momentum for your brand.",
    color: "text-violet-400",
    bg: "bg-violet-500/10 border-violet-500/20",
  },
  {
    icon: Heart,
    title: "Client-Focused Approach",
    description:
      "Your success is our success. We treat every client as a partner, with dedicated support, transparent reporting, and unwavering commitment.",
    color: "text-pink-400",
    bg: "bg-pink-500/10 border-pink-500/20",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-purple-400 mb-4">
            Our Edge
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Why <span className="gradient-text">Choose Us</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            We combine the best of creativity, technology, and strategy to
            deliver results that matter.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card rounded-2xl p-8 card-hover flex gap-6"
                data-ocid={`why-us.item.${i + 1}`}
              >
                <div
                  className={`flex-shrink-0 w-14 h-14 rounded-2xl ${item.bg} border flex items-center justify-center`}
                >
                  <Icon size={24} className={item.color} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-white/55 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
