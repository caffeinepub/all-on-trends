import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitMessage } from "../hooks/useQueries";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const { mutateAsync, isPending } = useSubmitMessage();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await mutateAsync(form);
      toast.success("Message sent! We'll get back to you shortly. 🚀");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.63 0.28 295 / 40%), transparent)",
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
            Let's Connect
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Get <span className="gradient-text">In Touch</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Ready to grow your brand? Let's talk about your goals and create a
            strategy that delivers results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-3xl p-8 space-y-5"
              data-ocid="contact.panel"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-white/70 mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-purple-500/50 text-white placeholder:text-white/30 text-sm outline-none transition-all bg-transparent focus:ring-1 focus:ring-purple-500/30"
                    data-ocid="contact.input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-white/70 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-purple-500/50 text-white placeholder:text-white/30 text-sm outline-none transition-all bg-transparent focus:ring-1 focus:ring-purple-500/30"
                    data-ocid="contact.input"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-medium text-white/70 mb-2"
                >
                  Phone
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-purple-500/50 text-white placeholder:text-white/30 text-sm outline-none transition-all bg-transparent focus:ring-1 focus:ring-purple-500/30"
                  data-ocid="contact.input"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-white/70 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-purple-500/50 text-white placeholder:text-white/30 text-sm outline-none transition-all bg-transparent resize-none focus:ring-1 focus:ring-purple-500/30"
                  data-ocid="contact.textarea"
                />
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full btn-gradient text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                data-ocid="contact.submit_button"
              >
                {isPending ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <div className="glass-card rounded-3xl p-8 space-y-6">
              <h3 className="text-xl font-bold text-white">
                Contact Information
              </h3>

              <a
                href="mailto:ALLONTRENDS@GMAIL.COM"
                className="flex items-center gap-4 group"
                data-ocid="contact.link"
              >
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0 glow-purple">
                  <Mail size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-white/50 text-xs font-medium mb-0.5">
                    Email
                  </div>
                  <div className="text-white font-semibold group-hover:text-purple-400 transition-colors">
                    ALLONTRENDS@GMAIL.COM
                  </div>
                </div>
              </a>

              <a
                href="tel:+918384062355"
                className="flex items-center gap-4 group"
                data-ocid="contact.link"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0 glow-blue">
                  <Phone size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-white/50 text-xs font-medium mb-0.5">
                    Phone
                  </div>
                  <div className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                    +91 8384062355
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-white/50 text-xs font-medium mb-0.5">
                    Location
                  </div>
                  <div className="text-white font-semibold">India 🇮🇳</div>
                </div>
              </div>

              <a
                href="https://wa.me/918384062355"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 w-full justify-center py-3 rounded-xl border border-green-500/40 text-green-400 hover:bg-green-500/10 transition-all text-sm font-semibold"
                data-ocid="contact.primary_button"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                  aria-hidden="true"
                  role="img"
                  aria-label="WhatsApp"
                >
                  <title>WhatsApp</title>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>

            {/* Map */}
            <div className="glass-card rounded-3xl overflow-hidden h-56">
              <iframe
                src="https://maps.google.com/maps?q=India&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Find Us"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
