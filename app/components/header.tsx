
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Search,
  FileCheck,
  ClipboardCheck,
  FolderCheck,
  Users,
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    title: "Customer Due Diligence",
    href: "/services/customer-due-diligence",
    icon: ShieldCheck,
  },
  {
    title: "Screening & Verification",
    href: "/services/screening-verification",
    icon: Search,
  },
  {
    title: "Risk Assessment",
    href: "/services/risk-assessment",
    icon: FileCheck,
  },
  {
    title: "AML/CTF Programs",
    href: "/services/aml-ctf-programs",
    icon: ClipboardCheck,
  },
  {
    title: "Reporting & Record Keeping",
    href: "/services/reporting-record-keeping",
    icon: FolderCheck,
  },
  {
    title: "Managed Compliance",
    href: "/services/managed-compliance",
    icon: Users,
  },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#213555]/10 bg-[#FAF9F6]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-6 lg:px-0">

        {/* LOGO */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-0"
        >
          <div className="leading-tight">
            <span className="block text-xl font-bold tracking-tight text-[#213555]">
              AML<span className="text-[#C94A2E]">SoftServe</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[2px] text-slate-500">
              Compliance Solutions
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-8 lg:flex">

          <Link
            href="/"
            className="text-sm font-medium text-[#213555] transition hover:text-[#C94A2E]"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium text-[#213555] transition hover:text-[#C94A2E]"
          >
            About Us
          </Link>

          {/* SERVICES DROPDOWN */}
          <div className="group relative py-7">
            <Link
              href="/services"
              className="flex items-center gap-1.5 text-sm font-medium text-[#213555] transition hover:text-[#C94A2E]"
            >
              Services
              <ChevronDown
                size={15}
                className="transition-transform duration-200 group-hover:rotate-180"
              />
            </Link>

            <div className="invisible absolute left-0 top-[70px] w-[340px] translate-y-2 rounded-2xl border border-[#213555]/10 bg-white p-3 opacity-0 shadow-[0_15px_50px_rgba(33,53,85,0.12)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

              <div className="mb-2 px-3 py-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Our Services
                </p>
              </div>

              {(services ?? []).map((service) => {
                const Icon = service.icon;

                return (
                  <Link
                    key={service.title}
                    href={service.href}
                    className="group/item flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-[#C94A2E]/5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1EDE7] text-[#213555] transition group-hover/item:bg-[#C94A2E] group-hover/item:text-white">
                      <Icon size={18} />
                    </div>

                    <span className="text-sm font-medium text-[#213555] transition group-hover/item:text-[#C94A2E]">
                      {service.title}
                    </span>
                  </Link>
                );
              })}

            </div>
          </div>

          <Link
            href="/blog"
            className="text-sm font-medium text-[#213555] transition hover:text-[#C94A2E]"
          >
            Blogs
          </Link>

           <Link
            href="/contact"
            className="text-sm font-medium text-[#213555] transition hover:text-[#C94A2E]"
          >
            Contact
          </Link>
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden lg:block">
           <div className="hidden lg:block">
           <Link
                href="/contact"
                className="group inline-flex items-center gap-1 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover"
              >
                Get in touch
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
        </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#213555]/15 text-[#213555] transition hover:bg-[#F1EDE7] lg:hidden"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`overflow-hidden border-t border-[#213555]/10 bg-[#FAF9F6] transition-all duration-300 lg:hidden ${
          mobileMenuOpen
            ? "max-h-[750px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col px-6 py-5">

          <Link
            href="/"
            onClick={closeMenu}
            className="border-b border-[#213555]/10 py-4 text-sm font-medium text-[#213555] transition hover:text-[#C94A2E]"
          >
            Home
          </Link>

          <Link
            href="/about"
            onClick={closeMenu}
            className="border-b border-[#213555]/10 py-4 text-sm font-medium text-[#213555] transition hover:text-[#C94A2E]"
          >
            About Us
          </Link>

          {/* MOBILE SERVICES */}
          <div className="border-b border-[#213555]/10">
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
              className="flex w-full items-center justify-between py-4 text-sm font-medium text-[#213555]"
            >
              Services
              <ChevronDown
                size={17}
                className={`transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ${
                servicesOpen
                  ? "grid-rows-[1fr] pb-3 opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                {(services ?? []).map((service) => {
                  const Icon = service.icon;

                  return (
                    <Link
                      key={service.title}
                      href={service.href}
                      onClick={closeMenu}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-600 transition hover:bg-[#C94A2E]/5 hover:text-[#C94A2E]"
                    >
                      <Icon size={17} />
                      {service.title}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <Link
            href="/blog"
            onClick={closeMenu}
            className="border-b border-[#213555]/10 py-4 text-sm font-medium text-[#213555] transition hover:text-[#C94A2E]"
          >
            Blogs
          </Link>

          <Link
            href="/contact"
            onClick={closeMenu}
            className=" border-[#213555]/10 py-4 text-sm font-medium text-[#213555] transition hover:text-[#C94A2E]"
          >
            Contact
          </Link>


        </nav>
      </div>
    </header>
  );
}
