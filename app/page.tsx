
const services = [
  {
    number: "01",
    icon: "📒",
    title: "Bookkeeping Services",
    description:
      "Accurate recording and categorisation of daily financial transactions, maintaining organised and up-to-date books.",
  },
  {
    number: "02",
    icon: "📥",
    title: "Accounts Payable",
    description:
      "Vendor invoice processing, payment tracking, supplier account reconciliation and payable management support.",
  },
  {
    number: "03",
    icon: "📤",
    title: "Accounts Receivable",
    description:
      "Customer invoicing, payment allocation, outstanding balance monitoring and receivables follow-up support.",
  },
  {
    number: "04",
    icon: "🏦",
    title: "Bank Reconciliation",
    description:
      "Regular bank and credit card reconciliations to identify discrepancies and maintain accurate financial records.",
  },
  {
    number: "05",
    icon: "📊",
    title: "Financial Reporting",
    description:
      "Preparation of management reports, expense summaries, income statements and other financial information.",
  },
  {
    number: "06",
    icon: "🧾",
    title: "Invoice Processing",
    description:
      "Systematic invoice entry, document verification, transaction tracking and accounting back-office assistance.",
  },
];

const benefits = [
  {
    title: "Accuracy & Attention to Detail",
    description:
      "A careful approach to financial records, reconciliations and transaction processing.",
  },
  {
    title: "Reliable Support",
    description:
      "Consistent communication, organised workflows and dependable service delivery.",
  },
  {
    title: "Flexible Engagement",
    description:
      "Bookkeeping support tailored to your business volume and operational requirements.",
  },
  {
    title: "Confidentiality",
    description:
      "A professional approach to handling business and financial information securely.",
  },
];

const steps = [
  {
    number: "01",
    title: "Connect",
    description: "Share your business requirements and current accounting workflow.",
  },
  {
    number: "02",
    title: "Understand",
    description: "We discuss your processes, software and service expectations.",
  },
  {
    number: "03",
    title: "Organise",
    description: "We agree on deliverables, timelines and a structured workflow.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Receive organised bookkeeping support and regular updates.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
  <div className="relative mx-auto flex max-w-7xl items-center justify-center px-6 py-5">

    {/* Company name - exact centre */}
    <a
      href="#home"
      className="flex flex-col items-center text-center leading-tight"
    >
      <span className="text-4xl md:text-5xl font-extrabold tracking-wider text-[#142D4E]">
        LT GLOBAL
      </span>

      <span className="mt-2 text-base md:text-lg font-bold tracking-[0.50em] text-[#A6532A]">
        ACCOUNTING SERVICES
      </span>
    </a>

    {/* Navigation - right side */}
    <nav className="absolute right-6 hidden md:flex items-center gap-8">
      <a href="#home">Home</a>
      <a href="#services">Services</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>

  </div>
</header>

      {/* Hero */}
      <section
  id="home"
  className="relative overflow-hidden bg-cover bg-center"
  style={{
    backgroundImage:
      "linear-gradient(rgba(181, 221, 235, 0.75), rgba(181, 221, 235, 0.75)), url('/header_image.png')",
  }}
>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <p className="mb-6 text-2xl font-bold tracking-[0.1em] text-[#064E52]">
              PROFESSIONAL BOOKKEEPING & ACCOUNTING SUPPORT
            </p>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#702632] sm:text-5xl lg:text-6xl">
              Your Trusted Partner in
              <span className="block text-[#702632]">
                Global Bookkeeping
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#292D32]">
              <b>Helping businesses and accounting firms simplify their financial
              operations with accurate, organised and reliable remote
              bookkeeping support.</b>
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="rounded-md bg-[#173F63] px-7 py-4 text-center font-bold text-white transition hover:bg-white"
              >
                Discuss Your Requirements →
              </a>
              <a
                href="#services"
                className="rounded-md border border-[#173F63] px-7 py-4 text-center font-semibold text-[#142D4E] transition hover:bg-white hover:text-[#10243D]"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl border border-white bg-white/70 p-8 shadow-2xl">
              <p className="font-['Montserrat'] text-sm font-bold tracking-[0.15em] text-[#168F95]">
                YOUR BUSINESS. OUR SUPPORT.
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-snug text-[#142D4E]">
                Better organised books.
                <br />
                Better business decisions.
              </h2>
              <div className="my-8 h-px bg-[#142D4E]/20" />
               <div className="grid grid-cols-2 gap-5">
      {[
        ["1. ", "Bookkeeping"],
        ["2. ", "Reconciliation"],
        ["3. ", "AP & AR Support"],
        ["4. ", "Financial Reports"],
      ].map(([number, label]) => (
        <div key={number}>
          <span className="text-xl font-bold text-[#142D4E]">
            {number}
          </span>
          <span className="text-lg md:text-xl font-semibold text-[#142D4E]">
            {label}
          </span>
        </div>
      ))}
    </div>

    <div className="mt-8 rounded-lg bg-[#142D4E]/50 p-4">
      <p className="text-sm leading-6 text-[#FFFFFF]">
        <b>Remote accounting support for clients across the USA, UK and
        Australia</b>
      </p>
              </div>
            </div>
            <div className="absolute -right-5 -top-5 -z-0 h-28 w-28 rounded-full bg-[#B18A45]/30 blur-2xl" />
          </div>
        </div>
      </section>

      {/* Markets */}
      <section className="border-b border-slate-200 bg-[#F1F4F7] py-7">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-6 text-center md:justify-between">
          <p className="text-sm font-bold tracking-wider text-slate-500">
            SUPPORTING BUSINESSES ACROSS
          </p>
          {["🇺🇸 United States", "🇬🇧 United Kingdom", "🇦🇺 Australia"].map(
            (country) => (
              <p key={country} className="font-semibold text-[#142D4E]">
                {country}
              </p>
            )
          )}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-[#142D4E] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-[#B5DDEB]">
              WHAT WE DO
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Accounting Support That Works for Your Business
            </h2>
            <p className="mt-5 leading-7 text-[#DCE6F0]">
              Practical and flexible accounting back-office services designed
              to help you manage routine financial operations efficiently.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="group rounded-xl border border-white/20 bg-[#F1F4F7] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#B5DDEB] hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{service.icon}</span>
                  <span className="text-sm font-bold text-[#173F63]">
                    {service.number}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-[#142D4E]">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#40566D]">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="mt-6 inline-block text-sm font-bold text-[#173F63] transition group-hover:text-[#142D4E]"
                >
                  Enquire Now →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#F1F4F7] px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-[#173F63]">
              ABOUT LT GLOBAL
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#142D4E] sm:text-4xl">
              Making Accounting Operations Simpler and More Efficient
            </h2>
            <p className="mt-6 leading-8 text-slate-600">
              LT Global Accounting Services aims to provide dependable remote
              bookkeeping and accounting back-office support to businesses and
              accounting professionals.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              We believe that organised financial records, timely processing
              and clear communication are essential for effective business
              operations. Our focus is on understanding each client's
              requirements and delivering support through structured workflows.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-block rounded-md bg-[#142D4E] px-7 py-4 font-semibold text-white transition hover:bg-[#173F63]"
            >
              Let's Connect →
            </a>
          </div>

          <div className="rounded-2xl bg-[#142D4E] p-8 text-white shadow-xl sm:p-12">
            <p className="text-sm font-bold tracking-widest text-[#B5DDEB]">
              OUR COMMITMENT
            </p>
            <h3 className="mt-5 text-3xl font-bold">
              Your Numbers Deserve Attention.
            </h3>
            <p className="mt-5 leading-8 text-slate-300">
              Every transaction matters. We value accuracy, confidentiality,
              accountability and professional communication in every
              engagement.
            </p>
            <div className="mt-9 space-y-5">
              {[
                "Accuracy in every transaction",
                "Reliable and timely support",
                "Confidential handling of information",
                "Flexible service arrangements",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#B5DDEB] font-bold text-[#142D4E]">
                    ✓
                  </span>
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-[#142D4E] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-[#B5DDEB]">
              WHY LT GLOBAL
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              The Values Behind Our Service
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <div key={benefit.title} className="rounded-xl bg-[#1D3B5D] p-7">
                <span className="text-2xl font-extrabold text-[#B5DDEB]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#DCE6F0]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="bg-[#F1F4F7] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-[#173F63]">
              SIMPLE & STRUCTURED
            </p>
            <h2 className="mt-4 text-3xl font-bold text-[#142D4E] sm:text-4xl">
              How We Work
            </h2>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#142D4E] text-xl font-bold text-[#B5DDEB]">
                  {step.number}
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#142D4E]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#142D4E] px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold tracking-[0.2em] text-[#B5DDEB]">
            LET'S WORK TOGETHER
          </p>
          <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
            Looking for Reliable Bookkeeping Support?
          </h2>
          <p className="mt-5 leading-8 text-slate-300">
            Tell us about your accounting requirements. Let's explore how LT
            Global Accounting Services can support your business.
          </p>
          <a
            href="#contact"
            className="mt-9 inline-block rounded-md bg-[#B5DDEB] px-8 py-4 font-bold text-[#142D4E] transition hover:bg-white"
          >
            Start a Conversation →
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#F1F4F7] px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold tracking-[0.2em] text-[#173F63]">
            CONTACT US
          </p>
          <h2 className="mt-4 text-3xl font-bold text-[#142D4E] sm:text-4xl">
            Let's Discuss Your Requirements
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            Whether you are a small business owner or an accounting firm looking
            for reliable back-office support, we would be happy to hear from you.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="mailto:your@email.com?subject=Bookkeeping%20Service%20Enquiry"
              className="rounded-md bg-[#142D4E] px-8 py-4 font-semibold text-white transition hover:bg-[#173F63]"
            >
              ✉ Email Us
            </a>
            <a
              href="https://wa.me/910000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-slate-300 px-8 py-4 font-semibold text-[#142D4E] transition hover:bg-[#F5F7FA]"
            >
              WhatsApp Us
            </a>
          </div>

          <p className="mt-6 text-xs text-slate-500">
            Please replace the sample email address and WhatsApp number with
            your actual business contact details before publishing.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B1B2D] px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <p className="text-xl font-extrabold tracking-wide">LT GLOBAL</p>
            <p className="mt-1 text-xs tracking-[0.2em] text-[#B5DDEB]">
              ACCOUNTING SERVICES
            </p>
            <p className="mt-3 text-2xl text-[#DCE6F0]">
              Professional Bookkeeping & Accounting Support
            </p>
          </div>
          <div className="text-sm text-slate-400">
            <p>USA | UK | Australia</p>
            <p className="mt-2">
              © {new Date().getFullYear()} LT Global Accounting Services.
              All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
