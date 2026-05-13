import { ServicesGrid } from "@/components/ServicesGrid";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { CtaStrip } from "@/components/CtaStrip";
import { motion } from "framer-motion";

export default function Services() {
  return (
    <main className="pt-20">
      {/* Page Hero */}
      <section className="relative py-24 bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] bg-primary/8 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-widest mb-4">
              Our Services
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 font-serif mb-5">
              Every Smile Deserves <span className="text-primary italic">Exceptional</span> Care
            </h1>
            <p className="text-slate-500 text-xl max-w-2xl mx-auto leading-relaxed">
              From your first check-up to a complete smile transformation, our team of specialists provides world-class dental care tailored to your needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ServicesGrid />
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <RevealOnScroll>
            <div className="text-center mb-16">
              <span className="inline-block text-sm font-semibold text-primary uppercase tracking-widest mb-3">
                How It Works
              </span>
              <h2 className="text-4xl font-bold text-slate-900 font-serif mb-4">
                Your Journey to a Better Smile
              </h2>
            </div>
          </RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { step: "01", title: "Book Online", desc: "Choose your service and preferred time in under 2 minutes." },
              { step: "02", title: "Consultation", desc: "Meet your dentist, discuss your goals, and build a care plan." },
              { step: "03", title: "Treatment", desc: "Receive expert care in our state-of-the-art facilities." },
              { step: "04", title: "Your New Smile", desc: "Leave feeling confident and cared for. We're here for follow-ups." },
            ].map((item, i) => (
              <RevealOnScroll key={item.step} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary font-bold text-lg font-serif">{item.step}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg font-serif mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip />
    </main>
  );
}
