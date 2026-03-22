import {
  Briefcase,
  Building2,
  Code2,
  FileText,
  Palette,
  Receipt,
  Search,
  Share2,
  ShoppingCart,
  Stamp,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Share2,
    title: "Social Media Marketing",
    description:
      "Build a powerful social presence that engages your audience and drives brand loyalty across all major platforms.",
    color: "from-purple-500 to-pink-500",
    glow: "oklch(0.63 0.28 295 / 30%)",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description:
      "Dominate search rankings with our data-driven SEO strategies that bring organic traffic and real business growth.",
    color: "from-blue-500 to-cyan-500",
    glow: "oklch(0.62 0.22 250 / 30%)",
  },
  {
    icon: TrendingUp,
    title: "Paid Ads (Google & Meta)",
    description:
      "Maximize ROI with precision-targeted paid advertising campaigns that convert clicks into customers.",
    color: "from-violet-500 to-purple-500",
    glow: "oklch(0.55 0.25 295 / 30%)",
  },
  {
    icon: Code2,
    title: "Website Development",
    description:
      "Create stunning, high-performance websites that captivate visitors and convert them into loyal customers.",
    color: "from-indigo-500 to-blue-500",
    glow: "oklch(0.55 0.22 270 / 30%)",
  },
  {
    icon: Palette,
    title: "Branding & Content Creation",
    description:
      "Craft a compelling brand identity and content strategy that tells your story and resonates with your audience.",
    color: "from-fuchsia-500 to-pink-500",
    glow: "oklch(0.65 0.28 320 / 30%)",
  },
  {
    icon: Receipt,
    title: "GST Registration & Filing",
    description:
      "Hassle-free GST registration and regular filing services to keep your business fully compliant with tax regulations.",
    color: "from-emerald-500 to-teal-500",
    glow: "oklch(0.65 0.2 170 / 30%)",
  },
  {
    icon: FileText,
    title: "ITR Filing",
    description:
      "Accurate and timely Income Tax Return filing for individuals, freelancers, and businesses of all sizes.",
    color: "from-orange-500 to-amber-500",
    glow: "oklch(0.7 0.22 60 / 30%)",
  },
  {
    icon: Building2,
    title: "Company Registration",
    description:
      "From sole proprietorship to Pvt. Ltd., we handle end-to-end company incorporation quickly and correctly.",
    color: "from-sky-500 to-blue-500",
    glow: "oklch(0.65 0.2 230 / 30%)",
  },
  {
    icon: Stamp,
    title: "Logo / Trademark Registration",
    description:
      "Protect your brand identity with official trademark and logo registration to prevent unauthorized use.",
    color: "from-rose-500 to-pink-500",
    glow: "oklch(0.65 0.25 10 / 30%)",
  },
  {
    icon: ShoppingCart,
    title: "Ecom Seller Account Setup",
    description:
      "Get your seller accounts live on Amazon, Flipkart, Meesho, and more — fully verified and optimized to sell.",
    color: "from-lime-500 to-green-500",
    glow: "oklch(0.7 0.22 130 / 30%)",
  },
  {
    icon: Briefcase,
    title: "Business Consulting",
    description:
      "Strategic guidance to help you launch, scale, and sustain your business with expert advisory support.",
    color: "from-purple-400 to-indigo-500",
    glow: "oklch(0.6 0.22 280 / 30%)",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-5 blur-[120px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.63 0.28 295), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-purple-400 mb-4">
            What We Do
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            End-to-end digital marketing and business solutions tailored to
            accelerate your brand's growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.1 }}
                className="glass-card rounded-2xl p-6 card-hover cursor-default"
                data-ocid={`services.item.${i + 1}`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5`}
                  style={{ boxShadow: `0 0 20px ${service.glow}` }}
                >
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-white/55 text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-5 flex items-center text-purple-400 text-sm font-semibold group cursor-pointer">
                  Learn more
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
