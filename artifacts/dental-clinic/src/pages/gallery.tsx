import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { CtaStrip } from "@/components/CtaStrip";

interface Transformation {
  procedure: string;
  description: string;
  beforeColor: string;
  afterColor: string;
}

const transformations: Transformation[] = [
  {
    procedure: "Teeth Whitening",
    description: "Professional whitening — 8 shades lighter in one session",
    beforeColor: "linear-gradient(135deg, #d4c8a0 0%, #c8ba88 50%, #bfae78 100%)",
    afterColor: "linear-gradient(135deg, #f8f6f2 0%, #ffffff 50%, #f2f0ec 100%)",
  },
  {
    procedure: "Porcelain Veneers",
    description: "Custom veneers for a perfectly shaped, luminous smile",
    beforeColor: "linear-gradient(135deg, #c4b89a 0%, #b8a880 50%, #ac9868 100%)",
    afterColor: "linear-gradient(135deg, #fafaf8 0%, #ffffff 50%, #f5f4f0 100%)",
  },
  {
    procedure: "Invisalign Braces",
    description: "18 months of clear aligner treatment — perfectly aligned",
    beforeColor: "linear-gradient(135deg, #e0d5b8 0%, #d4c89a 50%, #c8ba80 100%)",
    afterColor: "linear-gradient(135deg, #f8f8f6 0%, #ffffff 50%, #f4f4f0 100%)",
  },
  {
    procedure: "Dental Implants",
    description: "Single implant crown — indistinguishable from natural teeth",
    beforeColor: "linear-gradient(135deg, #c8bca0 0%, #bcb088 50%, #b0a478 100%)",
    afterColor: "linear-gradient(135deg, #f8f7f4 0%, #ffffff 50%, #f4f3f0 100%)",
  },
  {
    procedure: "Dental Bonding",
    description: "Composite bonding to reshape and perfect chipped teeth",
    beforeColor: "linear-gradient(135deg, #d0c4a8 0%, #c4b890 50%, #b8ac78 100%)",
    afterColor: "linear-gradient(135deg, #fafaf8 0%, #ffffff 50%, #f6f5f2 100%)",
  },
  {
    procedure: "Full Smile Makeover",
    description: "Complete transformation combining whitening, veneers and alignment",
    beforeColor: "linear-gradient(135deg, #bfb498 0%, #b3a880 50%, #a79c68 100%)",
    afterColor: "linear-gradient(135deg, #fcfcfa 0%, #ffffff 50%, #f8f7f4 100%)",
  },
];

function ToothShape({ fill }: { fill: string }) {
  return (
    <svg
      viewBox="0 0 100 140"
      className="w-full h-full opacity-30"
      style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.08))" }}
    >
      <path
        d="M50 10 C30 10, 15 25, 15 45 C15 60, 20 75, 20 90 C20 115, 30 130, 38 130 C44 130, 46 120, 50 120 C54 120, 56 130, 62 130 C70 130, 80 115, 80 90 C80 75, 85 60, 85 45 C85 25, 70 10, 50 10 Z"
        fill={fill}
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="1"
      />
    </svg>
  );
}

function BeforeAfterCard({
  transformation,
  index,
}: {
  transformation: Transformation;
  index: number;
}) {
  const [sliderX, setSliderX] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setSliderX(Math.min(Math.max(x, 5), 95));
  }, []);

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) updateSlider(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    updateSlider(e.touches[0].clientX);
  };

  return (
    <motion.div
      data-testid={`gallery-item-${index}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white"
    >
      {/* Slider area */}
      <div
        ref={containerRef}
        className="relative h-52 cursor-ew-resize select-none overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
      >
        {/* After (full width) */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: transformation.afterColor }}
        >
          <ToothShape fill="rgba(255,255,255,0.6)" />
          <span className="absolute top-3 right-3 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
            After
          </span>
        </div>

        {/* Before (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden flex items-center justify-center"
          style={{ width: `${sliderX}%`, background: transformation.beforeColor }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <ToothShape fill="rgba(0,0,0,0.15)" />
          </div>
          <span className="absolute top-3 left-3 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
            Before
          </span>
        </div>

        {/* Divider */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10"
          style={{ left: `${sliderX}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center border border-slate-200">
            <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l-4 4 4 4M16 9l4 4-4 4" />
            </svg>
          </div>
        </div>
      </div>

      {/* Card info */}
      <div className="p-5">
        <h3 className="font-bold text-slate-900 font-serif text-lg mb-1">{transformation.procedure}</h3>
        <p className="text-slate-500 text-sm">{transformation.description}</p>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  return (
    <main className="pt-20">
      {/* Page Hero */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-widest mb-4">
              Transformations
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 font-serif mb-5">
              Before & After <span className="text-primary italic">Gallery</span>
            </h1>
            <p className="text-slate-500 text-xl max-w-2xl mx-auto">
              Drag the slider on each card to reveal the transformation. Real patients, real results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div
            data-testid="gallery-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {transformations.map((t, i) => (
              <BeforeAfterCard key={t.procedure} transformation={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CtaStrip />
    </main>
  );
}
