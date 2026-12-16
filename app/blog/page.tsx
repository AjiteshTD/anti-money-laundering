
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { blogs } from "@/data/blogs";
import CTA from "../components/cta";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    ...Array.from(new Set(blogs.map((blog) => blog.category))),
  ];

  const featuredBlog = blogs.find((blog) => blog.featured);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesCategory =
        activeCategory === "All" ||
        blog.category === activeCategory;

      const matchesSearch =
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch && !blog.featured;
    });
  }, [activeCategory, search]);

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#475569]">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#213555] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C94A2E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <span className="mb-6 inline-block rounded-full border border-white/20 px-5 py-2 text-sm font-medium text-white/80">
            AML SOFTSERVE INSIGHTS
          </span>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Insights That Make
            <span className="text-[#E77A5F]"> Compliance </span>
            Smarter
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            Explore practical insights, industry updates and expert
            guidance on AML compliance, risk management and financial crime
            prevention.
          </p>
        </div>
      </section>

      {/* Featured Blog */}
      {featuredBlog && (
        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#213555] md:text-3xl">
                Featured Article
              </h2>
              <span className="rounded-full bg-[#C94A2E]/10 px-4 py-2 text-sm font-semibold text-[#C94A2E]">
                Editor's Pick
              </span>
            </div>

            <Link
              href={`/blog/${featuredBlog.slug}`}
              className="group grid overflow-hidden rounded-3xl border border-[#213555]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-2"
            >
              <div className="min-h-[280px] overflow-hidden md:min-h-[420px]">
                <img
                  src={featuredBlog.image}
                  alt={featuredBlog.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
                <span className="mb-5 w-fit rounded-full bg-[#C94A2E]/10 px-4 py-2 text-sm font-semibold text-[#C94A2E]">
                  {featuredBlog.category}
                </span>

                <h3 className="text-2xl font-bold leading-snug text-[#213555] transition group-hover:text-[#C94A2E] md:text-4xl">
                  {featuredBlog.title}
                </h3>

                <p className="mt-5 leading-8 text-[#475569]">
                  {featuredBlog.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap gap-4 text-sm text-[#64748B]">
                  <span>{featuredBlog.date}</span>
                  <span>•</span>
                  <span>{featuredBlog.readTime}</span>
                </div>

                <span className="mt-8 inline-flex items-center gap-3 font-semibold text-[#C94A2E]">
                  Read Article
                  <span className="transition group-hover:translate-x-2">
                    →
                  </span>
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* All Blogs */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-[#213555] md:text-4xl">
              Latest Articles
            </h2>
            <p className="mt-3 text-[#64748B]">
              Explore our latest insights and compliance resources.
            </p>
          </div>

          {/* Search */}
          <div className="mb-8">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-xl border border-[#213555]/15 bg-white px-5 py-4 outline-none transition focus:border-[#C94A2E] md:max-w-md"
            />
          </div>

          {/* Category Filters */}
          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "bg-[#C94A2E] text-white"
                    : "border border-[#213555]/15 bg-white text-[#213555] hover:border-[#C94A2E] hover:text-[#C94A2E]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Blog Cards */}
          {filteredBlogs.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredBlogs.map((blog) => (
                <Link
                  href={`/blog/${blog.slug}`}
                  key={blog.id}
                  className="group overflow-hidden rounded-2xl border border-[#213555]/10 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="h-60 overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-7">
                    <span className="inline-block rounded-full bg-[#C94A2E]/10 px-4 py-2 text-xs font-semibold text-[#C94A2E]">
                      {blog.category}
                    </span>

                    <h3 className="mt-5 text-xl font-bold leading-snug text-[#213555] transition group-hover:text-[#C94A2E]">
                      {blog.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#64748B]">
                      {blog.excerpt}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-[#213555]/10 pt-5 text-xs text-[#64748B]">
                      <span>{blog.date}</span>
                      <span>{blog.readTime}</span>
                    </div>

                    <div className="mt-5 font-semibold text-[#C94A2E]">
                      Read More →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#213555]/10 bg-white px-6 py-16 text-center">
              <h3 className="text-xl font-bold text-[#213555]">
                No articles found
              </h3>
              <p className="mt-3 text-[#64748B]">
                Try another search term or category.
              </p>
            </div>
          )}
        </div>
      </section>

    

      <CTA />

    </main>
  );
}
