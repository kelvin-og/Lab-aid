import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Wrench,
  ShieldCheck,
  Gauge,
  Truck,
  Award,
  CalendarCheck,
  Settings2,
  PackageCheck,
  Factory,
  FlaskConical,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Calendar,
  Microscope,
  Globe,
  Box,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useDragScroll } from "@/lib/use-drag-scroll";

import heroInstruments from "@/assets/hero-scientific-instruments.jpg";
import heroMicroscopeLab from "@/assets/hero-microscope-lab.jpg";
import heroServicing from "@/assets/hero-servicing.jpg";
import servicingHandsImg from "@/assets/services-technician-hands.jpg";
import heroInterior from "@/assets/hero-interior.jpg";

// Product images from the new catalogue
// Categories grid
import catAnalytical from "@/assets/products/p-centrifuge-benchtop.jpg";
import catMicroscopy from "@/assets/products/p-turbidity-meter.jpg";
import catIncubator from "@/assets/products/p-incubator-range.jpg";
import catStirrer from "@/assets/products/p-stirrer-hotplate-magnetic.jpg";
import catGlassware from "@/assets/products/p-gw-beakers.jpg";
// Featured products — all from Instruments section
import featBalance from "@/assets/products/p-balance-analytical.jpg";
import featPhMeter from "@/assets/products/p-ph-meter-benchtop.jpg";
import featColorimeter from "@/assets/products/p-colorimeter-single.jpg";
import featThermometer from "@/assets/products/p-thermometer-infrared.jpg";

import mrsScientificLogo from "@/assets/collaborators/mrs-scientific.png";
import biobaseLogo from "@/assets/collaborators/biobase.png";
import labboxLogo from "@/assets/collaborators/labbox.png";
import palintestLogo from "@/assets/collaborators/palintest.png";
import chmLogo from "@/assets/collaborators/chm.png";
import milwaukeeLogo from "@/assets/collaborators/milwaukee.png";
import hachLogo from "@/assets/collaborators/hach.png";
import tLogo from "@/assets/collaborators/t-logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://lab-aid.com.gh/" }],
    meta: [
      {
        title: "LAB-AID Limited — Laboratory Equipment Supply & Servicing in Ghana",
      },
      {
        name: "description",
        content:
          "LAB-AID Limited supplies, installs and services precision laboratory equipment for hospitals, universities and industry across Ghana.",
      },
      {
        property: "og:title",
        content: "LAB-AID Limited — Laboratory Equipment Supply & Servicing in Ghana",
      },
      {
        property: "og:description",
        content:
          "LAB-AID Limited supplies, installs and services precision laboratory equipment for hospitals, universities and industry across Ghana.",
      },
      { property: "og:url", content: "https://lab-aid.com.gh/" },
    ],
  }),
  component: HomePage,
});

const slides = [
  {
    img: heroInstruments,
    eyebrow: "Laboratory Equipment",
    title: "Precision, engineered\nfor every bench.",
    text: "Centrifuges, balances and analytical instruments from the world's leading manufacturers.",
    ctaText: "Explore equipment",
    ctaLink: "/products",
  },
  {
    img: heroMicroscopeLab,
    eyebrow: "Scientific Instruments",
    title: "See further.\nMeasure finer.",
    text: "Research-grade microscopy and imaging systems for clinical and academic laboratories.",
    ctaText: "View microscopes",
    ctaLink: "/products",
  },
  {
    img: heroServicing,
    eyebrow: "Servicing & Calibration",
    title: "Expert care,\nright here in Ghana.",
    text: "Certified local engineers keeping your instruments accurate, compliant and running.",
    ctaText: "Explore services",
    ctaLink: "/services",
  },
  {
    img: heroInterior,
    eyebrow: "Complete Laboratories",
    title: "Modern labs,\nfully equipped.",
    text: "From planning to installation, we outfit laboratories that are ready for discovery.",
    ctaText: "About our company",
    ctaLink: "/about",
  },
];

function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % slides.length), 5000);
    return () => clearTimeout(t);
  }, [i]);

  const cur = slides[i]!;
  const go = (d: number) => setI((v) => (v + d + slides.length) % slides.length);

  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[580px] lg:min-h-[620px] xl:min-h-[700px] 2xl:min-h-[760px] overflow-hidden bg-ink"
    >
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
            idx === i ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={idx !== i}
        >
          <img
            src={s.img}
            alt={s.eyebrow}
            width={1920}
            height={1088}
            fetchPriority={idx === 0 ? "high" : "low"}
            loading={idx === 0 ? "eager" : "lazy"}
            className={`h-full w-full object-cover ${idx === i ? "animate-kenburns" : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent md:hidden" />
        </div>
      ))}

      <div className="container-x relative flex h-full flex-col justify-end pb-24 sm:pb-28 lg:pb-24 xl:pb-28 md:justify-center md:pb-0">
        <div key={i} className="max-w-2xl text-ink-foreground">
          <p className="animate-rise mb-4 sm:mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-ink-foreground/80">
            <span className="h-px w-10 bg-accent" />
            {cur.eyebrow}
          </p>
          <h1
            className="animate-rise whitespace-pre-line text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5rem] 2xl:text-8xl font-light leading-[1.04] lg:leading-[1.02]"
            style={{ animationDelay: "120ms" }}
          >
            {cur.title}
          </h1>
          <p
            className="animate-rise mt-5 sm:mt-7 max-w-lg text-base sm:text-lg text-ink-foreground/75"
            style={{ animationDelay: "240ms" }}
          >
            {cur.text}
          </p>
          <div
            className="animate-rise mt-8 sm:mt-10 flex flex-wrap gap-3"
            style={{ animationDelay: "360ms" }}
          >
            <Link
              to={cur.ctaLink}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 sm:py-4 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift"
            >
              {cur.ctaText}{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/30 px-7 py-3.5 sm:py-4 text-sm font-semibold text-ink-foreground backdrop-blur-md transition-colors hover:bg-ink-foreground/10"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </div>

      {/* Progress & Slide controls */}
      <div className="container-x absolute inset-x-0 bottom-6 sm:bottom-8 flex items-end justify-between gap-6">
        <div className="flex flex-1 gap-3">
          {slides.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className="group flex-1 max-w-40 text-left"
              aria-label={`Slide ${idx + 1}`}
            >
              <div className="h-[2px] overflow-hidden bg-ink-foreground/25">
                {idx === i && <div key={i} className="h-full bg-ink-foreground animate-progress" />}
                {idx < i && <div className="h-full bg-ink-foreground" />}
              </div>
              <span
                className={`mt-3 hidden text-xs font-medium transition-colors md:block ${
                  idx === i
                    ? "text-ink-foreground"
                    : "text-ink-foreground/50 group-hover:text-ink-foreground/80"
                }`}
              >
                0{idx + 1} — {s.eyebrow}
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {(
            [
              [-1, ChevronLeft],
              [1, ChevronRight],
            ] as const
          ).map(([d, Icon]) => (
            <button
              key={d}
              onClick={() => go(d)}
              aria-label={d < 0 ? "Previous slide" : "Next slide"}
              className="grid h-12 w-12 place-items-center rounded-full border border-ink-foreground/30 text-ink-foreground backdrop-blur-md transition-all hover:bg-ink-foreground hover:text-ink"
            >
              <Icon className="h-5 w-5" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

const introStats = [
  { value: 25, suffix: "+", label: "Years serving Ghana", icon: Calendar },
  { value: 500, suffix: "+", label: "Laboratories equipped", icon: Microscope },
  { value: 24, suffix: "h", label: "Service response", icon: Gauge },
  { value: 40, suffix: "+", label: "Global brand partners", icon: Globe },
];

function IntroStatCard({
  value,
  suffix,
  label,
  icon: Icon,
  isVisible,
  delay = 0,
}: {
  value: number;
  suffix: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  isVisible: boolean;
  delay?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      setCount(0);
      return;
    }

    // Respect prefers-reduced-motion — show final value immediately
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return;
    }

    let raf: number;
    let startTs: number | null = null;
    const duration = 2000;
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (ts: number) => {
      if (!startTs) startTs = ts;
      const progress = Math.min((ts - startTs) / duration, 1);
      setCount(Math.round(easeOutCubic(progress) * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
      else setCount(value);
    };

    const timer = setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [isVisible, value, delay]);

  return (
    <div className="group flex h-full items-center gap-3 rounded-xl border border-slate-200/70 bg-white/80 px-4 py-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200/80 hover:bg-white hover:shadow-[0_6px_20px_rgba(24,100,255,0.07)]">
      {/* Icon */}
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1864ff] transition-all duration-300 group-hover:bg-[#1864ff] group-hover:text-white">
        <Icon className="h-4 w-4" />
      </div>
      {/* Number + label stacked */}
      <div className="min-w-0">
        <div className="font-display text-xl font-semibold leading-none tracking-tight text-slate-900">
          {count}
          <span className="text-[#1864ff]">{suffix}</span>
        </div>
        <p className="mt-0.5 truncate text-[11px] font-medium leading-tight text-slate-500">
          {label}
        </p>
      </div>
    </div>
  );
}

function Intro() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  // Track whether the stats strip has entered view (for the CSS entrance)
  const [statsEntered, setStatsEntered] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStatsVisible(true);
          setStatsEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden py-12 sm:py-16 lg:py-18 xl:py-20">
      {/* Subtle icy-blue atmospheric glow — preserves existing background exactly */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-0 h-[450px] w-[500px] rounded-full bg-[radial-gradient(ellipse_at_top_right,rgba(24,100,255,0.04)_0%,transparent_65%)]" />
        <div className="absolute bottom-0 left-0 h-[280px] w-[360px] rounded-full bg-[radial-gradient(ellipse_at_bottom_left,rgba(219,234,254,0.3)_0%,transparent_70%)]" />
      </div>

      <div className="container-x space-y-8 sm:space-y-10 lg:space-y-12">
        {/* ── TOP ROW: Text (left ~58%) + Compact Image (right ~42%) ── */}
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
          {/* LEFT — copy (7 cols on desktop) */}
          <div className="flex flex-col lg:col-span-7 xl:col-span-7">
            {/* Eyebrow */}
            <Reveal delay={0} duration={550} direction="up">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/60 bg-orange-50 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                About LAB-AID
              </div>
            </Reveal>

            {/* Headline */}
            <Reveal delay={100} duration={850} direction="up">
              <h2 className="mt-5 text-2xl sm:text-3xl lg:text-[2.25rem] xl:text-[2.5rem] font-light leading-[1.15] tracking-tight text-slate-900 lg:leading-[1.12]">
                Ghana's trusted partner for{" "}
                <span className="font-semibold text-[#1864ff]">laboratory equipment</span>,
                installation, and lifetime servicing —{" "}
                <span className="text-slate-700">so your science never stops.</span>
              </h2>
            </Reveal>

            {/* Thin accent rule */}
            <Reveal delay={190} duration={600} direction="none">
              <div className="mt-5 h-px w-14 bg-gradient-to-r from-[#1864ff]/60 to-transparent" />
            </Reveal>

            {/* Description */}
            <Reveal delay={240} duration={850} direction="up">
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-600 md:text-[17px]">
                Since 1998, LAB-AID Limited has supplied hospitals, universities, research
                institutes, and beverage and food factories with genuine instruments from
                world-leading manufacturers — backed by local engineers who install, calibrate, and
                maintain every system.
              </p>
            </Reveal>

            {/* Single CTA */}
            <Reveal delay={320} duration={700} direction="up">
              <div className="mt-7">
                <Link
                  to="/about"
                  className="btn-interactive group inline-flex items-center gap-2.5 rounded-xl bg-[#1864ff] px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:bg-[#0f54de] hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5"
                >
                  Learn More About Our Journey
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* RIGHT — Compact Balanced Laboratory photograph (5 cols on desktop, ~17% narrower, landscape-oriented) */}
          <div className="lg:col-span-5 xl:col-span-5">
            <Reveal delay={180} duration={900} direction="right" scale>
              <div className="relative mx-auto w-full max-w-[480px] lg:max-w-none">
                {/* Blue glow behind image */}
                <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(24,100,255,0.08)_0%,transparent_70%)]" />

                <div className="relative overflow-hidden rounded-2xl sm:rounded-[1.5rem] border border-blue-100/70 shadow-[0_16px_40px_-10px_rgba(24,100,255,0.12)] transition-all duration-500 hover:shadow-[0_24px_50px_-10px_rgba(24,100,255,0.18)]">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="Professional laboratory cinematic showcase"
                    className="aspect-[16/10] max-h-[340px] sm:max-h-[380px] lg:max-h-[390px] w-full object-cover object-[center_40%] sm:object-[center_32%]"
                  >
                    <source
                      src={`${import.meta.env.BASE_URL}videos/lab-cinematic.mp4.mp4`}
                      type="video/mp4"
                    />
                  </video>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1a4a]/26 via-transparent to-[#1864ff]/5" />

                  {/* Proportionate floating credential badge */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                    <div className="flex items-center gap-2.5 rounded-xl border border-white/30 bg-white/92 p-2.5 sm:p-3 backdrop-blur-md shadow-sm">
                      <span className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg bg-[#1864ff] text-white shadow-sm">
                        <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] sm:text-xs font-bold text-slate-900 leading-tight">
                          Factory-Certified Engineers
                        </p>
                        <p className="truncate text-[10px] sm:text-[11px] text-slate-500 leading-tight mt-0.5">
                          IQ/OQ/PQ validated installations nationwide
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subtle Accent dots */}
                <div className="absolute -right-2 -top-2 h-5 w-5 rounded-full border-2 border-white bg-[#1864ff] shadow-md shadow-blue-500/30" />
                <div className="absolute -right-4 top-5 h-2.5 w-2.5 rounded-full bg-orange-400 shadow-sm" />
              </div>
            </Reveal>
          </div>
        </div>

        {/* ── BOTTOM ROW: Horizontal statistics strip (4 in a row on desktop/tablet, 2x2 grid on mobile) ── */}
        <div
          ref={statsRef}
          className={`grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            statsEntered ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          {introStats.map((stat, idx) => (
            <IntroStatCard
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              icon={stat.icon}
              isVisible={statsVisible}
              delay={idx * 70}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const categories = [
  {
    name: "Centrifugation",
    count: "Benchtop, Micro & Ultracentrifuges",
    img: catAnalytical,
    span: "md:col-span-2 md:row-span-2",
  },
  {
    name: "Microscopy & Water Quality",
    count: "Turbidity, Conductivity & Photometers",
    img: catMicroscopy,
    span: "",
  },
  {
    name: "Incubators & Ovens",
    count: "PID Controlled Heating Chambers",
    img: catIncubator,
    span: "",
  },
  {
    name: "Mixing & Heating",
    count: "Magnetic Stirrers & Hotplates",
    img: catStirrer,
    span: "",
  },
  {
    name: "Glassware & Apparatus",
    count: "ISO Class A Borosilicate 3.3",
    img: catGlassware,
    span: "",
  },
];

function Categories() {
  const scrollRef = useDragScroll<HTMLDivElement>();

  return (
    <section className="relative bg-secondary/40 py-16 sm:py-20 lg:py-24 xl:py-32">
      <div className="container-x">
        <div className="mb-10 sm:mb-14 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow">Product Categories</p>
            <h2 className="mt-4 max-w-xl text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light">
              Everything your lab needs.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              View full catalogue{" "}
              <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* ── Mobile: Horizontal Swipe Carousel (86vw per card, scroll-snap, hidden scrollbar)
            ── Tablet & Desktop (sm+): Balanced Multi-Column Bento Grid ── */}
        <div
          ref={scrollRef}
          className="overflow-x-auto no-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible"
        >
          <div className="flex flex-nowrap gap-3.5 sm:grid sm:grid-cols-2 md:grid-cols-4 sm:auto-rows-[240px] md:auto-rows-[260px] xl:auto-rows-[280px] sm:gap-4 pb-3 sm:pb-0">
            {categories.map((c, k) => (
              <Reveal
                key={c.name}
                delay={k * 70}
                className={`mobile-snap-card w-[86vw] shrink-0 snap-start h-[250px] sm:h-auto sm:w-auto sm:shrink ${c.span}`}
              >
                <Link
                  to="/products"
                  className="group relative block h-full w-full overflow-hidden rounded-3xl bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift"
                >
                  <img
                    src={c.img}
                    alt={c.name}
                    loading="lazy"
                    draggable={false}
                    className="pointer-events-none select-none h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div className="rounded-2xl bg-card/85 px-4 py-3 backdrop-blur-xl">
                      <h3 className="text-base font-medium md:text-lg">{c.name}</h3>
                      <p className="text-xs text-muted-foreground">{c.count}</p>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-card text-foreground transition-all duration-500 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
            {/* Trailing spacer for smooth end-of-carousel padding on mobile */}
            <div className="w-1 shrink-0 sm:hidden" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

const featured = [
  {
    name: "Analytical Balance",
    tag: "Balances",
    spec: "0.0001 g readability · 220 g capacity",
    img: featBalance,
  },
  {
    name: "Benchtop pH Meter",
    tag: "pH Meters",
    spec: "5-point calibration · GLP data storage",
    img: featPhMeter,
  },
  {
    name: "Colorimeter",
    tag: "Colorimeters",
    spec: "420 – 700 nm · Absorbance & transmittance",
    img: featColorimeter,
  },
  {
    name: "Infrared Thermometer",
    tag: "Thermometers",
    spec: "Non-contact · Up to +550 °C · 12:1 ratio",
    img: featThermometer,
  },
];

function Featured() {
  const scrollRef = useDragScroll<HTMLDivElement>();

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 xl:py-32">
      <div className="container-x">
        <Reveal className="mb-14 text-center">
          <p className="eyebrow">Featured Equipment</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light">
            Instruments built to perform.
          </h2>
        </Reveal>

        {/* ── Mobile: Horizontal Swipe Carousel (86vw per card, scroll-snap, hidden scrollbar)
            ── Tablet & Desktop (sm+): 2-col / 4-col grid ── */}
        <div
          ref={scrollRef}
          className="overflow-x-auto no-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible"
        >
          <div className="flex flex-nowrap gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 pb-3 sm:pb-0">
            {featured.map((p, k) => (
              <Reveal
                key={p.name}
                delay={k * 90}
                className="mobile-snap-card w-[86vw] shrink-0 snap-start sm:w-auto sm:shrink"
              >
                <article className="group flex h-full flex-col rounded-3xl border border-border bg-card p-3 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary">
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      draggable={false}
                      className="pointer-events-none select-none h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-card/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider backdrop-blur">
                      {p.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-lg font-medium leading-snug">{p.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.spec}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        In stock, Accra
                      </span>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
                      >
                        Enquire{" "}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
            {/* Trailing spacer for smooth end-of-carousel padding on mobile */}
            <div className="w-1 shrink-0 sm:hidden" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/products"
            hash="instruments"
            className="btn-interactive inline-flex items-center gap-2 rounded-full border border-border bg-card px-8 py-3.5 text-sm font-semibold text-foreground shadow-soft hover:border-primary hover:text-primary"
          >
            Explore all instruments <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const serviceHighlights = [
  {
    icon: Settings2,
    title: "Installation & Commissioning",
  },
  {
    icon: FlaskConical,
    title: "Calibration",
  },
  {
    icon: Wrench,
    title: "Preventive Maintenance",
  },
  {
    icon: Box,
    title: "Repairs & Spare Parts",
  },
];

function ServicesSnapshot() {
  return (
    <section className="relative overflow-hidden bg-[#040814] py-14 sm:py-16 lg:py-20 min-h-[540px] lg:min-h-[580px] flex items-center text-white">
      {/* ── Ambient Glowing Blue Background Waves & Lighting ── */}
      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        {/* Top-left organic glowing blue wave sweep */}
        <div className="absolute -left-28 -top-28 h-[380px] w-[440px] rounded-full bg-[radial-gradient(ellipse_at_top_left,rgba(24,100,255,0.18)_0%,rgba(14,50,150,0.06)_45%,transparent_70%)] blur-[30px]" />

        {/* Bottom-left subtle blue curve glow */}
        <div className="absolute -bottom-24 -left-20 h-[300px] w-[380px] rounded-full bg-[radial-gradient(ellipse_at_bottom_left,rgba(24,100,255,0.14)_0%,transparent_65%)] blur-[35px]" />

        {/* Ambient backlight glow behind servicing photograph */}
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 h-[400px] w-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(24,100,255,0.14)_0%,rgba(24,100,255,0.03)_50%,transparent_75%)] blur-[50px]" />

        {/* Top-right corner soft blue ambient accent */}
        <div className="absolute -right-16 -top-16 h-[260px] w-[300px] rounded-full bg-[radial-gradient(ellipse_at_top_right,rgba(0,180,255,0.1)_0%,transparent_65%)] blur-[35px]" />

        {/* Subtle flowing futuristic background wave curves — softened prominence */}
        <svg
          className="absolute inset-0 h-full w-full opacity-12"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 600"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-100 80 C 250 -40, 500 180, 850 60 C 1150 -40, 1350 140, 1600 80"
            stroke="url(#blueWaveGrad1)"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          <path
            d="M-80 520 C 300 420, 600 620, 950 480 C 1250 360, 1400 560, 1600 500"
            stroke="url(#blueWaveGrad2)"
            strokeWidth="1.2"
          />
          <defs>
            <linearGradient id="blueWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1864ff" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#00d2ff" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#1864ff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="blueWaveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1864ff" stopOpacity="0" />
              <stop offset="50%" stopColor="#1864ff" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#00d2ff" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container-x relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center xl:gap-12">
          {/* ── Left Column: Content & 4 Service Highlights (7 cols on desktop) ── */}
          <div className="flex flex-col lg:col-span-7 xl:col-span-7">
            {/* Orange Eyebrow */}
            <Reveal delay={0} duration={500} direction="up">
              <div className="flex items-center gap-2">
                <span className="h-0.5 w-5 rounded-full bg-orange-500" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-400">
                  OUR SERVICES
                </span>
              </div>
            </Reveal>

            {/* Headline */}
            <Reveal delay={90} duration={750} direction="up">
              <h2 className="mt-3 text-2xl font-light tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-[1.16]">
                Precision support <br className="hidden sm:inline" />
                for every <span className="font-semibold text-[#1864ff]">laboratory.</span>
              </h2>
            </Reveal>

            {/* Description */}
            <Reveal delay={180} duration={750} direction="up">
              <p className="mt-2.5 max-w-lg text-xs sm:text-sm text-slate-300 leading-relaxed md:text-[15px]">
                From installation to maintenance, LAB-AID delivers reliable technical support to
                keep your laboratory running.
              </p>
            </Reveal>

            {/* Proportionate CTA Button */}
            <Reveal delay={250} duration={650} direction="up">
              <div className="mt-4 sm:mt-5">
                <Link
                  to="/services"
                  className="btn-interactive group inline-flex items-center gap-2 rounded-full bg-[#1864ff] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md shadow-blue-600/30 transition-all duration-300 hover:bg-[#0f54de] hover:shadow-blue-600/40 hover:-translate-y-0.5"
                >
                  Explore our services
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            {/* ── 4 Compact Service Highlights in One Horizontal Row Beneath Text ── */}
            <div className="mt-6 sm:mt-7 pt-4 sm:pt-5 border-t border-white/10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-2 sm:divide-x sm:divide-white/10">
              {serviceHighlights.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <Reveal key={s.title} delay={idx * 60} duration={550} direction="up">
                    <div className={`${idx > 0 ? "sm:pl-3" : ""} flex flex-col items-start`}>
                      <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-md bg-[#1864ff]/15 text-[#1864ff] ring-1 ring-[#1864ff]/30 transition-transform duration-300 hover:scale-105">
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <h4 className="text-[11px] sm:text-xs font-medium text-slate-200 leading-snug">
                        {s.title}
                      </h4>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* ── Right Column: Precision Servicing Photograph (~15–20% smaller, 5 cols on desktop) ── */}
          <div className="lg:col-span-5 xl:col-span-5">
            <Reveal delay={150} duration={850} direction="right" scale>
              <div className="relative group mx-auto w-full max-w-[460px] lg:max-w-[470px] xl:max-w-[490px] ml-auto">
                {/* Ambient blue neon glow following the silhouette */}
                <div className="pointer-events-none absolute -inset-3 rounded-[2.2rem] bg-[radial-gradient(ellipse_at_center,rgba(24,100,255,0.25)_0%,rgba(0,180,255,0.08)_45%,transparent_70%)] blur-xl opacity-80 transition-opacity duration-700 group-hover:opacity-100" />

                {/* Desktop & Tablet (sm+): Slanted Asymmetrical Quadrilateral Silhouette with smoothly rounded corners & electric-blue glow */}
                <div className="relative hidden sm:block">
                  <svg
                    viewBox="0 0 550 330"
                    className="w-full h-auto overflow-visible filter drop-shadow-[0_10px_28px_rgba(0,0,0,0.6)] drop-shadow-[0_0_20px_rgba(24,100,255,0.3)] transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  >
                    <defs>
                      {/* Slanted asymmetrical quadrilateral with rounded corners */}
                      <clipPath id="slantedServicingSilhouette">
                        <path
                          d="M 72,24
                             Q 64,12 80,10
                             L 530,2
                             Q 544,1 546,15
                             L 546,316
                             Q 546,328 532,328
                             L 28,300
                             Q 14,298 18,282
                             L 66,34
                             Q 68,24 80,10
                             Z"
                        />
                      </clipPath>

                      {/* Continuous electric-blue neon gradient stroke */}
                      <linearGradient id="neonElectricBorder" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00d2ff" stopOpacity="0.9" />
                        <stop offset="35%" stopColor="#1864ff" stopOpacity="0.95" />
                        <stop offset="70%" stopColor="#2563eb" stopOpacity="0.75" />
                        <stop offset="100%" stopColor="#00d2ff" stopOpacity="0.85" />
                      </linearGradient>

                      <linearGradient id="photoVignetteGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor="#040814" stopOpacity="0.3" />
                        <stop offset="35%" stopColor="#040814" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Image clipped to the slanted asymmetrical silhouette */}
                    <g clipPath="url(#slantedServicingSilhouette)">
                      <image
                        href={servicingHandsImg}
                        x="0"
                        y="0"
                        width="550"
                        height="330"
                        preserveAspectRatio="xMidYMid slice"
                      />
                      {/* Subtle ambient bottom-edge tone mapping */}
                      <rect width="550" height="330" fill="url(#photoVignetteGrad)" />
                    </g>

                    {/* Smooth glowing electric-blue border path matching the exact silhouette */}
                    <path
                      d="M 72,24
                         Q 64,12 80,10
                         L 530,2
                         Q 544,1 546,15
                         L 546,316
                         Q 546,328 532,328
                         L 28,300
                         Q 14,298 18,282
                         L 66,34
                         Q 68,24 80,10
                         Z"
                      fill="none"
                      stroke="url(#neonElectricBorder)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Mobile (< sm): Clean rounded frame stacking neatly beneath text */}
                <div className="relative block sm:hidden overflow-hidden rounded-2xl border-2 border-blue-500/35 bg-[#0a1228] shadow-[0_0_24px_rgba(24,100,255,0.22)]">
                  <img
                    src={servicingHandsImg}
                    alt="Laboratory technician hands in blue gloves servicing analytical equipment with precision screwdriver"
                    loading="lazy"
                    className="aspect-[16/10] max-h-[220px] w-full object-cover object-[70%_center]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040814]/40 via-transparent to-transparent" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const partnerCollaborators = [
  {
    name: "MRS Scientific",
    logo: mrsScientificLogo,
    maxWidth: "max-w-[125px]",
    maxHeight: "max-h-[46px]",
  },
  {
    name: "BIOBASE",
    logo: biobaseLogo,
    maxWidth: "max-w-[125px]",
    maxHeight: "max-h-[36px]",
  },
  {
    name: "Labbox",
    logo: labboxLogo,
    maxWidth: "max-w-[70px]",
    maxHeight: "max-h-[70px]",
  },
  {
    name: "Palintest",
    logo: palintestLogo,
    maxWidth: "max-w-[125px]",
    maxHeight: "max-h-[38px]",
  },
  {
    name: "CHM",
    logo: chmLogo,
    maxWidth: "max-w-[95px]",
    maxHeight: "max-h-[65px]",
  },
  {
    name: "Milwaukee Instruments",
    logo: milwaukeeLogo,
    maxWidth: "max-w-[135px]",
    maxHeight: "max-h-[38px]",
  },
  {
    name: "HACH",
    logo: hachLogo,
    maxWidth: "max-w-[115px]",
    maxHeight: "max-h-[46px]",
  },
  {
    name: "Tintometer",
    logo: tLogo,
    maxWidth: "max-w-[70px]",
    maxHeight: "max-h-[70px]",
  },
];

function CollaboratorsPreview() {
  const scrollRef = useDragScroll<HTMLDivElement>();

  return (
    <section className="relative bg-secondary/35 py-16 sm:py-20 lg:py-24 xl:py-32">
      {/* Subtle atmospheric gradient accents consistent with homepage */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 h-[400px] w-[500px] rounded-full bg-[radial-gradient(ellipse_at_top,rgba(24,100,255,0.04)_0%,transparent_70%)]" />
      </div>

      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center xl:gap-16">
          {/* Left Column: Heading, description, CTA */}
          <div className="lg:col-span-5">
            <Reveal delay={0} duration={550} direction="up">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/60 bg-orange-50 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                OUR COLLABORATORS
              </div>
            </Reveal>

            <Reveal delay={100} duration={850} direction="up">
              <h2 className="mt-6 text-2xl sm:text-3xl lg:text-[2.4rem] xl:text-[2.75rem] font-light leading-[1.14] tracking-tight text-slate-900 lg:leading-[1.12]">
                Trusted Partnerships for{" "}
                <span className="font-semibold text-[#1864ff]">Greater Impact.</span>
              </h2>
            </Reveal>

            <Reveal delay={190} duration={600} direction="none">
              <div className="mt-6 h-px w-14 bg-gradient-to-r from-[#1864ff]/60 to-transparent" />
            </Reveal>

            <Reveal delay={240} duration={850} direction="up">
              <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600 md:text-lg">
                We work with reputable international manufacturers and scientific equipment brands
                to bring reliable, high-quality laboratory solutions to organisations across Ghana.
              </p>
            </Reveal>

            <Reveal delay={320} duration={700} direction="up">
              <div className="mt-8">
                <Link
                  to="/collaborators"
                  className="btn-interactive group inline-flex items-center gap-2.5 rounded-xl bg-[#1864ff] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:bg-[#0f54de] hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5"
                >
                  Explore Our Collaborators
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Logo Grid
              ── Mobile: horizontal swipe carousel (snap, hidden scrollbar)
              ── sm+: 4-column grid ── */}
          <div className="min-w-0 lg:col-span-7">
            <div
              ref={scrollRef}
              className="overflow-x-auto no-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible"
            >
              <div className="flex flex-nowrap gap-3 sm:grid sm:grid-cols-4 sm:gap-4 pb-2 sm:pb-0">
                {partnerCollaborators.map((c, idx) => (
                  <Reveal
                    key={c.name}
                    delay={idx * 60}
                    duration={650}
                    direction="up"
                    className="mobile-snap-card w-[42vw] shrink-0 snap-start sm:w-auto sm:shrink"
                  >
                    <div className="group relative flex h-20 sm:h-22 lg:h-24 xl:h-28 w-full items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_10px_30px_rgba(24,100,255,0.08)]">
                      <img
                        src={c.logo}
                        alt={`${c.name} Logo`}
                        loading="lazy"
                        draggable={false}
                        className={`pointer-events-none select-none h-auto w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${c.maxWidth} ${c.maxHeight}`}
                      />
                    </div>
                  </Reveal>
                ))}
                {/* Trailing spacer for smooth end padding on mobile */}
                <div className="w-1 shrink-0 sm:hidden" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReadyCta() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 xl:py-28">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-8 rounded-[2.5rem] bg-ink p-8 sm:p-10 text-center text-ink-foreground md:flex-row lg:p-12 xl:p-16 md:text-left">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                Ready to Equip Your Lab?
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-light">
                Let's discuss your equipment and servicing needs.
              </h2>
              <p className="mt-3 text-sm text-ink-foreground/75">
                Our sales engineers and technical technicians are ready to provide comprehensive
                proforma quotations and on-site support.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/products"
                className="btn-interactive rounded-full border border-ink-foreground/30 px-7 py-4 text-sm font-semibold text-ink-foreground hover:bg-ink-foreground/10"
              >
                Browse Products
              </Link>
              <Link
                to="/contact"
                className="btn-interactive group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground hover:shadow-lift"
              >
                Request a Quote{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <div>
      <Hero />
      <Intro />
      <Categories />
      <Featured />
      <ServicesSnapshot />
      <CollaboratorsPreview />
      <ReadyCta />
    </div>
  );
}
