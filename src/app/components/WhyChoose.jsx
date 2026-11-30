
import Image from "next/image";
import Link from "next/link";

const features = [
  {
    icon: '/why1.png',
    title: "Deep",
    subtitle: "Expertise",
    description: "Specifically in manufacturing transformation",
    color: "bg-[#E1F3FF]",
  },
  {
    icon: '/why2.png',
    title: "Measurable",
    subtitle: "Outcomes",
    description: "Real, sustainable improvement",
    color: "bg-[#FEE3CE]",
  },
  {
    icon: '/why3.png',
    title: "People",
    subtitle: "Focused",
    description: "We enable your team to succeed",
    color: "bg-[#E2DBFA]",
  },
  {
    icon: '/why4.png',
    title: "Practical",
    subtitle: "Solutions",
    description: "Designed for real-world impact",
    color: "bg-[#D2F0E8]",
  },
];

export default function WhyChoose() {
  return (
    <section
      id="about"
      className="bg-white px-5 py-14 sm:px-24 lg:py-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-[0.9fr_1.7fr] lg:gap-10">

        {/* Left content */}
        <div>
          <p className="mb-4 text-[16px] font-medium uppercase tracking-wide text-[#000000]">
            Why Choose Acolyte
          </p>

          <h2 className="font-medium text-3xl leading-tight text-[#000000] sm:text-3xl">
            From Insight to
            <span className="block text-[#BE9C5C]">
              Lasting Impact
            </span>
          </h2>

          <p className="mt-4 max-w-md text-[16px] font-medium leading-6 text-[#000000]">
            We combine deep manufacturing expertise with practical,
            measurable solutions to help businesses grow, compete and lead.
          </p>

          <Link
            href="#contact"
            className="mt-5 inline-flex items-center gap-3 rounded-sm bg-[#CAA362] border border-[#CBA768] px-3 py-2.5 text-[18px] font-medium text-white transition hover:bg-[#b38d47]"
          >
            Know More About Us
            <span>→</span>
          </Link>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-md  bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`${feature.color} flex min-h-[115px] flex-col items-center justify-center px-2 py-4 text-center sm:min-h-[130px]`}
                >
                   <Image
                      src={feature.icon}
                      alt={feature.title}
                      width={40}
                      height={40}
                      className="object-contain m-4"
                    />

                  <h3 className="text-[20px] font-medium leading-6 text-[#000000]">
                    {feature.title}
                    <span className="block">{feature.subtitle}</span>
                  </h3>
                </div>

                <div className="flex min-h-[55px] items-center justify-center px-2 py-3 text-center">
                  <p className="text-[9px] leading- text-[#848484] sm:text-[11px]">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
