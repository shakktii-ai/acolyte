"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Target } from "lucide-react";
const steps = [
  {
    number: "01",
    short: "A",
    title: "ANALYSE",
    subtitle: "Wide Intake",
    icon: '/step1.png',
    points: [
      "Perceptions (Solicited opinions)",
      "Observations (See it for Yourself)",
      "Data (What can't be measured can't be controlled)",
    ],
  },
  {
    number: "02",
    short: "D",
    title: "DIAGNOSE",
    subtitle: "The Filter",
    icon: '/step2.png',
    points: [
      "Root-cause analysis (RCA)",
      "Operational scorecards",
      "Problem alignment",
    ],
  },
  {
    number: "03",
    short: "D & D",
    title: "DESIGN & DEVELOP",
    subtitle: "The Blueprint",
    icon: '/step3.png',
    points: [
      "Operational benefit plans (OBP)",
      "Scenario simulation",
      "Dry-run fine-tuning",
    ],
  },
  {
    number: "04",
    short: "I & T",
    title: "IMPLEMENT & TRANSFORM",
    subtitle: "The Focused Output",
    icon: '/step4.png',
    points: ["Dry/Net runs", "Strict audit templates", "Continuous coaching"],
  },
];

// Animation variants
const leftAnimation = {
  hidden: { opacity: 0, x: -55 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const rightAnimation = {
  hidden: { opacity: 0, x: 55 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const centerAnimation = {
  hidden: { opacity: 0, scale: 0.6, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function StepCard({ step }) {
  return (
    <div className="rounded-lg border border-[#CBA768] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a45d] hover:shadow-md sm:p-5">
      <div className="flex gap-2">
        <span className="shrink-0  text-[25px] font-bold text-[#CBA768]">
          {step.number}
        </span>

        <div className="min-w-0">
          <h3 className=" text-sm font-semibold text-[#141B28] sm:text-[20px]">
            {step.title}
          </h3>

          <p className=" text-[16px] font-regular text-[#141B28]">
            {step.subtitle}
          </p>

          <ul className=" list-disc space-y-1 pl-4 text-[10px] leading-4 text-[#141B28] sm:text-[12px]">
            {step.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Methodology() {
  const shouldReduceMotion = useReducedMotion();

  const getAnimation = (animation) =>
    shouldReduceMotion
      ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
      : animation;

  return (
    <section
      id="methodology"
      className="overflow-hidden bg-[#F9F7F5] px-5 py-16 sm:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="text-[10px] font-medium uppercase tracking-[2px] text-[#000000] sm:text-[16px]">
            Our Methodology
          </p>

          <h2 className="mt-3 font-medium text-2xl text-[#000000] sm:text-3xl md:text-3xl">
            From Insight to{" "}
            <span className="text-[#BE9C5C]">Lasting Impact</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-[#000000] sm:text-[16px]">
            We combine deep manufacturing expertise with practical, measurable
            solutions to help businesses grow, compete and lead.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-5xl">
          {/* Animated center line */}
          {/* <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute bottom-24 left-[24px] top-5 z-0 w-[2px] bg-gradient-to-b from-[#dfc48f] via-[#c9a45d] to-transparent md:left-1/2 md:-translate-x-1/2"
          /> */}

          <div className="relative space-y-12 md:space-y-0">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={step.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  className="relative grid items-center gap-5 md:min-h-[190px] md:grid-cols-[1fr_250px_1fr] md:gap-2"
                >
                  {/* Left Card - Desktop */}
                  <div className="hidden md:block">
                    {isLeft && (
                      <motion.div variants={getAnimation(leftAnimation)}>
                        <StepCard step={step} />
                      </motion.div>
                    )}
                  </div>

                  {/* Center Timeline */}
                  <motion.div
                    variants={getAnimation(centerAnimation)}
                    className="relative z-10 flex flex-row items-center gap-5 md:flex-col md:gap-0"
                  >
                    {/* Step label */}
                    <div className="flex shrink-0 flex-col items-center md:mb-2">
                      <span className=" text-[25px] font-medium text-[#CBA768]">
                        {step.short}
                      </span>

                      <p className="mt-1 hidden text-center text-[16px] font-semibold text-[#000000] md:block">
                        {step.title}
                      </p>

                      <p className="mb-2 hidden text-center text-[16px] text-[#000000] md:block">
                        {step.subtitle}
                      </p>

                      {/* Animated circular icon */}
                      <motion.div
                        whileHover={
                          shouldReduceMotion
                            ? {}
                            : {
                                scale: 1.12,
                                rotate: 8,
                              }
                        }
                        className="flex h-12 w-12 items-center justify-center  rounded-full border-2 border-[#CBA768] border-[5px] bg-white text-[#172234] shadow-[0_3px_10px_rgba(0,0,0,0.12)] sm:h-20 sm:w-20"
                      >
                         <Image
                            src={Icon}
                            alt={step.title}
                            width={40}
                            height={40}
                            className="object-contain"
                          />
                      </motion.div>
                      {index !== steps.length && (
                        <div className="flex flex-col items-center  text-[#c9a45d]">
                          <div className="h-5 w-[2px] bg-[#c9a45d]" />
                          <ArrowDown size={23} strokeWidth={1.7} />
                        </div>
                      )}
                    </div>

                    {/* Mobile step heading */}
                    <div className="md:hidden">
                      <p className="text-xs font-bold text-[#111827]">
                        {step.title}
                      </p>
                      <p className="mt-1 text-[11px] text-gray-500">
                        {step.subtitle}
                      </p>
                    </div>
                  </motion.div>

                  {/* Right Card - Desktop */}
                  <div className="hidden md:block">
                    {!isLeft && (
                      <motion.div variants={getAnimation(rightAnimation)}>
                        <StepCard step={step} />
                      </motion.div>
                    )}
                  </div>

                  {/* Mobile Card */}
                  <motion.div
                    variants={getAnimation(
                      isLeft ? leftAnimation : rightAnimation,
                    )}
                    className="md:hidden"
                  >
                    <StepCard step={step} />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Final Transformation */}
          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, scale: 0.7, y: 30 }
            }
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 mt-1 flex flex-col items-center text-center"
          >
            <motion.div
              whileHover={shouldReduceMotion ? {} : { scale: 1.1, rotate: -8 }}
              className="flex h-[76px] w-[76px] items-center justify-center rounded-full border-2 border-[#c9a45d] bg-white shadow-[0_4px_15px_rgba(0,0,0,0.15)]"
            >
            <Image
               src='/step5.png'
               alt='Sustainable Transformation'
               width={40}
               height={40}
               className="object-contain"
             />
            </motion.div>

            <h3 className="mt-5  text-xl font-semibold leading-tight text-[#000000] sm:text-[20px]">
              SUSTAINABLE
              <span className="block">TRANSFORMATION</span>
            </h3>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
