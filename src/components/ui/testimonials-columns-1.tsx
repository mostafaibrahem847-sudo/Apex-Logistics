"use client";

import React from "react";
import { motion } from "motion/react";

export type TestimonialItem = {
  text: string;
  image: string;
  name: string;
  role: string;
};

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: TestimonialItem[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <article
                  className="max-w-xs w-full rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl"
                  key={`${name}-${i}`}
                >
                  <div className="text-sm leading-7 text-white/78">{text}</div>
                  <div className="mt-6 flex items-center gap-3">
                    <img
                      width={48}
                      height={48}
                      src={image}
                      alt={name}
                      className="h-12 w-12 rounded-full object-cover ring-1 ring-white/10"
                    />
                    <div className="flex flex-col">
                      <div className="text-sm font-medium tracking-tight text-white">{name}</div>
                      <div className="text-sm leading-5 tracking-tight text-white/55">{role}</div>
                    </div>
                  </div>
                </article>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};
