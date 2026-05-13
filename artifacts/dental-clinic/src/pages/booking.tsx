import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";

const personalInfoSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
});

type PersonalInfo = z.infer<typeof personalInfoSchema>;

const services = [
  "General Dentistry",
  "Cosmetic Dentistry",
  "Orthodontics",
  "Teeth Whitening",
  "Dental Implants",
  "Emergency Care",
];

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
];

const stepVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction < 0 ? 60 : -60, opacity: 0 }),
};

const steps = ["Personal Info", "Select Service", "Date & Time", "Confirm"];

export default function Booking() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({ name: "", email: "", phone: "" });

  const form = useForm<PersonalInfo>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: { name: "", email: "", phone: "" },
  });

  function goNext() {
    setDirection(1);
    setStep((s) => s + 1);
  }

  function goPrev() {
    setDirection(-1);
    setStep((s) => s - 1);
  }

  async function handleStep0() {
    const valid = await form.trigger();
    if (!valid) return;
    setPersonalInfo(form.getValues());
    goNext();
  }

  function handleSubmit() {
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="pt-20 min-h-screen bg-slate-50 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="text-center px-6 max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 250 }}
            className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8"
          >
            <CheckCircle className="h-12 w-12 text-primary" />
          </motion.div>
          <h1 className="text-4xl font-bold text-slate-900 font-serif mb-4">Appointment Booked!</h1>
          <p className="text-slate-500 text-lg mb-2">
            Thank you, <strong>{personalInfo.name}</strong>. Your appointment is confirmed.
          </p>
          <p className="text-slate-400 text-sm mb-8">
            A confirmation has been sent to <strong>{personalInfo.email}</strong>
          </p>
          <div className="bg-white rounded-2xl border border-slate-100 p-6 text-left space-y-3 mb-8">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Service</span>
              <span className="font-semibold text-slate-800">{selectedService}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Date</span>
              <span className="font-semibold text-slate-800">{selectedDate}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Time</span>
              <span className="font-semibold text-slate-800">{selectedTime}</span>
            </div>
          </div>
          <Button onClick={() => { setSubmitted(false); setStep(0); form.reset(); setSelectedService(""); setSelectedDate(""); setSelectedTime(""); }} variant="outline" className="rounded-full px-8">
            Book Another
          </Button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="pt-20 min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 md:px-6 py-16 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-widest mb-3">Book Online</span>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 font-serif mb-3">Schedule Your Visit</h1>
          <p className="text-slate-500">Takes less than 2 minutes. No account required.</p>
        </div>

        {/* Step Indicator */}
        <div data-testid="step-indicator" className="flex items-center justify-between mb-10 relative">
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-slate-200" />
          <div
            className="absolute top-4 left-0 h-0.5 bg-primary transition-all duration-500"
            style={{ width: `${(step / (steps.length - 1)) * 100}%` }}
          />
          {steps.map((label, i) => (
            <div key={label} className="relative flex flex-col items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold z-10 transition-all duration-300 ${
                  i < step
                    ? "bg-primary text-white"
                    : i === step
                    ? "bg-primary text-white ring-4 ring-primary/20"
                    : "bg-white text-slate-400 border-2 border-slate-200"
                }`}
              >
                {i < step ? <CheckCircle className="h-4 w-4" /> : i + 1}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${i === step ? "text-primary" : "text-slate-400"}`}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Steps */}
        <div data-testid="booking-form" className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="p-8"
              data-testid={`booking-step-${step + 1}`}
            >
              {step === 0 && (
                <div className="space-y-5">
                  <h2 className="text-2xl font-bold text-slate-900 font-serif mb-6">Your Information</h2>
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      data-testid="input-name"
                      placeholder="Jane Smith"
                      {...form.register("name")}
                      className={form.formState.errors.name ? "border-destructive" : ""}
                    />
                    {form.formState.errors.name && (
                      <p className="text-destructive text-sm">{form.formState.errors.name.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      data-testid="input-email"
                      placeholder="jane@example.com"
                      {...form.register("email")}
                      className={form.formState.errors.email ? "border-destructive" : ""}
                    />
                    {form.formState.errors.email && (
                      <p className="text-destructive text-sm">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      data-testid="input-phone"
                      placeholder="(415) 555-0199"
                      {...form.register("phone")}
                      className={form.formState.errors.phone ? "border-destructive" : ""}
                    />
                    {form.formState.errors.phone && (
                      <p className="text-destructive text-sm">{form.formState.errors.phone.message}</p>
                    )}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 font-serif mb-6">Select a Service</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {services.map((service) => (
                      <button
                        key={service}
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className={`text-left p-4 rounded-xl border-2 text-sm font-semibold transition-all ${
                          selectedService === service
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-slate-200 text-slate-700 hover:border-primary/40"
                        }`}
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 font-serif mb-6">Choose a Date & Time</h2>
                  <div className="space-y-2 mb-6">
                    <Label htmlFor="date">Preferred Date</Label>
                    <Input
                      id="date"
                      type="date"
                      data-testid="input-date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                    />
                  </div>
                  <div>
                    <Label className="mb-3 block">Available Times</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`py-2.5 text-sm font-medium rounded-lg border-2 transition-all ${
                            selectedTime === slot
                              ? "border-primary bg-primary text-white"
                              : "border-slate-200 text-slate-600 hover:border-primary/40"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 font-serif mb-6">Confirm Your Appointment</h2>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 divide-y divide-slate-200 mb-6">
                    {[
                      { label: "Name", value: personalInfo.name },
                      { label: "Email", value: personalInfo.email },
                      { label: "Phone", value: personalInfo.phone },
                      { label: "Service", value: selectedService },
                      { label: "Date", value: selectedDate },
                      { label: "Time", value: selectedTime },
                    ].map((row) => (
                      <div key={row.label} className="flex justify-between items-center px-5 py-3">
                        <span className="text-sm text-slate-500">{row.label}</span>
                        <span className="text-sm font-semibold text-slate-800">{row.value || "—"}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-slate-400 text-center">
                    By confirming, you agree to our cancellation policy. A confirmation email will be sent shortly.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="px-8 pb-8 flex items-center justify-between gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={goPrev}
              disabled={step === 0}
              className="rounded-full px-6 gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>
            {step < 3 ? (
              <Button
                type="button"
                onClick={
                  step === 0
                    ? handleStep0
                    : step === 1
                    ? () => { if (selectedService) goNext(); }
                    : () => { if (selectedDate && selectedTime) goNext(); }
                }
                disabled={
                  (step === 1 && !selectedService) ||
                  (step === 2 && (!selectedDate || !selectedTime))
                }
                className="rounded-full px-6 gap-2"
              >
                Continue
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="button"
                data-testid="booking-submit"
                onClick={handleSubmit}
                className="rounded-full px-8 gap-2"
              >
                Confirm Appointment
                <CheckCircle className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
