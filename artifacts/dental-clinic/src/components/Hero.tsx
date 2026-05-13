import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

function Counter({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / (duration * 1000), 1);
      
      // Easing function
      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      setCount(Math.floor(end * easeOutQuart));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      }
    };

    animationFrame = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

export function Hero() {
  return (
    <section 
      data-testid="hero-section"
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-slate-50 pt-20"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full blur-3xl mix-blend-multiply" />
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-blue-100 rounded-full blur-3xl mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full opacity-50 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex-1 flex flex-col justify-center mt-12 mb-24">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2" />
            Accepting New Patients
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6 font-serif"
          >
            Your Perfect Smile <span className="text-primary italic">Starts Here</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Experience world-class dental care in a relaxing, spa-like environment. 
            Our expert team combines advanced technology with compassionate care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/booking" data-testid="hero-cta-book">
              <Button size="lg" className="w-full sm:w-auto rounded-full text-base h-14 px-8 shadow-lg hover:shadow-xl transition-all">
                Book Appointment
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full text-base h-14 px-8 border-slate-200 hover:bg-slate-50">
                Explore Services
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Stats Bar */}
      <motion.div 
        data-testid="stats-bar"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute bottom-0 left-0 right-0 bg-white border-t"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-100 py-8">
            <div className="text-center px-4">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1"><Counter end={10} suffix="k+" /></div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Happy Patients</div>
            </div>
            <div className="text-center px-4">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1"><Counter end={15} suffix="+" /></div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Years Experience</div>
            </div>
            <div className="text-center px-4">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1"><Counter end={98} suffix="%" /></div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Satisfaction</div>
            </div>
            <div className="text-center px-4">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1"><Counter end={25} /></div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Expert Dentists</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
