import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "./RevealOnScroll";
import { CalendarDays } from "lucide-react";

export function CtaStrip() {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4 md:px-6">
        <RevealOnScroll>
          <div className="text-center">
            <CalendarDays className="h-12 w-12 text-white/60 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white font-serif mb-4">
              Ready for Your Best Smile?
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">
              Join over 10,000 patients who trust SmileCraft for exceptional dental care. 
              Book your consultation today — your new smile is one appointment away.
            </p>
            <Link href="/booking">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-slate-50 rounded-full h-14 px-10 text-base font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Book Your Appointment
              </Button>
            </Link>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
