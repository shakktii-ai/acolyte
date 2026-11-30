
"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function CTASection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-white px-4 py-12 sm:px-8 lg:py-10">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto flex min-h-[370px] max-w-[1500px] items-center overflow-hidden bg-cover bg-center px-6 py-12 sm:px-10 lg:min-h-[300px] lg:px-14"
        style={{
          backgroundImage: "url('/banner.png')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061b32]/95 via-[#061b32]/55 to-[#061b32]/10" />

        {/* Left Content */}
        <div className="relative z-10 max-w-2xl text-white">
          <h2 className=" text-3xl font-semibold leading-tight sm:text-4xl lg:text-[25px]">
            Let&apos;s Build a Stronger,
            <span className="block">
              <span className="text-[#CAA362]">
                More Competitive Future
              </span>{" "}
              Together.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-6 sm:text-[13px] font-medium">
            Start with a free AI assessment or talk to our expert today.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#assistant"
              className="inline-flex items-center gap-4 rounded-md border border-[#CBA768] bg-[#CAA362] px-5 py-3 text-sm font-medium text-[#0F1C2D] transition  sm:text-[18px]"
            >
              Try Our AI Assistant
              <ArrowRight size={20} />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-md border border-[#CBA768] px-5 py-3 text-sm text-white transition hover:bg-[#C9A45D] hover:text-[#111827] sm:text-[18px]"
            >
              Talk To an Expert
            </Link>
          </div>
        </div>

        {/* Right Side Text */}
        <div className="absolute right-[7%] top-1/2 hidden -translate-y-1/2 flex-col gap-6  text-xl font-semibold text-white lg:flex xl:text-[18px]">
          <span>PEOPLE</span>
          <span>PROCESS</span>
          <span>PERFORMANCE</span>
          <span>A BRIGHTER TOMORROW</span>
        </div>
      </motion.div>
    </section>
  );
}
