import { motion } from "framer-motion";
import { Shield, Sparkles, AlignJustify, Sun, Layers, Heart } from "lucide-react";
import { Link } from "wouter";
import { RevealOnScroll } from "./RevealOnScroll";

const services = [
  {
    icon: Shield,
    title: "General Dentistry",
    description: "Comprehensive check-ups, cleanings, and preventive care to keep your smile healthy for life.",
  },
  {
    icon: Sparkles,
    title: "Cosmetic Dentistry",
    description: "Transform your smile with veneers, bonding, and precision smile design by expert clinicians.",
  },
  {
    icon: AlignJustify,
    title: "Orthodontics",
    description: "Discreet braces and clear aligners that create perfectly aligned, confident smiles.",
  },
  {
    icon: Sun,
    title: "Teeth Whitening",
    description: "Professional-grade whitening treatments that deliver dramatic, lasting results safely.",
  },
  {
    icon: Layers,
    title: "Dental Implants",
    description: "Permanent, natural-looking tooth replacements that restore full function and aesthetics.",
  },
  {
    icon: Heart,
    title: "Emergency Care",
    description: "Same-day appointments for urgent dental concerns — we're here when you need us most.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

interface ServicesGridProps {
  limit?: number;
}

export function ServicesGrid({ limit }: ServicesGridProps) {
  const displayedServices = limit ? services.slice(0, limit) : services;

  return (
    <div
      data-testid="services-grid"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {displayedServices.map((service, i) => {
        const Icon = service.icon;
        return (
          <motion.div
            key={service.title}
            data-testid={`service-card-${i}`}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group relative bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/15 transition-colors">
              <Icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 font-serif">{service.title}</h3>
            <p className="text-slate-500 leading-relaxed text-sm mb-5">{service.description}</p>
            <Link href="/services" className="inline-flex items-center text-sm font-semibold text-primary hover:underline">
              Learn More
              <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
