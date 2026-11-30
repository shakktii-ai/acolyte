
import Image from "next/image";
import Link from "next/link";

const featuredInsight = {
  title: "5 Ways to Reduce Cost of Poor Quality in Manufacturing",
  description:
    "Practical steps that can deliver immediate and long-term impact on quality, efficiency and profitability.",
  category: "Business",
  date: "1 June 2026",
  image: "/insight1.png",
  slug: "reduce-cost-of-poor-quality",
};

const recentPosts = [
  {
    title: "How MSMEs Can Benefit from the Lean Revolution",
    date: "01 June 2026",
    image: "/insight2.png",
    slug: "msme-lean-revolution",
  },
  {
    title: "How MSMEs Can Benefit from the Lean Revolution",
    date: "01 June 2026",
    image: "/insight2.png",
    slug: "msme-lean-benefits",
  },
  {
    title: "How MSMEs Can Benefit from the Lean Revolution",
    date: "01 June 2026",
    image: "/insight2.png",
    slug: "lean-manufacturing",
  },
];

const insights = [
  {
    title: "5 Ways to Reduce Cost of Poor Quality in Manufacturing",
    description:
      "Practical Steps That Can Deliver Immediate And Long-Term Impact.",
    image: "/insight1.png",
    slug: "reduce-cost-of-poor-quality",
  },
  {
    title: "5 Ways to Reduce Cost of Poor Quality in Manufacturing",
    description:
      "Practical Steps That Can Deliver Immediate And Long-Term Impact.",
    image: "/insight1.png",
    slug: "quality-improvement",
  },
  {
    title: "5 Ways to Reduce Cost of Poor Quality in Manufacturing",
    description:
      "Practical Steps That Can Deliver Immediate And Long-Term Impact.",
    image: "/insight1.png",
    slug: "manufacturing-quality",
  },
  {
    title: "5 Ways to Reduce Cost of Poor Quality in Manufacturing",
    description:
      "Practical Steps That Can Deliver Immediate And Long-Term Impact.",
    image: "/insight1.png",
    slug: "reduce-production-cost",
  },
  {
    title: "5 Ways to Reduce Cost of Poor Quality in Manufacturing",
    description:
      "Practical Steps That Can Deliver Immediate And Long-Term Impact.",
    image: "/insight1.png",
    slug: "business-efficiency",
  },
  {
    title: "5 Ways to Reduce Cost of Poor Quality in Manufacturing",
    description:
      "Practical Steps That Can Deliver Immediate And Long-Term Impact.",
    image: "/insight1.png",
    slug: "quality-management",
  },
];

export default function InsightsPage() {
  return (
    <main className="min-h-screen bg-white text-[#102B45] pt-[80px]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-[1120px] items-center px-5 sm:px-8 md:min-h-[225px] md:grid-cols-[0.75fr_1.25fr]">

          <div className="relative z-10 py-9 md:py-7">
            <p className="mb-3 text-[16px] font-regular uppercase tracking-[0.15em] text-[#000000]">
              Insights
            </p>

            <h1 className="font-medium text-3xl leading-tight text-[#102B45] sm:text-3xl">
              Ideas for a
              <span className="block">
                Stronger <span className="text-[#CBA768]">Tomorrow.</span>
              </span>
            </h1>

            <p className="mt-3 max-w-[370px] text-[16px] font-medium leading-[18px] text-black">
              Practical insights, real-world learnings and expert
              perspectives on manufacturing excellence.
            </p>
          </div>

          <div className="relative h-[190px] md:h-[260px]">
            <Image
              src="/insight.png"
              alt="Manufacturing professionals in a modern industrial workspace"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 65vw"
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/20 to-transparent" />
          </div>
        </div>
      </section>

      {/* FEATURED INSIGHT AND RECENT POSTS */}
      <section className="mx-auto max-w-[1120px] px-5 py-7 sm:px-8">
        <div className="grid gap-3 lg:grid-cols-[1.9fr_0.9fr]">

          {/* FEATURED ARTICLE */}
          <div className="grid overflow-hidden bg-[#0B2942] text-white sm:grid-cols-[0.8fr_1.2fr]">

            <div className="flex flex-col justify-center p-5 sm:p-6">
              <p className="mb-5 text-[16px] font-medium uppercase tracking-wider text-[#ffffff]">
                Featured Insight
              </p>

              <h2 className="font-medium text-white text-xl leading-[1.2] sm:text-[25px]">
                {featuredInsight.title}
              </h2>

              <p className="mt-2 text-[14px] leading-[16px] text-white font-medium">
                {featuredInsight.description}
              </p>

              <Link
                href={`/landing/insights/${featuredInsight.slug}`}
                className="mt-4 inline-flex w-fit items-center gap-2 rounded-sm bg-[#CAA362] border border-[#CBA768] px-3 py-2 text-[16px] font-medium text-[#102B45] transition hover:bg-[#b9914f]"
              >
                Read Full Article <span>→</span>
              </Link>

              <div className="mt-5 flex items-center gap-4 text-[12px] text-white/80">
                <span>{featuredInsight.category}</span>
                <span>{featuredInsight.date}</span>
              </div>
            </div>

            <div className="relative min-h-[220px]">
              <Image
                src={featuredInsight.image}
                alt={featuredInsight.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* RECENT POSTS */}
          <div className="border border-[#00256E] p-2">
            <h3 className="mb-2 text-[18px] font-semibold uppercase tracking-wide text-[#00256E]">
              Recent Posts
            </h3>

            <div className="space-y-2">
              {recentPosts.map((post, index) => (
                <Link
                  href={`/landing/insights/${post.slug}`}
                  key={index}
                  className="grid grid-cols-[40%_1fr] gap-2 border-b border-gray-200 pb-2 last:border-0"
                >
                  <div className="relative h-[65px] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="150px"
                      className="object-cover transition duration-300 hover:scale-105"
                    />
                  </div>

                  <div>
                    <p className="text-[14px] text-black">{post.date}</p>
                    <h4 className="mt-1 line-clamp-2 text-[16px] font-medium leading-[14px] text-[#00256E]">
                      {post.title}
                    </h4>
                    <span className="mt-1 block text-[12px] text-[#00256E]">
                      Read Here...
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-2 flex justify-center text-[8px] text-gray-500">
              1 of 6
            </div>
          </div>
        </div>
      </section>

      {/* ALL INSIGHTS */}
      <section className="mx-auto max-w-[1120px] px-5 pb-9 sm:px-8">
        <h2 className="mb-3 font-semibold text-[32px] text-[#00256E]">
          All Insights
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {insights.map((insight, index) => (
            <Link
              href={`/landing/insights/${insight.slug}`}
              key={index}
              className="group overflow-hidden border border-gray-300 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-[135px] overflow-hidden sm:h-[180px]">
                <Image
                  src={insight.image}
                  alt={insight.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-2">
                <h3 className="line-clamp-2 text-[18px] font-semibold leading-[20px] text-black">
                  {insight.title}
                </h3>

                <p className="mt-1 line-clamp-2 text-[14px] leading-[20px] text-black">
                  {insight.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-[#092540] text-white">
        <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center md:px-12">

          <div className='flex gap-25 flex-row md:flex-col'>
            <h2 className="font-medium text-xl text-[#CBA768] sm:text-3xl">
              Stay Ahead with Expert Insights
            </h2>

            <p className="mt-2 max-w-[390px] text-[16px] leading-[20px] text-white font-medium">
              Get the latest articles, industry trends and practical
              insights delivered to your inbox.
            </p>
          </div>

          <form
            action="#"
            className="flex w-full max-w-[410px] gap-1"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="min-w-0 flex-1 border border-white bg-white px-3 py-2 text-[15px] text-gray-800 outline-none focus:border-[#C9A45D] rounded"
            />

            <button
              type="submit"
              className="shrink-0 bg-[#CBA768] px-3 py-2 text-[18px] font-medium text-[#092540] transition hover:bg-[#b9914f] border border-[#CBA768] rounded"
            >
              Subscribe
            </button>
          </form>

        </div>
      </section>

    </main>
  );
}
