
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  MessageCircle,
  Search,
  Share2,
} from "lucide-react";
import { blogs } from "@/data/blogs";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return { title: "Blog Not Found | AML SoftServe" };
  }

  return {
    title: `${blog.title} | AML SoftServe`,
    description: blog.excerpt,
  };
}

export default async function SingleBlogPage({ params }: Props) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    notFound();
  }

  const latestBlogs = blogs
    .filter((item) => item.slug !== blog.slug)
    .slice(0, 5);

  const articleUrl = `https://amlsoftserve.com.au/blog/${blog.slug}`;

  return (
    <main className="bg-[#FAF9F6] text-[#475569]">

      {/* PREMIUM BLOG HERO */}
      <section className="relative isolate overflow-hidden bg-[#F1EFE9] px-6 pb-20 pt-20 md:pb-24 md:pt-28">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[500px] w-[500px] rounded-full border border-[#213555]/[0.07]" />
        <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-[350px] w-[350px] rounded-full border border-[#213555]/[0.07]" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[400px] w-[400px] rounded-full bg-[#C94A2E]/[0.06] blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          {/* Breadcrumb */}
          <Link
            href="/blog"
            className="group mb-14 inline-flex items-center gap-3 text-sm font-semibold text-[#213555]/70 transition hover:text-[#C94A2E]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#213555]/15 transition group-hover:border-[#C94A2E] group-hover:bg-[#C94A2E] group-hover:text-white">
              <ArrowLeft size={16} />
            </span>
            Back to Insights
          </Link>

          <div className="grid items-end gap-12 lg:grid-cols-[1fr_250px] lg:gap-16">

            {/* Main Hero Content */}
            <div className="max-w-4xl">

              {/* Category */}
              <div className="mb-7 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#C94A2E]" />

                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C94A2E]">
                  {blog.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[#213555] sm:text-5xl md:text-6xl lg:text-[68px]">
                {blog.title}
              </h1>

              {/* Excerpt */}
              <p className="mt-8 max-w-3xl text-base leading-8 text-[#475569] md:text-lg md:leading-9">
                {blog.excerpt}
              </p>

              {/* Metadata */}
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-[#213555]/10 pt-7 text-sm text-[#64748B]">

                <div className="flex items-center gap-2.5">
                  <CalendarDays size={17} className="text-[#C94A2E]" />
                  <span>{blog.date}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="font-semibold text-[#C94A2E]">By</span>
                  <span className="font-medium text-[#213555]">
                    {blog.author}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Clock3 size={17} className="text-[#C94A2E]" />
                  <span>{blog.readTime}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <MessageCircle size={17} className="text-[#C94A2E]" />
                  <span>No Comments</span>
                </div>

              </div>
            </div>

            {/* Decorative Side Element */}
            <div className="hidden lg:block">
              <div className="relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl bg-[#213555] p-7 text-white">

                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10" />
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-white/10" />

                <div className="relative">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5A18E]">
                    AML SoftServe
                  </span>

                  <div className="mt-8 h-1 w-12 rounded-full bg-[#C94A2E]" />
                </div>

                <div className="relative">
                  <p className="text-2xl font-bold leading-snug">
                    Knowledge that strengthens compliance.
                  </p>

                  <p className="mt-4 text-sm leading-6 text-white/60">
                    Insights, guidance and practical knowledge for better
                    compliance decisions.
                  </p>
                </div>

                <span className="absolute -bottom-10 -right-3 text-8xl font-black text-white/[0.04]">
                  AML
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

{/* FEATURED IMAGE */}
<section className="px-6 pb-12 pt-8 md:pb-16">
  <div className="mx-auto max-w-5xl">
    <div className="overflow-hidden rounded-2xl bg-[#E9E7E2] shadow-lg shadow-[#213555]/5">
      <img
        src={blog.image}
        alt={blog.title}
        className="block aspect-[22/8] w-full object-cover object-center"
      />
    </div>
  </div>
</section>

      {/* BLOG CONTENT + SIDEBAR */}
      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">

          {/* MAIN ARTICLE */}
          <article className="min-w-0">

            {/* INTRODUCTION */}
            <div className="mb-10">
              <p className="border-l-4 border-[#C94A2E] pl-6 text-lg leading-9 text-[#475569] md:text-xl md:leading-10">
                {blog.excerpt}
              </p>
            </div>

            {/* ARTICLE SECTIONS */}
            <div className="space-y-10">

              {blog.sections.map((section, index) => (
                <section key={index}>

                  <h2 className="mb-5 text-2xl font-bold leading-tight text-[#213555] md:text-3xl">
                    {section.heading}
                  </h2>

                  <div className="space-y-5 text-base leading-8 text-[#64748B] md:text-[17px] md:leading-9">
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>
                        {paragraph}
                      </p>
                    ))}
                  </div>

                </section>
              ))}

            </div>

            {/* SHARE ARTICLE */}
            <div className="mt-14 border-y border-[#213555]/10 py-7">

              <div className="flex flex-wrap items-center justify-between gap-5">

                <div className="flex items-center gap-3">
                  <Share2 size={19} className="text-[#C94A2E]" />
                  <h3 className="font-bold text-[#213555]">
                    Share This Article
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3">

                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#213555]/15 px-5 py-2.5 text-sm font-semibold text-[#213555] transition hover:border-[#C94A2E] hover:bg-[#C94A2E] hover:text-white"
                  >
                    Facebook
                  </a>

                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#213555]/15 px-5 py-2.5 text-sm font-semibold text-[#213555] transition hover:border-[#C94A2E] hover:bg-[#C94A2E] hover:text-white"
                  >
                    LinkedIn
                  </a>

                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}&text=${encodeURIComponent(blog.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#213555]/15 px-5 py-2.5 text-sm font-semibold text-[#213555] transition hover:border-[#C94A2E] hover:bg-[#C94A2E] hover:text-white"
                  >
                    X
                  </a>

                </div>
              </div>
            </div>

            {/* AUTHOR BOX */}
            <div className="mt-10 flex flex-col gap-6 rounded-2xl border border-[#213555]/10 bg-white p-7 sm:flex-row sm:items-center md:p-9">

              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#C94A2E]/10 text-xl font-bold text-[#C94A2E]">
                AML
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C94A2E]">
                  About the Author
                </span>

                <h3 className="mt-2 text-xl font-bold text-[#213555]">
                  {blog.author}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64748B]">
                  Sharing insights and practical information to help businesses
                  understand AML compliance, manage risks and improve their
                  compliance processes.
                </p>
              </div>

            </div>



          </article>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-9 lg:sticky lg:top-24">

            {/* SEARCH */}
            <div className="rounded-2xl border border-[#213555]/10 bg-white p-6">

              <h3 className="mb-5 text-xl font-bold text-[#213555]">
                Search
              </h3>

              <form action="/blog" method="GET" className="relative">
                <input
                  type="search"
                  name="search"
                  placeholder="Search articles..."
                  className="w-full rounded-xl border border-[#213555]/10 bg-[#FAF9F6] py-4 pl-4 pr-12 text-sm outline-none transition focus:border-[#C94A2E]"
                />

                <button
                  type="submit"
                  aria-label="Search blogs"
                  className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg bg-[#C94A2E] text-white transition hover:bg-[#AD3D26]"
                >
                  <Search size={17} />
                </button>
              </form>

            </div>

            {/* LATEST POSTS */}
            <div className="rounded-2xl border border-[#213555]/10 bg-white p-6 md:p-7">

              <div className="mb-7 flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#213555]">
                  Latest Posts
                </h3>

                <span className="h-1 w-10 rounded-full bg-[#C94A2E]" />
              </div>

              <div className="space-y-6">

                {latestBlogs.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group flex items-start gap-4"
                  >

                    <div className="h-[82px] w-[92px] shrink-0 overflow-hidden rounded-xl bg-[#E9E7E2]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                    </div>

                    <div className="min-w-0">
                      <h4 className="line-clamp-3 text-sm font-bold leading-6 text-[#213555] transition group-hover:text-[#C94A2E]">
                        {item.title}
                      </h4>

                      <div className="mt-2 flex items-center gap-2 text-xs text-[#94A3B8]">
                        <CalendarDays size={13} />
                        {item.date}
                      </div>
                    </div>

                  </Link>
                ))}

                {latestBlogs.length === 0 && (
                  <p className="text-sm text-[#64748B]">
                    No other articles available yet.
                  </p>
                )}

              </div>

              <Link
                href="/blog"
                className="mt-8 flex items-center justify-center gap-2 rounded-full border border-[#C94A2E] px-5 py-3 text-sm font-semibold text-[#C94A2E] transition hover:bg-[#C94A2E] hover:text-white"
              >
                View All Articles
                <ArrowRight size={16} />
              </Link>

            </div>

            {/* SIDEBAR CTA */}
            <div className="relative overflow-hidden rounded-2xl bg-[#213555] p-7 text-white">

              <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#C94A2E]/20 blur-2xl" />

              <div className="relative">
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#F5A18E]">
                  AML SoftServe
                </span>

                <h3 className="mt-4 text-2xl font-bold leading-snug">
                  Make compliance work smarter.
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/70">
                  Discover how our compliance solutions can help your
                  business manage risk and simplify AML requirements.
                </p>

                <Link
                  href="/contact"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#C94A2E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#213555]"
                >
                  Talk to Our Team
                  <ArrowRight size={16} />
                </Link>
              </div>

            </div>

          </aside>
        </div>
      </section>

    </main>
  );
}
