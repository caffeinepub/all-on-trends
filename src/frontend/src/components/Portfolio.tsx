import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const cases = [
  {
    title: "E-Commerce Brand",
    category: "SEO + Paid Ads",
    duration: "6 months",
    stats: [
      { label: "Organic Traffic", before: "+12%", after: "+320%" },
      { label: "Revenue Growth", before: "+8%", after: "+185%" },
    ],
    color: "from-purple-500/20 to-violet-500/20",
    glow: "oklch(0.63 0.28 295 / 20%)",
    border: "border-purple-500/30",
  },
  {
    title: "SaaS Startup",
    category: "Lead Gen + Content",
    duration: "4 months",
    stats: [
      { label: "Qualified Leads", before: "+45%", after: "+450%" },
      { label: "Customer Acq. Cost", before: "High", after: "-60%" },
    ],
    color: "from-blue-500/20 to-cyan-500/20",
    glow: "oklch(0.62 0.22 250 / 20%)",
    border: "border-blue-500/30",
  },
  {
    title: "Local Business",
    category: "Social Media + Branding",
    duration: "3 months",
    stats: [
      { label: "Social Reach", before: "+85%", after: "+800%" },
      { label: "Conversions", before: "+30%", after: "+240%" },
    ],
    color: "from-fuchsia-500/20 to-pink-500/20",
    glow: "oklch(0.65 0.28 320 / 20%)",
    border: "border-fuchsia-500/30",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-purple-400 mb-4">
            Proven Track Record
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Our <span className="gradient-text">Results</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Real transformations, real numbers. See what we've achieved for our
            clients.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`glass-card rounded-2xl p-6 card-hover border ${item.border} relative overflow-hidden`}
              data-ocid={`portfolio.item.${i + 1}`}
            >
              {/* Gradient bg */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-50`}
              />

              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">
                      {item.title}
                    </h3>
                    <span className="text-xs text-white/50 font-medium">
                      {item.category} · {item.duration}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-white/30 flex-shrink-0 mt-1"
                  />
                </div>

                <div className="space-y-4 mt-6">
                  {item.stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="text-xs text-white/50 mb-2 font-medium">
                        {stat.label}
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="glass rounded-lg px-3 py-2 text-sm text-white/30 line-through flex-1 text-center">
                          Before: {stat.before}
                        </div>
                        <span className="text-white/30">→</span>
                        <div
                          className="rounded-lg px-3 py-2 text-sm font-bold text-white flex-1 text-center"
                          style={{
                            background: `linear-gradient(135deg, ${item.glow}, ${item.glow})`,
                            boxShadow: `0 0 15px ${item.glow}`,
                          }}
                        >
                          After: {stat.after}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
