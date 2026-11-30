
import Link from "next/link";
import {
  Target,
  Lightbulb,
  ShieldCheck,
  Award,
  Factory,
  Settings,
  BarChart3,
  Leaf,
  MessageSquare,
  ClipboardList,
  Users,
  TrendingUp,
  ArrowRight,
  Handshake,
} from "lucide-react";
import Leadership from "../components/Leadership";
import Image from "next/image";

export default function AboutPage() {
  const features = [
    {
      icon: '/about4.png',
      title: "Industry Expertise",
      desc: "Deep understanding of manufacturing processes and industry dynamics.",
    },
    {
      icon: '/about5.png',
      title: "Practical Execution",
      desc: "Actionable solutions tailored to your unique business needs.",
    },
    {
      icon: '/about6.png',
      title: "Data-Led Decisions",
      desc: "Insights backed by clear and real-world experience for measurable impact.",
    },
    {
      icon: '/about7.png',
      title: "Sustainable Improvement",
      desc: "Focus on long-term competitiveness and operational excellence.",
    },
  ];

  const approaches = [
    {
      icon: '/about8.png',
      title: "Understand",
      desc: "We listen, learn and understand your business, challenges and goals.",
    },
    {
      icon: '/about9.png',
      title: "Diagnose",
      desc: "We analyze data, identify root causes and uncover opportunities.",
    },
    {
      icon: '/about10.png',
      title: "Transform",
      desc: "We design and implement practical, actionable solutions.",
    },
    {
      icon: '/about11.png',
      title: "Sustain",
      desc: "We build capabilities and track progress for long-term impact.",
    },
  ];

  return (
    <main className="bg-white text-[#141B28] pt-[80px]">
<section
  id="about"
  className="relative overflow-hidden border-t-2 border-[#C9A45D] bg-white"
>
  <div className="mx-auto grid max-w-[80%] items-center md:min-h-[225px] md:grid-cols-[0.42fr_0.58fr]">

    {/* Left Content */}
    <div className="relative z-10 px-5 py-8 sm:px-8 md:px-0 md:py-5">
      <p className="mb-5 text-[16px] font-regular uppercase tracking-[0.12em] text-[#000000]">
        About Acolyte
      </p>

      <h1 className="font-medium text-[27px] leading-[1.25] text-black sm:text-3xl">
        People. Expertise.
        <span className="block whitespace-nowrap text-[#CBA768]">
          A Brighter Tomorrow.
        </span>
      </h1>

      <p className="mt-3 max-w-[500px] text-[16px] font-medium leading-[19px] text-black">
        We are a team of manufacturing experts, passionate about
        helping businesses achieve sustainable transformation.
      </p>

      <Link
        href="#vision"
        className="mt-4 inline-flex items-center gap-3 rounded-[4px] bg-[#CAA362] border border-[#CBA768] px-5 py-2 text-[18px] font-medium text-[#141B28] transition hover:bg-[#b9914f]"
      >
        Our Story <ArrowRight size={16} />
      </Link>
    </div>

    {/* Right Image */}
    <div
      className="relative min-h-[220px] bg-cover bg-center md:h-[270px]"
      style={{
        backgroundImage: "url('/about.png')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/30 to-transparent md:from-white md:via-white/10 md:to-transparent" />
    </div>
  </div>
</section>

{/* VISION MISSION VALUES */}
<section
  id="vision"
  className="overflow-hidden bg-[#092540] text-white"
>
  <div className="mx-auto grid max-w-[80%] md:min-h-[207px] md:grid-cols-[1fr_169px]">

    {/* Content */}
    <div className="grid gap-7 px-5 py-8 sm:grid-cols-3 sm:px-8 md:gap-0 md:px-0 md:py-6">

      {/* Vision */}
      <div className="border-b border-[#CBA768] pb-6 sm:border-b-0 sm:border-r sm:pr-5 md:pr-4">
        <div className="mb-2 h-[2px] w-20 bg-[#CBA768] md:ml-[45px] " />

        <div className="flex items-center gap-3">
           <Image
                src="/aboutt.png"
                alt="aboutus"
                width={34}
                height={34}
                className="transition-transform hover:scale-110"
              />
          <h2 className="font-medium text-[24px]">Our Vision</h2>
        </div>

        <p className="mt-4 text-[14px] leading-[19px] text-white ml-[45px]">
          To help manufacturers build stronger, more competitive
          and sustainable businesses for a brighter tomorrow.
        </p>
      </div>

      {/* Mission */}
      <div className="border-b border-[#CBA768] pb-6 sm:border-b-0 sm:border-r sm:px-4 md:px-4">
        <div className="mb-2 h-[2px] w-20 bg-[#CBA768] md:ml-[45px]" />

        <div className="flex items-center gap-3">
           <Image
                src="/about2.png"
                alt="aboutus"
                width={34}
                height={34}
                className="transition-transform hover:scale-110"
              />
          <h2 className="font-medium text-[24px]">Our Mission</h2>
        </div>

        <p className="mt-4 text-[14px] leading-[19px] text-white ml-[45px]">
          To combine deep industry expertise, data-driven insights
          and practical execution to improve performance and create
          lasting value.
        </p>
      </div>

      {/* Values */}
      <div className="sm:pl-4">
        <div className="mb-2 h-[2px] w-20 bg-[#CBA768] md:ml-[45px]" />

        <div className="flex items-center gap-3">
            <Image
                src="/about3.png"
                alt="aboutus"
                width={34}
                height={34}
                className="transition-transform hover:scale-110"
              />
          <h2 className="font-medium text-[24px]">Our Values</h2>
        </div>

        <div className="mt-4 space-y-1 text-[14px] leading-[19px] ml-[45px]">
          <p>Integrity <span className="text-[#CBA768]">Do what is right</span></p>
          <p>Collaboration <span className="text-[#CBA768]">Grow together</span></p>
          <p>Excellence <span className="text-[#CBA768]">Deliver high quality</span></p>
          <p>Impact <span className="text-[#CBA768]">Create meaningful change</span></p>
        </div>
      </div>
    </div>

    {/* Right Image */}
    <div
      className="hidden bg-cover bg-center md:block"
      style={{
        backgroundImage: "url('/about1.png')",
      }}
    />
  </div>
</section>

      {/* WHY ACOLYTE */}
      <section className="bg-[#faf8f5] px-5 py-16 sm:px-10 lg:py-20">
        <div className="mx-auto max-w-6xl">

          <div className="mb-10 text-center">
            <p className="text-[16px] font-regular uppercase tracking-[0.2em] text-[#CBA768]">
              Why Acolyte
            </p>

            <h2 className="mt-3 font-medium text-3xl text-[#000000] sm:text-3xl">
              What Sets Us Apart
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-[16x] text-medium leading-6 text-black">
              We bring together industry experience, analytical thinking
              and a practical approach to help manufacturers achieve
              real and sustainable improvement.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group overflow-hidden rounded-md border border-[#e8dfd0] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
                >
                  <div className="flex min-h-[125px] flex-col items-center justify-center bg-[#FFE8C1] px-3 py-5 text-center">
                      <Image
                src={Icon}
                alt="aboutus"
                width={34}
                height={34}
                className="transition-transform hover:scale-110"
              />

                    <h3 className="pt-2 text-[20px] font-medium leading-5 text-[#00256E]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="px-3 py-4 text-center text-[10px] leading-5 text-[#00256E] ">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
     <Leadership/>
      {/* OUR APPROACH */}
      <section className="bg-white px-5 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">

          <div className="mb-12 text-center">
            <h2 className="font-medium text-3xl text-[#000000] sm:text-3xl">
              Our Approach
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-[16px] font-medium leading-6 text-[#000000]">
              We bring together industry experience, analytical thinking
              and a practical approach to help manufacturers achieve
              real and sustainable improvement.
            </p>
          </div>

          <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">

            {/* Connecting Line */}
            <div className="absolute left-[12%] right-[12%] top-10 hidden h-px bg-[#0ED052] lg:block" />

            {approaches.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="relative z-10 flex flex-col items-center text-center"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-white text-[#141B28] transition duration-300 hover:-translate-y-2 hover:text-[#C9A45D]">
                     <Image
                src={Icon}
                alt="aboutus"
                width={40}
                height={40}
                className="transition-transform hover:scale-110"
              />
                  </div>

                  <h3 className="mt-3 text-[18px] font-regular text-[#000000]">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-[220px] text-[12px] leading-5 text-[#9499B0]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#092540] px-6 py-12 text-white sm:px-12 lg:py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">

          <div>
            <h2 className="font-medium text-2xl text-[#CBA768] sm:text-3xl">
              Let&apos;s Build a Better Business, Together.
            </h2>

            <p className="mt-4 max-w-lg text-[16px] font-medium leading-6 text-white">
              Discover opportunities for growth, efficiency and
              long-term success with our expert guidance.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-sm bg-[#CBA768] px-5 py-3 text-[18px] font-medium text-[#092540] transition hover:bg-[#e0c58d] border border-[#CBA768]"
          >
            Take an Analytics <ArrowRight size={16} />
          </Link>
        </div>
      </section>

    </main>
  );
}
