

import Image from "next/image";
const trustItems = [
  {
    icon: '/trust1.png',
    title: "Trusted by",
    value: "100% Manufacturers",
  },
  {
    icon: '/trust2.png',
    title: "₹1000Cr+",
    value: "Environments",
  },
  {
    icon: '/trust3.png',
    title: "Proven",
    value: "Transformation Outcome",
  },
  {
    icon: '/trust4.png',
    title: "₹10Cr+",
    value: "PnL Impact",
  },
  {
    icon: '/trust5.png',
    title: "India Focused",
    value: "Global standards",
  },
  {
    icon: '/trust6.png',
    title: "20+ Years",
    value: "Of Experience",
  },
];

export default function TrustSection() {
  return (
    <section className="bg-[#F9F7F5] px-5 py-7 sm:py-9">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-6 text-center text-[11px] font-medium uppercase tracking-wide text-[#141B28] sm:text-[16px]">
          Trusted by Manufacturers Across Industries
        </h2>

        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
          {trustItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
               <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#141B28]">
  <Image
    src={item.icon}
    alt={item.title}
    width={20}
    height={20}
    className="object-contain"
  />
</div>

                <p className="text-[11px] font-medium text-[#141B28] sm:text-[14px]">
                  {item.title}
                </p>

                <p className="mt-1 text-[11px] text-[#141B28] sm:text-[14px]">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
