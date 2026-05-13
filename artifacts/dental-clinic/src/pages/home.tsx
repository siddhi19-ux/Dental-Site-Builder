import { Hero } from "@/components/Hero";
import { ServicesGrid } from "@/components/ServicesGrid";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Testimonials } from "@/components/Testimonials";
import { CtaStrip } from "@/components/CtaStrip";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <RevealOnScroll>
            <div className="text-center mb-16">
              <span className="inline-block text-sm font-semibold text-primary uppercase tracking-widest mb-3">
                What We Offer
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 font-serif mb-4">
                Comprehensive Dental Care
              </h2>
              <p className="text-slate-500 max-w-2xl mx-auto text-lg">
                From routine check-ups to complex restorations, we offer the full spectrum of modern dental services under one roof.
              </p>
            </div>
          </RevealOnScroll>
          <ServicesGrid limit={6} />
          <RevealOnScroll>
            <div className="text-center mt-12">
              <Link href="/services">
                <Button variant="outline" size="lg" className="rounded-full px-8 h-12 border-slate-200">
                  View All Services
                </Button>
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <WhyChooseUs />
      <Testimonials />
      <CtaStrip />
    </main>
  );
}
