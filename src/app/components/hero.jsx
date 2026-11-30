
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[620px] overflow-hidden bg-cover bg-center bg-no-repeat sm:min-h-[680px] lg:min-h-[600px] lg:h-[min(75vh,760px)] "
      style={{
        backgroundImage: "url('/HeroImage.png')",
      }}
    >
      {/* Dark gradient for text readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101722]/95 via-transparent to-white/5" />

      <div className="relative mx-auto h-full min-h-[620px] max-w-[1440px] px-6 sm:min-h-[680px] sm:px-10 lg:min-h-0 lg:px-[8%]">

        {/* Left upper text */}
        <div className="absolute left-6 top-[40%] z-10 text-[16px] leading-[1.25] text-white sm:left-10 lg:left-[11%]">
          <p>
            Building
            <br />
            Better Businesses
            <br />
            Together
          </p>
          <div className="mt-2 h-px w-36 bg-white/70" />
        </div>

        {/* Right upper text */}
        <div className="absolute right-6 top-[42%] font-medium z-10 text-[16px] leading-[1.25] text-white sm:right-10 lg:right-[10%]">
          <p>
            Insights.
            <br />
            Solutions.
            <br />
            Real Impact.
          </p>
          <div className="mt-2 h-px w-26 bg-white/70" />
        </div>

        {/* Bottom content */}
        <div className="absolute inset-x-6 bottom-8 z-10 grid items-end gap-5 sm:inset-x-10 sm:bottom-10 lg:inset-x-[8%] lg:bottom-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">

          {/* Main heading */}
          <div>
            <h1 className="max-w-xl font-serif text-[30px] font-semibold leading-[1.08] text-white sm:text-4xl lg:text-[34px] xl:text-[38px]">
              Smarter Manufacturing.
              <span className="block text-[#CAB07A]">
                Stronger Businesses.
              </span>
            </h1>
          </div>

          {/* Description and CTA buttons */}
          <div>
            <p className="max-w-[400px] text-xs leading-5 text-white sm:text-sm lg:text-[11px] xl:text-[14px]">
              We partner with manufacturers to unlock performance, reduce
              cost of poor quality, and build a more competitive future.
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="#assistant"
                className="inline-flex items-center gap-3 rounded-sm bg-[#CAA362] px-3 py-2 text-sm font-medium text-[#0F1C2D] border border-[#CBA768] transition  sm:px-4"
              >
                Try Our AI Assistant
                <span aria-hidden="true">⟶</span>
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-sm border border-[#CBA768] px-3 py-2 text-sm text-white transition hover:bg-white/10 sm:px-4"
              >
                Talk To an Expert
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>

  );
}
