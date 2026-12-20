import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Award,
  Truck,
  PackageCheck,
  CheckCircle2,
  Building2,
  Users,
  MapPin,
  Calendar,
  ArrowRight,
  ArrowUpRight,
  Microscope,
  Globe,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import heroInterior from "@/assets/hero-interior.jpg";
import heroServicing from "@/assets/hero-servicing.jpg";
import aboutHero from "@/assets/about-hero.jpg";

import accraBreweriesLogo from "@/assets/clients/accra-breweries.png";
import volticLogo from "@/assets/clients/voltic.png";
import barryCallebautLogo from "@/assets/clients/barry-callebaut.png";
import nutrifoodsLogo from "@/assets/clients/nutrifoods.png";
import cocaColaLogo from "@/assets/clients/coca-cola.png";
import ghanaWaterLogo from "@/assets/clients/ghana-water.png";
import wriLogo from "@/assets/clients/wri.png";
import ariLogo from "@/assets/clients/ari.png";
import chocomacLogo from "@/assets/clients/chocomac.png";
import bungeLogo from "@/assets/clients/bunge.png";
import promasidorLogo from "@/assets/clients/promasidor.png";
import plotLogo from "@/assets/clients/plot.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://lab-aid.com.gh/about" }],
    meta: [
      { title: "About Us — LAB-AID Limited Ghana" },
      {
        name: "description",
        content:
          "Learn about LAB-AID Limited's journey since 1998 as Ghana's trusted supplier of laboratory instruments, installation, and lifetime servicing.",
      },
      { property: "og:title", content: "About Us — LAB-AID Limited Ghana" },
      {
        property: "og:description",
        content:
          "Learn about LAB-AID Limited's journey since 1998 as Ghana's trusted supplier of laboratory instruments, installation, and lifetime servicing.",
      },
      { property: "og:url", content: "https://lab-aid.com.gh/about" },
    ],
  }),
  component: AboutPage,
});

const statsData = [
  { value: 25, suffix: "+", label: "Years in Operation", icon: Calendar },
  { value: 500, suffix: "+", label: "Laboratories Equipped", icon: Microscope },
  { value: 40, suffix: "+", label: "Global Brand Partners", icon: Globe },
  { value: 24, suffix: "h", label: "Technical Response", icon: Wrench },
];

function StatCard({
  value,
  suffix,
  label,
  icon: Icon,
  isVisible,
}: {
  value: number;
  suffix: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  isVisible: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      setCount(0);
      return;
    }

    let animationFrameId: number;
    let startTimestamp: number | null = null;
    const duration = 2000; // ~2 seconds

    // Smooth cubic easing: decelerates smoothly as it reaches the final number
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);

      const current = Math.round(easedProgress * value);
      setCount(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible, value]);

  return (
    <div className="group relative flex h-full min-h-[120px] sm:min-h-[130px] lg:min-h-[125px] xl:min-h-[150px] flex-col items-center justify-center rounded-2xl border border-blue-100/80 bg-white/85 p-4 sm:p-5 xl:p-6 text-center backdrop-blur-md shadow-[0_8px_30px_rgba(0,82,255,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white/95 hover:shadow-lift md:rounded-[22px]">
      <div className="mb-2 sm:mb-2.5 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-blue-50/80 text-[#0052ff] transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
      </div>
      <div className="font-display text-2xl sm:text-3xl xl:text-[38px] font-bold tracking-tight text-[#0a1945]">
        <span>{count}</span>
        <span className="ml-0.5 text-[#0052ff]">{suffix}</span>
      </div>
      <p className="mt-1 text-xs font-medium leading-snug text-slate-600 sm:text-sm">{label}</p>
    </div>
  );
}

function CompanyStats() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={statsRef}
      className="mt-10 sm:mt-12 lg:mt-10 xl:mt-14 grid grid-cols-2 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4"
    >
      {statsData.map((stat) => (
        <StatCard
          key={stat.label}
          value={stat.value}
          suffix={stat.suffix}
          label={stat.label}
          icon={stat.icon}
          isVisible={isVisible}
        />
      ))}
    </div>
  );
}

function AboutPage() {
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

  const clientShowcase = [
    {
      name: "Accra Breweries Limited",
      logo: accraBreweriesLogo,
      maxHeight: "max-h-12",
      maxWidth: "max-w-[110px]",
    },
    {
      name: "Voltic GH. Ltd.",
      logo: volticLogo,
      maxHeight: "max-h-9",
      maxWidth: "max-w-[95px]",
    },
    {
      name: "Barry Callebaut Ltd.",
      logo: barryCallebautLogo,
      maxHeight: "max-h-11",
      maxWidth: "max-w-[105px]",
    },
    {
      name: "Nutrifoods GH. Ltd.",
      logo: nutrifoodsLogo,
      maxHeight: "max-h-10",
      maxWidth: "max-w-[105px]",
    },
    {
      name: "Coca-Cola Bottling Company Ltd.",
      logo: cocaColaLogo,
      maxHeight: "max-h-10",
      maxWidth: "max-w-[105px]",
    },
    {
      name: "Ghana Water Company Ltd.",
      logo: ghanaWaterLogo,
      maxHeight: "max-h-11",
      maxWidth: "max-w-[105px]",
    },
    {
      name: "Water Research Institute (WRI)",
      logo: wriLogo,
      maxHeight: "max-h-10",
      maxWidth: "max-w-[95px]",
    },
    {
      name: "Animal Research Institute (ARI)",
      logo: ariLogo,
      maxHeight: "max-h-9",
      maxWidth: "max-w-[95px]",
    },
    {
      name: "Chocomac GH. Ltd.",
      logo: chocomacLogo,
      maxHeight: "max-h-9",
      maxWidth: "max-w-[105px]",
    },
    {
      name: "Bunge Loders Croklaan",
      logo: bungeLogo,
      maxHeight: "max-h-10",
      maxWidth: "max-w-[105px]",
    },
    {
      name: "Promasidor Ltd.",
      logo: promasidorLogo,
      maxHeight: "max-h-10",
      maxWidth: "max-w-[95px]",
    },
    {
      name: "Plot Enterprise Ltd.",
      logo: plotLogo,
      maxHeight: "max-h-9",
      maxWidth: "max-w-[105px]",
    },
  ];

  const pillars = [
    {
      icon: ShieldCheck,
      title: "100% Genuine Equipment",
      desc: "Direct sourcing from world-renowned scientific manufacturers with full factory warranties and certificates of conformity.",
    },
    {
      icon: Award,
      title: "Certified Local Engineers",
      desc: "Our Ghanaian engineers receive direct factory training, providing high-precision installation, IQ/OQ/PQ validation, and repairs.",
    },
    {
      icon: Truck,
      title: "Nationwide Deployment",
      desc: "Safe transport, unboxing, bench setup, and commissioning delivered across all 16 administrative regions of Ghana.",
    },
    {
      icon: PackageCheck,
      title: "Local Spare Parts Inventory",
      desc: "We stock critical filters, lamps, motors, boards, and seals in Accra to eliminate prolonged procurement lead times.",
    },
  ];

  return (
    <div className="bg-background">
      {/* =========================================================================
          1. HERO SECTION: Unified Light Hero with Laboratory Background & Statistics
          ========================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-slate-50 pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-14 xl:pt-36 xl:pb-20 border-b border-slate-100/70">
        {/* Full-width background image with right-alignment and white blend gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src={aboutHero}
            alt="Modern precision laboratory"
            fetchPriority="high"
            className="h-full w-full object-cover object-right md:object-[75%_center]"
            style={{
              transform: `translate3d(0, ${Math.min(scrollY * 0.08, 40)}px, 0)`,
              willChange: "transform",
              transition: "transform 0.075s ease-out",
            }}
          />
          {/* White-to-transparent gradient on the left so text is crisp and readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/10 lg:to-transparent" />
          <div className="absolute inset-0 bg-[#eef5fe]/10" />
        </div>

        {/* Subtle decorative accent layer matching unified design system */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute right-0 top-0 h-[420px] w-[500px] rounded-full bg-[radial-gradient(ellipse_at_top_right,rgba(24,100,255,0.05)_0%,transparent_65%)]" />
          <div className="absolute left-1/4 bottom-0 h-px w-80 bg-gradient-to-r from-transparent via-blue-200/50 to-transparent" />
        </div>

        <div className="container-x relative z-10">
          <div className="max-w-[720px] lg:max-w-[62%]">
            {/* Eyebrow pill */}
            <Reveal delay={0} duration={550} direction="up">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/60 bg-orange-50 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                About LAB-AID
              </div>
            </Reveal>

            {/* Headline */}
            <Reveal delay={110} duration={900} direction="up">
              <h1 className="mt-5 text-3xl sm:text-4xl lg:text-[44px] xl:text-[52px] font-light tracking-tight text-slate-900 lg:leading-[1.1] xl:leading-[1.1]">
                Partnering your laboratory{" "}
                <span className="font-bold text-slate-900">solutions since 1998.</span>
              </h1>
            </Reveal>

            {/* Thin accent line */}
            <Reveal delay={200} duration={700} direction="none">
              <div className="mt-5 h-px w-16 bg-gradient-to-r from-[#1864ff]/60 to-transparent" />
            </Reveal>

            {/* Supporting paragraph */}
            <Reveal delay={260} duration={900} direction="up">
              <p className="mt-4 max-w-2xl text-base text-slate-600 md:text-lg leading-relaxed">
                For over two decades, LAB-AID has empowered Ghanaian scientists, medical
                researchers, and corporate quality assurance teams with precision instrumentation
                and unwavering technical service.
              </p>
            </Reveal>
          </div>

          {/* Premium Animated Company Statistics Section */}
          <Reveal delay={340} duration={850} direction="up">
            <CompanyStats />
          </Reveal>
        </div>
      </section>

      {/* Our Story & History */}
      <section className="py-14 sm:py-18 lg:py-20 xl:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">Our History & Passion</p>
              <h2 className="mt-3 text-3xl font-light md:text-5xl text-foreground">
                From a humble beginning to Ghana's laboratory industry benchmark.
              </h2>
              <div className="mt-6 space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Since its inception in November 1998, Lab-Aid Ltd has embarked on an inspiring
                  journey of innovation and service excellence. Registered under Code 1963 (Act 179)
                  with the Registrar General's Department of Ghana, Lab-Aid Ltd has cemented its
                  position as one of the leading players in the laboratory equipment and supplies
                  industry.
                </p>
                <p>
                  We are not just an equipment supplier; we are a dynamic force that fuels
                  scientific exploration, clinical diagnosis, and industrial quality control. From
                  microscopes that unravel the mysteries of cellular life to analytical
                  spectrophotometers that ensure consumer safety in food and water, we provide the
                  foundational essentials that fuel national progress.
                </p>
                <p>
                  Our core activity revolves around supplying cutting-edge laboratory equipment,
                  precision instruments, certified chemicals, and culture media—backed by in-country
                  factory-certified engineers who install, calibrate, and service every system.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3 rounded-2xl bg-secondary p-4 text-xs font-medium text-foreground">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>Head Office: Kokomlemle, Royalt Castle Road, House No. 50, Accra, Ghana</span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <div className="overflow-hidden rounded-3xl shadow-lift border border-border">
                <img
                  src={heroInterior}
                  alt="Modern laboratory facility outfitted by LAB-AID Limited"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values / Why Choose Us */}
      <section className="bg-secondary/40 py-14 sm:py-18 lg:py-20 xl:py-28">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Why Choose LAB-AID</p>
            <h2 className="mt-3 text-3xl font-light md:text-5xl text-foreground">
              Built on precision, trust, and engineering excellence.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={idx * 70}>
                  <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:shadow-lift">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-foreground">{p.title}</h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed flex-1">
                      {p.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Champions of Progress — Client Showcase */}
      <section className="relative overflow-hidden bg-[#fbfcfe] py-14 sm:py-18 lg:py-20 xl:py-28">
        {/* Subtle decorative curved background shapes and dot patterns matching reference */}
        <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
          {/* Top-left soft blue curve */}
          <svg
            className="absolute -top-16 -left-16 h-[340px] w-[340px] text-[#e8f1fd] opacity-70 md:h-[500px] md:w-[500px]"
            viewBox="0 0 500 500"
            fill="none"
          >
            <path d="M0 0H500C380 90 280 190 190 300C110 400 60 460 0 500V0Z" fill="currentColor" />
          </svg>

          {/* Right edge soft blue curve */}
          <svg
            className="absolute top-1/4 -right-16 h-[400px] w-[400px] text-[#edf4fe] opacity-70 md:h-[600px] md:w-[600px]"
            viewBox="0 0 600 600"
            fill="none"
          >
            <path
              d="M600 0V600C500 500 400 400 300 280C200 160 120 70 0 0H600Z"
              fill="currentColor"
            />
          </svg>

          {/* Dotted matrix pattern on Left */}
          <div className="absolute top-1/3 left-6 hidden opacity-40 xl:block">
            <div className="grid grid-cols-6 gap-2.5">
              {Array.from({ length: 30 }).map((_, i) => (
                <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#0052ff]/30" />
              ))}
            </div>
          </div>

          {/* Dotted matrix pattern on Right */}
          <div className="absolute top-1/3 right-6 hidden opacity-40 xl:block">
            <div className="grid grid-cols-6 gap-2.5">
              {Array.from({ length: 30 }).map((_, i) => (
                <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#0052ff]/30" />
              ))}
            </div>
          </div>
        </div>

        <div className="container-x relative z-10">
          <Reveal className="mx-auto max-w-4xl text-center">
            {/* Small Capsule with thin horizontal lines */}
            <div className="flex items-center justify-center gap-3">
              <span className="h-[1px] w-8 sm:w-12 bg-blue-200" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em] text-[#0052ff]">
                OUR CLIENTS
              </span>
              <span className="h-[1px] w-8 sm:w-12 bg-blue-200" aria-hidden="true" />
            </div>

            {/* Main Heading: Champions of Progress */}
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0a1945] sm:text-4xl md:text-5xl lg:text-6xl">
              Champions of <span className="text-[#0052ff] italic font-serif">Progress</span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="mt-5 text-xs sm:text-sm md:text-[15px] leading-relaxed text-muted-foreground max-w-3xl mx-auto">
              Among our esteemed clientele, we proudly count Accra Breweries Ltd, Voltic GH. Ltd,
              Barry Callebaut Ltd, Nutrifoods GH. Ltd, Coca-Cola Bottling Company Ltd., Ghana Water
              Company Ltd, Water Research Institute, Animal Research Institute, Chocomac Gh. Ltd,
              Bunge Loders Croklaan, Promasidor Ltd, Plot Enterprise Ltd, Universities, Secondary
              schools, and a multitude of others.
            </p>
          </Reveal>

          {/* Client Logo Showcase Grid: 6 columns on desktop (2 rows of 6), 3 on tablet, 2 on mobile */}
          <div className="mt-12 sm:mt-16">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-6">
              {clientShowcase.map((client, idx) => (
                <Reveal key={client.name} delay={idx * 30}>
                  <div className="group relative flex h-24 sm:h-28 items-center justify-center rounded-2xl md:rounded-[22px] border border-slate-100 bg-white p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)] hover:border-blue-100/80">
                    <img
                      src={client.logo}
                      alt={`${client.name} Logo`}
                      className={`h-auto w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${client.maxWidth} ${client.maxHeight}`}
                      loading="lazy"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Action CTA */}
          <Reveal delay={150} className="mt-14 sm:mt-16">
            <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-ink p-8 text-ink-foreground md:flex-row md:p-12">
              <div className="max-w-xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Ready to Collaborate?
                </span>
                <h3 className="mt-2 text-2xl font-light md:text-3xl">
                  Equip your laboratory with proven Ghanaian expertise.
                </h3>
                <p className="mt-2 text-xs text-ink-foreground/70">
                  Connect with our technical sales engineers for proforma quotations, site visits,
                  or service agreements.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="btn-interactive rounded-full border border-ink-foreground/30 px-6 py-3.5 text-xs font-semibold text-ink-foreground transition-colors hover:bg-ink-foreground/10"
                >
                  View Catalogue
                </Link>
                <Link
                  to="/contact"
                  className="btn-interactive rounded-full bg-primary px-6 py-3.5 text-xs font-semibold text-primary-foreground transition-all hover:shadow-lift"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
