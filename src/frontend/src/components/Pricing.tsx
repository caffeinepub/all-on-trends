import { Check } from "lucide-react";
import { motion } from "motion/react";

const plans = [
  {
    name: "Basic",
    price: "₹9,999",
    period: "/mo",
    description:
      "Perfect for small businesses getting started with digital marketing.",
    features: [
      "Social Media Management",
      "Basic SEO",
      "Monthly Report",
      "Email Support",
    ],
    popular: false,
    ctaLabel: "Get Started",
  },
  {
    name: "Growth",
    price: "₹24,999",
    period: "/mo",
    description:
      "For growing businesses that need comprehensive digital marketing.",
    features: [
      "Everything in Basic",
      "Paid Ads Management",
      "Content Creation",
      "Weekly Report",
      "Priority Support",
    ],
    popular: true,
    ctaLabel: "Get Started",
  },
  {
    name: "Premium",
    price: "₹49,999",
    period: "/mo",
    description:
      "The complete package for enterprises ready to dominate their market.",
    features: [
      "Everything in Growth",
      "Website Development",
      "Full Branding",
      "Daily Reports",
      "Dedicated Manager",
    ],
    popular: false,
    ctaLabel: "Get Started",
  },
];

export default function Pricing() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-24 relative">
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-10 blur-[100px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.62 0.22 250), transparent 70%)",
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
            Transparent Pricing
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Choose Your <span className="gradient-text">Plan</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Flexible plans designed to grow with your business. No hidden fees,
            no surprises.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex flex-col glass-card rounded-3xl p-8 border ${
                plan.popular
                  ? "border-purple-500/50 scale-105"
                  : "border-white/10"
              }`}
              style={
                plan.popular
                  ? { boxShadow: "0 0 60px oklch(0.63 0.28 295 / 25%)" }
                  : {}
              }
              data-ocid={`pricing.item.${i + 1}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="btn-gradient text-white text-xs font-bold px-5 py-1.5 rounded-full tracking-wide">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-1">
                  {plan.name}
                </h3>
                <p className="text-white/50 text-sm">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-5xl font-black text-white">
                  {plan.price}
                </span>
                <span className="text-white/50 text-lg">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-white/70 text-sm"
                  >
                    <div className="w-5 h-5 rounded-full gradient-bg flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-white" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={scrollToContact}
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  plan.popular
                    ? "btn-gradient text-white glow-purple"
                    : "glass border border-white/20 text-white hover:border-purple-500/50 hover:bg-white/5"
                }`}
                data-ocid={`pricing.primary_button.${i + 1}`}
              >
                {plan.ctaLabel}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
