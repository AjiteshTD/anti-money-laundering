
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  ChartNoAxesCombined,
  Building2,
  Users,
  Globe2,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardCheck,
  Search,
  FileSearch,
  Target,
  AlertTriangle,
  TrendingUp,
  Scale,
} from "lucide-react";
import CTA from "@/app/components/cta";

const assessmentAreas = [
  {
    number: "01",
    icon: Building2,
    title: "Business-Wide Risk Assessment",
    description:
      "Understand the money laundering and terrorism financing risks associated with your organisation, business model, operations and customer relationships.",
    points: [
      "Business activities and operating model",
      "Customer types and business relationships",
      "Products, services and delivery channels",
    ],
  },
  {
    number: "02",
    icon: Users,
    title: "Customer Risk Assessment",
    description:
      "Evaluate customer-related risk factors to support appropriate due diligence measures and informed decisions throughout the customer relationship.",
    points: [
      "Customer profiles and circumstances",
      "Ownership and control structures",
      "Customer location and activity",
    ],
  },
  {
    number: "03",
    icon: Globe2,
    title: "Geographic Risk Assessment",
    description:
      "Consider the geographic exposure of your business and identify locations that may present higher levels of financial crime risk.",
    points: [
      "Customer and business locations",
      "Relevant country risk indicators",
      "Cross-border business activities",
    ],
  },
  {
    number: "04",
    icon: BriefcaseBusiness,
    title: "Product & Service Risk Assessment",
    description:
      "Review how your products, services and delivery methods may be exposed to money laundering and terrorism financing risks.",
    points: [
      "Product and service characteristics",
      "Transaction types and activity",
      "Customer access and delivery methods",
    ],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Develop an understanding of your business, operations, customers and relevant AML/CTF obligations.",
  },
  {
    number: "02",
    title: "Identify",
    description:
      "Identify potential money laundering and terrorism financing risks across relevant business areas.",
  },
  {
    number: "03",
    title: "Evaluate",
    description:
      "Consider the likelihood and potential impact of identified risks to understand their significance.",
  },
  {
    number: "04",
    title: "Address",
    description:
      "Determine appropriate controls and measures to manage identified risks and support ongoing review.",
  },
];

const benefits = [
  "Greater visibility of business-wide risk exposure",
  "Clearer understanding of customer-related risks",
  "Identification of relevant risk factors",
  "More informed compliance decisions",
  "Practical controls aligned with identified risks",
  "A structured basis for ongoing review",
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function RiskAssessmentPage() {
  return (
    <main className="overflow-hidden bg-[#FAF9F6] text-[#213555]">

      {/* HERO SECTION */}
      <section className="relative px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#C94A2E]/10 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-16">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#C94A2E]/20 bg-[#C94A2E]/10 px-4 py-2 text-sm font-medium text-[#C94A2E]">
              <ChartNoAxesCombined size={16} />
              AML Compliance Services
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[62px]">
              Risk Assessment for a{" "}
              <span className="text-[#C94A2E]">Stronger Compliance Framework.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              Understand your organisation's exposure to money laundering
              and terrorism financing risks. Identify relevant risk factors
              and develop practical controls that support your business.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover"
              >
                Discuss Your Requirements
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
               <Link
                href="#assessment-areas"
                className="inline-flex items-center gap-3 rounded-full border border-secondary/20 bg-white px-7 py-4 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary"
              >
                Explore Assessment Areas
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-slate-200 pt-7">
              <div>
                <div className="flex items-center gap-2 text-[#C94A2E]">
                  <Target size={19} />
                  <span className="text-sm font-semibold">
                    Risk Identification
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Understand your organisation's risk exposure.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#C94A2E]">
                  <ShieldCheck size={19} />
                  <span className="text-sm font-semibold">
                    Risk Management
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Support practical and proportionate controls.
                </p>
              </div>
            </div>
          </motion.div>

          {/* HERO IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[390px] overflow-hidden rounded-2xl sm:h-[480px] lg:h-[550px]">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85"
                alt="Business analytics and risk assessment displayed on a computer"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#213555]/65 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 w-fit right-6 rounded-xl border border-white/20 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#C94A2E]/10 text-[#C94A2E]">
                    <ChartNoAxesCombined size={23} />
                  </div>

                  <div>
                    <p className="font-semibold text-[#213555]">
                      Understand Your Risk Exposure
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Identify, evaluate and manage risk
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-5 -top-5 -z-10 h-36 w-36 rounded-full bg-[#C94A2E]/15 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 -z-10 h-40 w-40 rounded-full bg-[#C94A2E]/10 blur-2xl" />
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-y border-slate-100 bg-[#F1EDE7] px-6 py-20 md:px-10 md:py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center"
        >
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#C94A2E]">
              Understanding Risk
            </p>

            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Understand the risks. Make better-informed decisions.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-slate-600">
              An effective AML/CTF risk assessment helps an organisation
              understand how its business activities, customers, products
              and services may be exposed to money laundering and terrorism
              financing risks.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-600">
              By identifying and evaluating relevant risk factors, businesses
              can develop appropriate controls and establish a more
              structured approach to managing their compliance responsibilities.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ASSESSMENT AREAS */}
      <section
        id="assessment-areas"
        className="scroll-mt-24 px-6 py-20 md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-14 max-w-2xl"
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#C94A2E]">
              Areas We Assess
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              A comprehensive view of your business risks.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Risk assessment considers different aspects of your business
              to build a clearer picture of your overall AML/CTF risk exposure.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2">
            {assessmentAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <motion.article
                  key={area.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 2) * 0.1,
                  }}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C94A2E]/40 hover:shadow-xl hover:shadow-[#213555]/5 md:p-9"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C94A2E]/10 text-[#C94A2E] transition group-hover:bg-[#C94A2E] group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-sm font-semibold tracking-wider text-slate-400">
                      {area.number} / 04
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold tracking-tight md:text-2xl">
                    {area.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {area.description}
                  </p>

                  <div className="my-6 h-px bg-slate-100" />

                  <ul className="space-y-3">
                    {area.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-[#C94A2E]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* RISK ASSESSMENT PROCESS */}
      <section className="bg-[#213555] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#E58B76]">
                Our Process
              </p>

              <h2 className="max-w-lg text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                A structured approach to understanding and managing risk.
              </h2>

              <p className="mt-6 max-w-lg leading-8 text-slate-300">
                A useful risk assessment goes beyond identifying potential
                threats. It considers their significance and helps determine
                appropriate measures to manage them.
              </p>
                <Link
                href="/contact"
                className=" mt-6 group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover"
              >
                Discuss Your Risk Assessment
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </motion.div>

            <div className="relative grid gap-4 sm:grid-cols-2">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-6 transition hover:bg-white/[0.08]"
                >
                  <span className="text-sm font-semibold text-[#E58B76]">
                    {step.number}
                  </span>

                  <h3 className="mt-5 text-xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[380px] overflow-hidden rounded-2xl sm:h-[470px]"
          >
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85"
              alt="Business team collaborating on strategic planning"
              loading="lazy"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#213555]/50 to-transparent" />

            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-sm font-medium text-[#E58B76]">
                A practical approach
              </p>
              <h3 className="mt-2 max-w-sm text-2xl font-semibold">
                Turning risk insights into meaningful controls.
              </h3>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#C94A2E]">
              The Value of Risk Assessment
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Build a clearer picture of your compliance responsibilities.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Understanding your risks helps your organisation make more
              informed decisions about the controls, processes and resources
              needed to manage its AML/CTF responsibilities.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#C94A2E]"
                  />
                  <span className="text-sm leading-6 text-slate-700">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      <CTA />
    </main>
  );
}
