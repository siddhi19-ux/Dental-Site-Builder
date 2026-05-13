import { Star } from "lucide-react";
import { RevealOnScroll } from "./RevealOnScroll";

const testimonials = [
  { name: "Sarah M.", initials: "SM", rating: 5, text: "SmileCraft transformed my confidence. The team was incredibly gentle and the results exceeded every expectation I had." },
  { name: "James T.", initials: "JT", rating: 5, text: "After years of dental anxiety, I finally found a place where I feel safe. The staff here are extraordinary human beings." },
  { name: "Priya R.", initials: "PR", rating: 5, text: "The whitening treatment gave me results in one session that years of over-the-counter products never could. Stunning." },
  { name: "Michael B.", initials: "MB", rating: 5, text: "Got my implant here and it looks completely natural. The procedure was painless and the follow-up care was exceptional." },
  { name: "Emily K.", initials: "EK", rating: 5, text: "From booking to the final appointment, everything was seamless. The clinic itself feels like a five-star hotel." },
  { name: "David L.", initials: "DL", rating: 5, text: "My kids actually look forward to their check-ups now. That says everything about how warm and welcoming this team is." },
  { name: "Anna C.", initials: "AC", rating: 5, text: "The Invisalign treatment here was a game changer. Clear guidance throughout and the results are absolutely perfect." },
  { name: "Robert H.", initials: "RH", rating: 5, text: "Best dental experience of my life. Professional, precise, and genuinely caring. I won't go anywhere else." },
];

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="shrink-0 w-80 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mx-3">
      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-slate-600 text-sm leading-relaxed mb-4">"{testimonial.text}"</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold shrink-0">
          {testimonial.initials}
        </div>
        <span className="font-semibold text-slate-800 text-sm">{testimonial.name}</span>
      </div>
    </div>
  );
}

export function Testimonials() {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section data-testid="testimonials-section" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 mb-12">
        <RevealOnScroll>
          <div className="text-center">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-widest mb-3">
              Patient Stories
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 font-serif mb-4">
              Smiles Speak Louder
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto text-lg">
              Real results, real stories from patients who trusted us with their smiles.
            </p>
          </div>
        </RevealOnScroll>
      </div>

      <div className="space-y-4">
        {/* Row 1 — scrolls left */}
        <div className="flex overflow-hidden">
          <div className="flex animate-marquee">
            {doubled.map((t, i) => (
              <TestimonialCard key={`row1-${i}`} testimonial={t} />
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right */}
        <div className="flex overflow-hidden">
          <div className="flex animate-marquee-reverse">
            {[...doubled].reverse().map((t, i) => (
              <TestimonialCard key={`row2-${i}`} testimonial={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
