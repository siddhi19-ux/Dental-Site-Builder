import { Cpu, Heart, Clock3, BadgeCheck } from "lucide-react";
import { RevealOnScroll } from "./RevealOnScroll";

const reasons = [
  {
    icon: Cpu,
    title: "Advanced Technology",
    description: "We invest in the latest dental technology — digital X-rays, 3D scanning, and laser treatments — for more precise, comfortable care.",
  },
  {
    icon: Heart,
    title: "Gentle & Caring",
    description: "Our team treats every patient like family. We take time to listen, explain, and ensure you feel completely at ease throughout your visit.",
  },
  {
    icon: Clock3,
    title: "Flexible Hours",
    description: "Early mornings, evenings, and weekends — we fit around your schedule so dental care never disrupts your life.",
  },
  {
    icon: BadgeCheck,
    title: "Insurance Accepted",
    description: "We work with all major insurance providers and offer transparent, flexible payment plans so cost is never a barrier to a healthy smile.",
  },
];

export function WhyChooseUs() {
  return (
    <section data-testid="why-choose-us" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-widest mb-3">
              Why SmileCraft
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 font-serif mb-4">
              The Difference You Can Feel
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              We combine clinical excellence with genuine compassion — because your experience matters as much as your results.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <RevealOnScroll key={reason.title} delay={i * 0.1}>
                <div className="flex gap-6 p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-serif mb-2">{reason.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
