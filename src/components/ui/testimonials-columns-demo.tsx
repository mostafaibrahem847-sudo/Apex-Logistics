"use client";

import { motion } from "motion/react";
import { TestimonialsColumn, type TestimonialItem } from "@/components/ui/testimonials-columns-1";

const testimonials: TestimonialItem[] = [
  {
    text: "Apex gave us a far more reliable handoff between warehousing and delivery, with fewer manual delays across our busiest lanes.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    name: "Maya Foster",
    role: "Operations Director",
  },
  {
    text: "Their visibility layer made route exceptions easier to catch early, which saved our team hours every single week.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    name: "Daniel Brooks",
    role: "Logistics Manager",
  },
  {
    text: "We scaled regional distribution without losing control of timelines, inventory coordination, or customer communication.",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=120&q=80",
    name: "Salma Nasser",
    role: "Supply Chain Lead",
  },
  {
    text: "The rollout felt calm, structured, and genuinely collaborative. Our internal teams adapted much faster than expected.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
    name: "Ethan Reed",
    role: "Head of Fulfillment",
  },
  {
    text: "What impressed us most was the consistency. The dashboards, alerts, and execution quality all felt built for real operations.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
    name: "Nadine Keller",
    role: "Regional Planner",
  },
  {
    text: "From customs coordination to final-mile planning, Apex helped us reduce friction across multiple countries at once.",
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=120&q=80",
    name: "Owen Price",
    role: "Distribution Executive",
  },
  {
    text: "The team understood both the strategic picture and the operational details, which is rare in logistics technology partners.",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80",
    name: "Layla Bennett",
    role: "Procurement Lead",
  },
  {
    text: "We now have a workflow that feels proactive instead of reactive, especially when demand spikes hit our network.",
    image:
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=120&q=80",
    name: "Noah Carter",
    role: "Network Strategist",
  },
  {
    text: "Their process tightened our internal communication and gave leadership a much clearer sense of performance across routes.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
    name: "Chloe Hayes",
    role: "Client Success Partner",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function TestimonialsColumnsSection() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg-dark)] py-[clamp(100px,15vh,200px)] text-[var(--text-light)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04),transparent_52%)]" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-14 px-[clamp(24px,4vw,64px)] lg:flex-row lg:items-start lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-[520px] lg:sticky lg:top-[18vh]"
        >
          <span className="section-label">Client Voices</span>
          <h2 className="mt-2 font-[var(--font-heading)] text-[clamp(2.8rem,6vw,7rem)] font-bold leading-none tracking-[-0.03em] text-[var(--text-light)]">
            Trusted in
            <br />
            Motion
          </h2>
          <p className="mt-6 max-w-[34rem] text-[clamp(0.95rem,1.1vw,1.125rem)] leading-8 text-white/65">
            Real teams across freight, warehousing, and cross-border distribution rely on Apex
            to keep operations visible, calm, and scalable.
          </p>
        </motion.div>

        <div className="flex flex-1 justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] max-h-[760px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={16} />
          <TestimonialsColumn
            testimonials={secondColumn}
            className="hidden md:block"
            duration={20}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            className="hidden xl:block"
            duration={18}
          />
        </div>
      </div>
    </section>
  );
}
