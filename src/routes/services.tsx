import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Wrench,
  ShieldCheck,
  Gauge,
  Headphones,
  CalendarCheck,
  Settings2,
  PackageCheck,
  CheckCircle2,
  Clock,
  Award,
  Phone,
  Mail,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import heroServicing from "@/assets/hero-servicing.jpg";
import servicesHero from "@/assets/services-hero.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://lab-aid.com.gh/services" }],
    meta: [
      {
        title: "Servicing, Calibration & Technical Support — LAB-AID Limited Ghana",
      },
      {
        name: "description",
        content:
          "Factory-trained local engineers providing installation, traceable calibration, preventive maintenance, and genuine spare parts across Ghana.",
      },
      {
        property: "og:title",
        content: "Servicing, Calibration & Technical Support — LAB-AID Limited Ghana",
      },
      {
        property: "og:description",
        content:
          "Factory-trained local engineers providing installation, traceable calibration, preventive maintenance, and genuine spare parts across Ghana.",
      },
      { property: "og:url", content: "https://lab-aid.com.gh/services" },
    ],
  }),
  component: ServicesPage,
});

const servicePillars = [
  {
    icon: Settings2,
    title: "Installation & Commissioning",
    tagline: "Precision setup from day one",
    description:
      "Our certified engineers conduct pre-installation site inspections, power and ventilation verification, bench leveling, and execute standard IQ/OQ/PQ validation protocols.",
    deliverables: [
      "Site utility readiness inspection",
      "Safe unboxing & mechanical assembly",
      "IQ/OQ/PQ installation qualification documentation",
      "Hands-on operator and laboratory technician training",
    ],
  },
  {
    icon: Gauge,
    title: "Traceable Calibration",
    tagline: "Certified accuracy for audits & accreditation",
    description:
      "We provide NIST and ISO-traceable calibration for analytical balances, spectrophotometers, incubators, ovens, and micropipettes, complete with documentation for FDA Ghana, EPA, and ISO audits.",
    deliverables: [
      "Multipoint temperature & humidity mapping",
      "Analytical balance metrological calibration",
      "Photometric and wavelength accuracy verification",
      "Detailed certificates for internal & external audits",
    ],
  },
  {
    icon: CalendarCheck,
    title: "Preventive Maintenance Plans",
    tagline: "Minimize unexpected downtime",
    description:
      "Tailored annual and bi-annual service agreements that maximize equipment lifespan, maintain precision tolerances, and catch mechanical wear before failures occur.",
    deliverables: [
      "Scheduled bi-annual or quarterly maintenance visits",
      "Lubrication, optical alignment, and filter replacements",
      "Electrical safety and grounding checks",
      "Priority response dispatch for contract holders",
    ],
  },
  {
    icon: Wrench,
    title: "Emergency Repairs & Genuine Parts",
    tagline: "Fast diagnostics with authentic OEM components",
    description:
      "When an instrument stops running, our engineers respond rapidly. We maintain an inventory of critical spare parts locally in Accra to keep laboratory downtime to hours, not months.",
    deliverables: [
      "Rapid fault isolation and electronic diagnostics",
      "Original manufacturer spare parts (OEM guaranteed)",
      "Board-level repair and motor/rotor replacement",
      "Post-repair functional verification and testing",
    ],
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Log Request",
    desc: "Submit your instrument issue or calibration requirement via our hotline or online portal.",
  },
  {
    step: "02",
    title: "Diagnostic Review",
    desc: "Our technical team reviews error codes, model numbers, and symptom logs within 2 to 4 hours.",
  },
  {
    step: "03",
    title: "Engineer Dispatch",
    desc: "A certified technician arrives on-site equipped with calibration tools and common spare parts.",
  },
  {
    step: "04",
    title: "Certification",
    desc: "Work is executed, tested, and validated with a formal technical report and calibration certificate.",
  },
];

function ServicesPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-background">
      {/* =========================================================================
          1. HERO SECTION: Unified Light Hero with Laboratory Servicing Imagery
          ========================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-slate-50 pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-14 xl:pt-36 xl:pb-20 border-b border-slate-100/70">
        {/* Full-width background image with right-alignment and white blend gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src={servicesHero}
            alt="Advanced laboratory research environment"
            fetchPriority="high"
            className="h-full w-full object-cover object-right md:object-[75%_center]"
            style={{
              transform: `translate3d(0, ${Math.min(scrollY * 0.08, 40)}px, 0)`,
              willChange: "transform",
              transition: "transform 0.075s ease-out",
            }}
          />
          {/* Subtle light-blue/white gradient overlay ensuring text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/10 lg:to-transparent" />
          <div className="absolute inset-0 bg-[#eef5fe]/10" />
        </div>

        {/* Subtle decorative accent layer matching unified design system */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute right-0 top-0 h-[420px] w-[500px] rounded-full bg-[radial-gradient(ellipse_at_top_right,rgba(24,100,255,0.05)_0%,transparent_65%)]" />
          <div className="absolute left-1/4 bottom-0 h-px w-80 bg-gradient-to-r from-transparent via-blue-200/50 to-transparent" />
        </div>

        <div className="container-x relative z-10 grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            {/* Eyebrow pill */}
            <Reveal delay={0} duration={550} direction="up">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/60 bg-orange-50 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                Technical Services
              </div>
            </Reveal>

            {/* Headline */}
            <Reveal delay={110} duration={900} direction="up">
              <h1 className="mt-5 text-3xl sm:text-4xl lg:text-[44px] xl:text-[52px] font-light tracking-tight text-slate-900 lg:leading-[1.1] xl:leading-[1.1]">
                Expert care for instruments{" "}
                <span className="font-bold text-slate-900">that matter.</span>
              </h1>
            </Reveal>

            {/* Thin accent line */}
            <Reveal delay={200} duration={700} direction="none">
              <div className="mt-5 h-px w-16 bg-gradient-to-r from-[#1864ff]/60 to-transparent" />
            </Reveal>

            {/* Supporting paragraph */}
            <Reveal delay={260} duration={900} direction="up">
              <p className="mt-4 max-w-xl text-base text-slate-600 md:text-lg leading-relaxed">
                A laboratory is only as reliable as its instruments. Our factory-trained Ghanaian
                engineers install, calibrate, and service precision equipment so your discoveries
                never stop.
              </p>
            </Reveal>

            {/* Action buttons */}
            <Reveal delay={340} duration={850} direction="up">
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="btn-interactive group inline-flex items-center gap-2 rounded-xl bg-[#1864ff] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:bg-[#0f54de] hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5"
                >
                  Book a service visit{" "}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href="tel:+233559934740"
                  className="btn-interactive inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-xs backdrop-blur-md transition-all duration-300 hover:border-slate-300 hover:bg-white hover:-translate-y-0.5"
                >
                  <Phone className="h-4 w-4 text-[#1864ff]" /> 055 993 4740
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Refined, less visually busy floating card */}
          <div className="lg:col-span-5">
            <Reveal direction="right" delay={180} duration={850} scale>
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2.5 shadow-xl shadow-blue-900/5 transition-all duration-300 hover:shadow-2xl hover:border-blue-200">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={heroServicing}
                    alt="LAB-AID certified engineer servicing laboratory analyzer"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-[70%_center] lg:aspect-[4/3] xl:aspect-[5/4] transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />

                  {/* Streamlined response pill */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-white/95 p-3.5 backdrop-blur-md shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#1864ff] text-white">
                        <Headphones className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900">24-Hour Service Dispatch</p>
                        <p className="truncate text-[11px] text-slate-600">
                          Accra-based engineers for nationwide deployment
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4 Pillars Grid */}
      <section className="py-14 sm:py-18 lg:py-20 xl:py-28">
        <div className="container-x">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow">Comprehensive Capabilities</p>
              <h2 className="mt-3 text-3xl font-light md:text-5xl text-foreground">
                Lifetime engineering support for every instrument.
              </h2>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {servicePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 80}>
                  <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-8 shadow-soft transition-all duration-300 hover:shadow-lift">
                    <div className="flex items-center gap-4">
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-secondary text-primary">
                        <Icon className="h-7 w-7" />
                      </span>
                      <div>
                        <h3 className="text-2xl font-medium text-foreground">{pillar.title}</h3>
                        <p className="text-xs font-semibold text-accent uppercase tracking-wider mt-0.5">
                          {pillar.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
                      {pillar.description}
                    </p>

                    <div className="mt-8 border-t border-border pt-6">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                        Key Deliverables:
                      </h4>
                      <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                        {pillar.deliverables.map((item, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-4">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
                      >
                        Inquire about this service <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Workflow */}
      <section className="bg-secondary/40 py-14 sm:py-18 lg:py-20 xl:py-28">
        <div className="container-x">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="eyebrow">Our Workflow</p>
            <h2 className="mt-3 text-3xl font-light md:text-5xl">
              How we resolve your laboratory needs.
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              A structured, reliable technical protocol designed to minimize lab downtime.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((s, idx) => (
              <Reveal key={s.step} delay={idx * 80}>
                <div className="rounded-3xl border border-border bg-card p-6 shadow-soft h-full">
                  <span className="font-display text-4xl font-light text-primary">{s.step}</span>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Service Contract CTA */}
          <Reveal delay={200} className="mt-16">
            <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-ink p-8 text-ink-foreground md:flex-row md:p-12">
              <div className="max-w-xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Preventive Care Contracts
                </span>
                <h3 className="mt-2 text-2xl font-light md:text-3xl">
                  Protect your capital investment with an annual PM plan.
                </h3>
                <p className="mt-2 text-xs text-ink-foreground/70">
                  Scheduled inspections, routine calibrations, and discounted replacement parts for
                  corporate and university faculties.
                </p>
              </div>
              <Link
                to="/contact"
                className="btn-interactive inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift"
              >
                Request Service Agreement <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
