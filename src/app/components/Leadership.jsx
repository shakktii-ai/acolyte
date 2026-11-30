"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const leaders = [
  {
    name: "Shrikant",
    role: "Managing Partner | Execution-led Transformation",
    experience: "20+ Years of Experience",
    image: "/Shrikant.png",
    overlay: "bg-[#141B28]/59",
    description:
      "From strategy to shopfloor, Shrikant combines strategic thinking with hands-on execution to drive sustainable improvements in performance, productivity, and organizational growth.",
  },
  {
    name: "Amol",
    role: "CXO Advisor | Strategic Transformation",
    experience: "10+ Years of Experience",
    image: "/Amol.png",
    overlay: "bg-[#AAA2E9]/69",
    description:
      "Amol brings a strategic, business-focused perspective to leadership and transformation. He works closely with CXOs and leadership teams to translate business priorities into actionable strategies, drive organizational change, and create sustainable growth.",
  },
  {
    name: "Shailesh",
    role: "Lead Consultant | Reliability Systems",
    experience: "10+ Years of Experience",
    image: "/Shailesh.png",
    overlay: "bg-[#5DBCB3]/59",
    description:
      "Shailesh helps organizations strengthen reliability systems, reduce equipment failures, and improve asset performance through practical, data-driven maintenance strategies.",
  },
];

export default function Leadership() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="leadership"
      className="w-full overflow-hidden bg-white px-5 py-16 sm:px-18 md:py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 sm:mb-14"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-[#000000] sm:text-[16px]">
            Leadership
          </p>

          <h2 className="mt-4 text-3xl font-medium leading-tight text-black sm:text-4xl md:text-3xl">
            Meet Our <span className="text-[#CBA768]">Consulting Expert</span>
          </h2>
        </motion.div>

        {/* Leadership Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {leaders.map((leader, index) => (
            <motion.article
              key={leader.name}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: shouldReduceMotion ? 0 : index * 0.15,
              }}
              whileHover={shouldReduceMotion ? {} : { y: -7 }}
              className="group relative isolate aspect-[4/4.5] w-full max-w-[320px] overflow-hidden rounded-[20px] bg-[#f2f0eb] shadow-sm"
            >
              {/* Profile Image */}
              <Image
                src={leader.image}
                alt={leader.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                priority={index === 0}
              />

              {/* Default Bottom Gradient */}
              <div className="absolute inset-x-0 bottom-0 z-10 h-[45%] bg-gradient-to-t from-[#111827] via-[#111827]/65 to-transparent transition-opacity duration-500 group-hover:opacity-0" />

              {/* Default Name and Role */}
              <div className="absolute inset-x-0 bottom-0 z-20 p-5 text-white transition-all duration-500 group-hover:translate-y-4 group-hover:opacity-0 sm:p-7">
                <h3 className="text-2xl font-semibold sm:text-[25px]">
                  {leader.name}
                </h3>

                <p className="mt-1 max-w-[340px] text-sm leading-5 font-regular sm:text-[17px]">
                  {leader.role}
                </p>
              </div>

              {/* Hover Overlay */}
              <div
                className={`absolute inset-0 z-30 flex flex-col justify-start p-5 text-white opacity-0 backdrop-blur-[2px] transition-all duration-500 ease-in-out group-hover:opacity-100 group-focus-within:opacity-100 sm:p-7 ${leader.overlay}`}
              >
                <h3 className="text-2xl font-semibold sm:text-[20px]">
                  {leader.name}
                </h3>

                <p className="mt-2 text-sm leading-5 sm:text-[14px]">
                  {leader.role}
                </p>

                {/* Experience */}
                <div className="mt-5 inline-flex w-fit max-w-full rounded-full border border-white/80 px-3 py-2 text-sm sm:px-4 sm:text-[15px]">
                  {leader.experience}
                </div>

                {/* Description */}
                <p className="mt-5 text-sm leading-6 text-white/95 sm:text-[14px] sm:leading-5">
                  {leader.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
