
import Image from "next/image";
import Link from "next/link";

export default function GovernmentSupport() {
  return (
    <section
      id="insights"
      className="bg-white px-5 py-12 sm:px-8 lg:py-14"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-6 md:grid-cols-2 md:gap-8">

        {/* Left image */}
        <div className="relative h-[190px] overflow-hidden rounded-lg sm:h-[250px]">
          <Image
            src="/support.png"
            alt="Empowering MSMEs for a competitive India"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Right content */}
        <div>
          <p className="text-[16px] leading-5 text-[#000000] font-regular">
            We help MSMEs leverage the Lean Manufacturing Competitiveness
            Scheme to improve productivity, quality and global competitiveness.
          </p>

          <h2 className="mt-3 font-medium text-2xl leading-tight text-[#000000] sm:text-3xl">
            Government Support.
            <span className="block">Real Impact.</span>
          </h2>

          <Link
            href="#contact"
            className="mt-4 inline-flex items-center gap-3 rounded-sm bg-[#CAA362] border border-[#CBA768] px-4 py-2 text-[18px] font-medium text-[#141B28] transition hover:bg-[#b38d47]"
          >
            Read More
            <span>→</span>
          </Link>

          <p className="mt-4 text-[16px] font-medium uppercase tracking-wide text-[#000000]">
            MSME Lean Manufacturing Competitiveness Scheme
          </p>
        </div>
      </div>
    </section>
  );
}
