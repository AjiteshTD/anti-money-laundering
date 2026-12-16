
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
  const isContactPage = pathname?.replace(/\/+$/, "") === "/contact";

  return (
    <footer className="relative overflow-hidden bg-[#213555] text-white">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#C94A2E]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#E58B76]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* CTA Section */}
        <div className="border-b border-white/10 py-16 lg:py-20">

          {isContactPage ? (
            /* Contact Page: Heading Left, Description Right */
            <div className="grid items-center gap-10 lg:grid-cols-2">

              {/* Left Side - Heading */}
              <div>
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E58B76]/30 bg-[#C94A2E]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E58B76]">
                  <span className="h-2 w-2 rounded-full bg-[#C94A2E]" />
                  Let&apos;s work together
                </span>

                <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[42px] xl:text-5xl">
  Make compliance
  <span className="text-[#E58B76]"> simpler.</span>
  <br />
  Make confidence stronger.
</h2>
              </div>

              {/* Right Side - Description */}
              <div className="lg:pl-10">
                <p className="max-w-xl text-base leading-8 text-slate-300 lg:text-lg">
                  Take the next step towards smarter AML/CTF compliance.
                  Let&apos;s discuss how AML SoftServe can support your business.
                </p>
              </div>

            </div>
          ) : (
            /* Other Pages: Original Two-Column Layout */
            <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">

              {/* Left Side - Heading and Description */}
              <div>
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E58B76]/30 bg-[#C94A2E]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E58B76]">
                  <span className="h-2 w-2 rounded-full bg-[#C94A2E]" />
                  Let&apos;s work together
                </span>

                <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  Make compliance
                  <span className="text-[#E58B76]"> simpler.</span>
                  <br />
                  Make confidence stronger.
                </h2>

                <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                  Take the next step towards smarter AML/CTF compliance.
                  Let&apos;s discuss how AML SoftServe can support your business.
                </p>
              </div>

              {/* Right Side - CTA Button */}
              <div className="lg:justify-self-end">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover"
                >
                  Talk to our team

                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <p className="mt-5 text-sm text-slate-300/70">
                  Practical support. Clear guidance. Better compliance.
                </p>
              </div>

            </div>
          )}

        </div>

        {/* Footer Content */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div>
                <span className="block text-xl font-bold text-white">
                  AML<span className="text-[#E58B76]">SoftServe</span>
                </span>

                <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-slate-300/70">
                  Compliance made practical
                </span>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-300/80">
              Helping businesses navigate AML/CTF compliance with practical
              solutions, expert guidance and technology-driven support.
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.15em]">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-slate-300/80">
              <li>
                <Link href="/" className="transition hover:text-[#E58B76]">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/about" className="transition hover:text-[#E58B76]">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/services" className="transition hover:text-[#E58B76]">
                  Our Services
                </Link>
              </li>

              <li>
                <Link href="/contact" className="transition hover:text-[#E58B76]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.15em]">
              Services
            </h3>

            <ul className="space-y-4 text-sm text-slate-300/80">
              <li>
                <Link href="/customer-due-diligence" className="transition hover:text-[#E58B76]">
                  Customer Due Diligence
                </Link>
              </li>

              <li>
                <Link href="/screening-verification" className="transition hover:text-[#E58B76]">
                  Screening Verification
                </Link>
              </li>

              <li>
                <Link href="/risk-assessment" className="transition hover:text-[#E58B76]">
                  Risk Assessment
                </Link>
              </li>

              <li>
                <Link href="/aml-ctf-programs" className="transition hover:text-[#E58B76]">
                  Aml Ctf Programs
                </Link>
              </li>

              <li>
                <Link href="/reporting-record-keeping" className="transition hover:text-[#E58B76]">
                  Reporting Record Keeping
                </Link>
              </li>

              <li>
                <Link href="/managed-compliance" className="transition hover:text-[#E58B76]">
                  Managed Compliance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.15em]">
              Get in touch
            </h3>

            <ul className="space-y-5 text-sm text-slate-300/80">

              <li className="flex items-start gap-3">
                <Mail
                  size={17}
                  className="mt-0.5 shrink-0 text-[#E58B76]"
                />

                <a
                  href="mailto:info@amlsoftserve.com.au"
                  className="break-all transition hover:text-[#E58B76]"
                >
                  info@amlsoftserve.com.au
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-[#E58B76]"
                />

                <span>Australia</span>
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-7 text-sm text-slate-300/60 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © 2026 AML SoftServe. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>

            <Link href="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-medium text-[#E58B76] transition hover:text-white"
            >
              Get in touch
              <ArrowRight size={15} />
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}
