
"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const reviews = [
  {
    initials: "MC",
    client: "Manufacturing client",
    time: "1 day ago",
    review:
      "Acolyte's practical results-driven approach truly focuses on people. They don't just give recommendations — they work with us to make them happen.",
  },
  {
    initials: "MC",
    client: "Manufacturing client",
    time: "1 day ago",
    review:
      "Acolyte helped us improve our operational performance through practical insights and measurable improvements.",
  },
  {
    initials: "MC",
    client: "Manufacturing client",
    time: "1 day ago",
    review:
      "A highly professional team with a strong understanding of manufacturing challenges and business transformation.",
  },
  {
    initials: "MC",
    client: "Manufacturing client",
    time: "2 days ago",
    review:
      "Their structured approach and continuous support helped us build better processes and improve efficiency.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % reviews.length);
  const previous = () =>
    setActive((prev) => (prev - 1 + reviews.length) % reviews.length);

  const visibleReviews = Array.from(
    { length: 3 },
    (_, i) => reviews[(active + i) % reviews.length]
  );

  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-12">
          <p className="text-[16px] font-medium uppercase tracking-wide text-[#000000]">
            What Our Clients Say
          </p>

          <h2 className="mt-5 font-medium text-3xl text-black sm:text-4xl md:text-3xl">
            Trusted by Industry Leaders
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4">

          {/* Rating Summary */}
          <div className="flex min-h-[340px] flex-col items-center justify-center border border-black px-5 py-8 text-center shadow-md">
            <div className="mb-3 flex items-center justify-center">
              <Image src="/Logo1.png" alt="logo" width={60} height={60} />
            </div>

            <h3 className="font-medium text-[30px] text-black">
              4.4 Stars
            </h3>

            <div className="my-3 text-3xl tracking-widest text-[#FFC400]">
              ★★★★☆
            </div>

            <p className="text-[15px] font-medium text-black">
              50000 REVIEWS
            </p>
          </div>

          {/* Review Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-3">

            <AnimatePresence mode="wait">
              {visibleReviews.map((review, index) => (
                <motion.article
                  key={`${review.review}-${active}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, delay: index * 0.08 }}
                  className="flex min-h-[340px] flex-col border border-black p-5 shadow-md sm:p-4"
                >
                  {/* Stars */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xl tracking-wider text-[#FFC400]">
                      ★★★★☆
                    </span>
                    <span className="whitespace-nowrap text-black text-[13px] font-mdimum">
                      {review.time}
                    </span>
                  </div>

                  {/* Client */}
                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#C9A45D] bg-[#9844F5] text-xl font-semibold text-white">
                      {review.initials}
                    </div>

                    <h3 className="text-[15px] font-medium text-black">
                      {review.client}
                    </h3>
                  </div>

                  {/* Review */}
                  <p className="mt-5 flex-1 text-[13px] leading-8 text-gray-900">
                    {review.review}
                  </p>

                  {/* Google link */}
                  <a
                    href="https://www.google.com/search?q=Acolyte+Consulting+reviews"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#C9A45D]"
                  >
                    <span className="text-xl font-bold text-[#4285F4]">G</span>
                    View on Google
                    <ExternalLink size={13} />
                  </a>
                </motion.article>
              ))}
            </AnimatePresence>

          </div>
        </div>

        {/* Slider Controls */}
        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={previous}
            aria-label="Previous reviews"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111827] text-white shadow-md transition hover:bg-[#C9A45D] hover:text-[#111827]"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={next}
            aria-label="Next reviews"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111827] text-white shadow-md transition hover:bg-[#C9A45D] hover:text-[#111827]"
          >
            <ChevronRight size={24} />
          </button>
        </div>

      </div>
    </section>
  );
}
