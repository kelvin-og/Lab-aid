import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import heroContactGlassware from "@/assets/hero-contact-glassware.jpg";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  ArrowRight,
  Headphones,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Navigation,
  Loader2,
  Building2,
  AlertCircle,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  WhatsAppIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
  XIcon,
} from "@/components/SocialIcons";

export const Route = createFileRoute("/contact")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://lab-aid.com.gh/contact" }],
    meta: [
      { title: "Contact Us & Request a Quote — LAB-AID Limited Ghana" },
      {
        name: "description",
        content:
          "Contact LAB-AID Limited in Kokomlemle, Accra. Request proforma quotations for laboratory equipment, technical servicing, and certified calibration.",
      },
      {
        property: "og:title",
        content: "Contact Us & Request a Quote — LAB-AID Limited Ghana",
      },
      {
        property: "og:description",
        content:
          "Contact LAB-AID Limited in Kokomlemle, Accra. Request proforma quotations for laboratory equipment, technical servicing, and certified calibration.",
      },
      { property: "og:url", content: "https://lab-aid.com.gh/contact" },
    ],
  }),
  component: ContactPage,
});

const faqs = [
  {
    q: "How fast can an engineer be dispatched for on-site diagnosis?",
    a: "Within Greater Accra, our technical team responds within 24 hours of logging an issue. For regional deployments (Kumasi, Takoradi, Tamale, Sunyani, Cape Coast), visits are scheduled within 48 to 72 hours.",
  },
  {
    q: "Do you supply official calibration certificates for FDA Ghana and ISO audits?",
    a: "Yes. All our calibration procedures are traceable to NIST and international metrological standards, accompanied by detailed calibration certificates detailing tolerances, uncertainties, and traceability data.",
  },
  {
    q: "What warranties do you provide on new equipment?",
    a: "All new instruments supplied by LAB-AID carry genuine manufacturer warranties (typically 12 to 24 months), covering parts and factory engineering defects, backed by local warranty servicing.",
  },
  {
    q: "Can you provide proforma invoices and tender documentation?",
    a: "Yes. We frequently supply formal proforma invoices, company registration documents (Code 1963 Act 179), tax clearance, and manufacturer authorization letters for public and corporate tenders.",
  },
];

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";
const EMAILJS_SERVICE_ID = import.meta.env["VITE_EMAILJS_SERVICE_ID"] || "service_ekpw65b";
const EMAILJS_TEMPLATE_ID = import.meta.env["VITE_EMAILJS_TEMPLATE_ID"] || "template_pczvk52";
const EMAILJS_PUBLIC_KEY = import.meta.env["VITE_EMAILJS_PUBLIC_KEY"] || "XnmBIdZwyYxX-r9so";

function ContactPage() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scrollY, setScrollY] = useState(0);

  // Always ensure page starts at the top on initial mount
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  // Subtle hero parallax effect (ticking RAF for optimal 60/120fps performance)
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

  // Form input state
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    interest: "",
    details: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formStatus === "submitting") return;

    const trimmedName = formData.name.trim();
    const trimmedOrganization = formData.organization.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedInterest = formData.interest.trim();
    const trimmedDetails = formData.details.trim();

    if (
      !trimmedName ||
      !trimmedOrganization ||
      !trimmedEmail ||
      !trimmedPhone ||
      !trimmedInterest
    ) {
      setErrorMessage("Please complete all required fields before submitting.");
      setFormStatus("error");
      return;
    }

    setErrorMessage("");
    setFormStatus("submitting");

    const messageSummary = [
      `Name: ${trimmedName}`,
      `Organisation: ${trimmedOrganization}`,
      `Email: ${trimmedEmail}`,
      `Phone: ${trimmedPhone}`,
      `Inquiry Type: ${trimmedInterest}`,
      "",
      "Project Details & Requirements:",
      trimmedDetails || "No additional details provided.",
    ].join("\n");

    try {
      const response = await fetch(EMAILJS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            name: trimmedName,
            from_name: trimmedName,
            organization: trimmedOrganization,
            company: trimmedOrganization,
            email: trimmedEmail,
            from_email: trimmedEmail,
            reply_to: trimmedEmail,
            phone: trimmedPhone,
            interest: trimmedInterest,
            subject: trimmedInterest,
            title: trimmedInterest,
            details: trimmedDetails || "No additional details provided.",
            message: messageSummary,
            time: new Date().toLocaleString("en-GB", {
              dateStyle: "medium",
              timeStyle: "short",
            }),
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        throw new Error(errorText || `Request failed with status ${response.status}`);
      }

      setFormStatus("success");
    } catch (err) {
      console.error("Failed to send inquiry via EmailJS:", err);
      setErrorMessage(
        "We could not send your inquiry right now. Please try again, or contact us directly via phone, email, or WhatsApp.",
      );
      setFormStatus("error");
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      organization: "",
      email: "",
      phone: "",
      interest: "",
      details: "",
    });
    setErrorMessage("");
    setFormStatus("idle");
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#1864ff] focus:ring-4 focus:ring-[#1864ff]/10 focus:-translate-y-0.5";

  return (
    <div className="bg-white">
      {/* =========================================================================
          1. HERO SECTION: Light with Glassware Background Image (Right-weighted)
          ========================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-slate-50 pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-14 xl:pt-36 xl:pb-20 border-b border-slate-100/70">
        {/* Full-width background image — natural composition keeps glassware right, negative space left */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroContactGlassware}
            alt="Laboratory glassware and scientific instruments in a clean blue-lit environment"
            fetchPriority="high"
            className="h-full w-full object-cover object-right"
            style={{
              transform: `translate3d(0, ${Math.min(scrollY * 0.08, 40)}px, 0)`,
              willChange: "transform",
              transition: "transform 0.075s ease-out",
            }}
          />
          {/* White-to-transparent gradient on the left so text is perfectly readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/5 lg:to-transparent" />
          {/* Very subtle overall tint to harmonise with LabAid icy-blue palette */}
          <div className="absolute inset-0 bg-[#eef5fe]/10" />
        </div>

        {/* Subtle decorative accent layer */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute right-0 top-0 h-[420px] w-[500px] rounded-full bg-[radial-gradient(ellipse_at_top_right,rgba(24,100,255,0.05)_0%,transparent_65%)]" />
          <div className="absolute left-1/4 bottom-0 h-px w-80 bg-gradient-to-r from-transparent via-blue-200/50 to-transparent" />
        </div>

        <div className="container-x relative z-10">
          {/* Text contained to left ~55% — matches image's natural negative space */}
          <div className="max-w-[600px] lg:max-w-[52%]">
            {/* Eyebrow pill — first element to appear */}
            <Reveal delay={0} duration={550} direction="up">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/60 bg-orange-50 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                Get In Touch
              </div>
            </Reveal>

            {/* Headline — smooth upward reveal */}
            <Reveal delay={110} duration={900} direction="up">
              <h1 className="mt-5 text-3xl sm:text-4xl lg:text-[44px] xl:text-[52px] font-light tracking-tight text-slate-900 lg:leading-[1.1] xl:leading-[1.1]">
                Let&apos;s Connect <span className="font-bold text-slate-900">with LabAid.</span>
              </h1>
            </Reveal>

            {/* Thin accent line — appears between headline and paragraph */}
            <Reveal delay={200} duration={700} direction="none">
              <div className="mt-5 h-px w-16 bg-gradient-to-r from-[#1864ff]/60 to-transparent" />
            </Reveal>

            {/* Supporting paragraph */}
            <Reveal delay={260} duration={900} direction="up">
              <p className="mt-4 max-w-lg text-base text-slate-600 md:text-lg leading-relaxed">
                Whether you need laboratory equipment, technical support or professional servicing,
                our team is ready to help.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2 & 3. MAIN SECTION: Contact Information Cards + Inquiry Form
          ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-18 xl:py-24 bg-gradient-to-b from-slate-50/60 to-white">
        <div className="container-x">
          <div className="grid gap-8 lg:gap-10 xl:gap-12 lg:grid-cols-12 lg:items-start">
            {/* ------------------------------------------------------------------
                LEFT: Staggered, Elegant Contact Information Cards
               ------------------------------------------------------------------ */}
            <div className="lg:col-span-5 space-y-8">
              <Reveal delay={0} duration={700} direction="left">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1864ff]">
                    Direct Communication
                  </span>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                    Get in touch directly
                  </h2>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                    Visit our Kokomlemle head office in Accra, reach our technical sales specialists
                    by phone, or message us on WhatsApp.
                  </p>
                </div>
              </Reveal>

              <div className="space-y-3.5">
                {/* Card 1: Office Location */}
                <Reveal delay={80} duration={650} direction="up">
                  <div className="group rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs transition-all duration-300 hover:border-blue-200 hover:shadow-md hover:-translate-y-1.5 hover:shadow-blue-100">
                    <div className="flex items-start gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#1864ff] transition-all duration-300 group-hover:bg-[#1864ff] group-hover:text-white group-hover:scale-105 group-hover:rotate-2">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                          Head Office
                        </span>
                        <p className="mt-0.5 text-sm font-semibold text-slate-900 leading-snug">
                          Kokomlemle, Royal Castle Road
                        </p>
                        <p className="text-xs text-slate-500">House No. 50, Accra, Ghana</p>
                        <a
                          href="#office-location"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#1864ff] hover:underline"
                        >
                          View map location{" "}
                          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Card 2: Telephone Numbers */}
                <Reveal delay={150} duration={650} direction="up">
                  <div className="group rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs transition-all duration-300 hover:border-blue-200 hover:shadow-md hover:-translate-y-1.5 hover:shadow-blue-500/5">
                    <div className="flex items-start gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#1864ff] transition-all duration-300 group-hover:bg-[#1864ff] group-hover:text-white group-hover:scale-105 group-hover:rotate-2">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                          Telephone Lines
                        </span>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-slate-900">
                          <a
                            href="tel:0559934740"
                            className="transition-colors hover:text-[#1864ff]"
                          >
                            055 993 4740
                          </a>
                          <span className="text-slate-300">/</span>
                          <a
                            href="tel:0506216611"
                            className="transition-colors hover:text-[#1864ff]"
                          >
                            050 621 6611
                          </a>
                        </div>
                        <p className="mt-1 text-xs text-slate-500 flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          Mon – Fri: 8:00 AM – 5:00 PM GMT
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Card 3: WhatsApp Instant Support */}
                <Reveal delay={220} duration={650} direction="up">
                  <div className="group rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs transition-all duration-300 hover:border-[#25D366]/40 hover:shadow-md hover:-translate-y-1.5 hover:shadow-[#25D366]/10">
                    <div className="flex items-start gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#25D366]/15 transition-all duration-300 group-hover:scale-105 group-hover:rotate-2 group-hover:shadow-[0_0_14px_rgba(37,211,102,0.35)]">
                        <WhatsAppIcon className="h-6 w-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                          WhatsApp Direct
                        </span>
                        <p className="mt-0.5 text-sm font-semibold text-slate-900">
                          +233 55 993 4740
                        </p>
                        <p className="text-xs text-slate-500">
                          Instant quotes &amp; equipment inquiries
                        </p>
                        <a
                          href="https://wa.me/233559934740"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#128C7E] hover:text-[#075E54] hover:underline"
                        >
                          Chat on WhatsApp{" "}
                          <ExternalLink className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Card 4: Email Addresses */}
                <Reveal delay={290} duration={650} direction="up">
                  <div className="group rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs transition-all duration-300 hover:border-blue-200 hover:shadow-md hover:-translate-y-1.5 hover:shadow-blue-500/5">
                    <div className="flex items-start gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#1864ff] transition-all duration-300 group-hover:bg-[#1864ff] group-hover:text-white group-hover:scale-105 group-hover:rotate-2">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                          Email Communications
                        </span>
                        <div className="mt-1 space-y-1">
                          <p className="text-xs text-slate-600">
                            Sales &amp; Quotes:{" "}
                            <a
                              href="mailto:sales@lab-aid.com.gh"
                              className="font-semibold text-slate-900 hover:text-[#1864ff]"
                            >
                              sales@lab-aid.com.gh
                            </a>
                          </p>
                          <p className="text-xs text-slate-600">
                            General Office:{" "}
                            <a
                              href="mailto:info@lab-aid.com.gh"
                              className="font-semibold text-slate-900 hover:text-[#1864ff]"
                            >
                              info@lab-aid.com.gh
                            </a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Card 5: Emergency 24/7 Service Support */}
                <Reveal delay={360} duration={650} direction="up">
                  <div className="group rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs transition-all duration-300 hover:border-indigo-200 hover:shadow-md hover:-translate-y-1.5 hover:shadow-indigo-500/5">
                    <div className="flex items-start gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-105 group-hover:rotate-2">
                        <Headphones className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                          Technical Support
                        </span>
                        <p className="mt-0.5 text-sm font-semibold text-slate-900">
                          24/7 Emergency Service Hotline
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                          Priority dispatch for annual PM contract holders, hospital diagnostics,
                          and beverage bottling plants.
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Card 6: Official Social Media Channels */}
                <Reveal delay={420} duration={650} direction="up">
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs transition-all duration-300 hover:border-blue-200 hover:shadow-md hover:-translate-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                          Official Channels
                        </span>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Connect with LAB-AID on social media
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {[
                          {
                            name: "WhatsApp",
                            icon: WhatsAppIcon,
                            href: "https://wa.me/233559934740",
                            hover: "hover:border-[#25D366]/50 hover:bg-[#25D366]/10",
                          },
                          {
                            name: "LinkedIn",
                            icon: LinkedInIcon,
                            href: "https://www.linkedin.com/company/labaid-ghana",
                            hover: "hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/10",
                          },
                          {
                            name: "Facebook",
                            icon: FacebookIcon,
                            href: "https://www.facebook.com/labaidghana",
                            hover: "hover:border-[#1877F2]/50 hover:bg-[#1877F2]/10",
                          },
                          {
                            name: "Instagram",
                            icon: InstagramIcon,
                            href: "https://www.instagram.com/labaidghana",
                            hover: "hover:border-[#E4405F]/50 hover:bg-[#E4405F]/10",
                          },
                          {
                            name: "YouTube",
                            icon: YouTubeIcon,
                            href: "https://www.youtube.com/@labaidghana",
                            hover: "hover:border-[#FF0000]/50 hover:bg-[#FF0000]/10",
                          },
                          {
                            name: "X (Twitter)",
                            icon: XIcon,
                            href: "https://x.com/labaidghana",
                            hover: "hover:border-slate-800/50 hover:bg-slate-100",
                          },
                        ].map(({ name, icon: Icon, href, hover }) => (
                          <a
                            key={name}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`LAB-AID on ${name}`}
                            title={name}
                            className={`flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/80 transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 hover:shadow-sm ${hover}`}
                          >
                            <Icon className="h-4.5 w-4.5" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* ------------------------------------------------------------------
                RIGHT: Progressively Revealed Corporate Inquiry Form
               ------------------------------------------------------------------ */}
            <div className="lg:col-span-7">
              <Reveal delay={120} duration={850} direction="up">
                <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:p-8 xl:p-10 shadow-sm transition-all duration-300 hover:shadow-md">
                  <Reveal delay={160} duration={650} direction="up">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                          Send us an inquiry
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-slate-500">
                          Complete this form for equipment pricing, servicing requests, or
                          institutional quotations.
                        </p>
                      </div>
                      <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1864ff] transition-transform duration-300 hover:scale-110 hover:rotate-3">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                    </div>
                  </Reveal>

                  {formStatus === "success" ? (
                    <div className="py-14 text-center animate-rise">
                      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60 animate-bounce">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <h4 className="mt-5 text-2xl font-bold text-slate-900">Inquiry Received</h4>
                      <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                        Thank you for contacting LAB-AID Limited. Our sales engineers have received
                        your inquiry and will review specifications and respond with a formal
                        quotation within one business day.
                      </p>
                      <button
                        onClick={handleReset}
                        className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50 hover:border-slate-300 transition-all hover:-translate-y-0.5"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                      {/* Row 1: Name and Organisation */}
                      <Reveal delay={220} duration={600} direction="up">
                        <div className="grid gap-5 sm:grid-cols-2">
                          {/* Full Name */}
                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                              Full Name <span className="text-[#1864ff]">*</span>
                            </label>
                            <input
                              required
                              type="text"
                              placeholder="e.g. Dr. Kwesi Mensah"
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  name: e.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          {/* Organisation / Institution */}
                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                              Organisation / Company <span className="text-[#1864ff]">*</span>
                            </label>
                            <input
                              required
                              type="text"
                              placeholder="e.g. University / Hospital / Factory"
                              value={formData.organization}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  organization: e.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </Reveal>

                      {/* Row 2: Email and Phone */}
                      <Reveal delay={280} duration={600} direction="up">
                        <div className="grid gap-5 sm:grid-cols-2">
                          {/* Email Address */}
                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                              Email Address <span className="text-[#1864ff]">*</span>
                            </label>
                            <input
                              required
                              type="email"
                              placeholder="name@domain.com"
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  email: e.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          {/* Phone Number */}
                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                              Phone Number <span className="text-[#1864ff]">*</span>
                            </label>
                            <input
                              required
                              type="tel"
                              placeholder="+233 XX XXX XXXX"
                              value={formData.phone}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  phone: e.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </Reveal>

                      {/* Row 3: Inquiry Type */}
                      <Reveal delay={340} duration={600} direction="up">
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                            Inquiry Type <span className="text-[#1864ff]">*</span>
                          </label>
                          <select
                            required
                            value={formData.interest}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                interest: e.target.value,
                              })
                            }
                            className={`${inputClass} cursor-pointer`}
                          >
                            <option value="" disabled>
                              Select inquiry area...
                            </option>
                            <option>
                              New Equipment Quotation (Centrifuge, Spectrophotometer, Microscope,
                              etc.)
                            </option>
                            <option>Instrument Servicing & Repair Visit</option>
                            <option>Certified Calibration & Audit Preparation (ISO / FDA)</option>
                            <option>Turnkey Laboratory Outfitting / Institutional Tender</option>
                            <option>Glassware & Laboratory Consumables</option>
                            <option>Annual Preventive Maintenance (PM) Contract</option>
                            <option>Other Inquiry</option>
                          </select>
                        </div>
                      </Reveal>

                      {/* Row 4: Project Details */}
                      <Reveal delay={400} duration={600} direction="up">
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                            Project Details & Requirements
                          </label>
                          <textarea
                            rows={4}
                            placeholder="Include equipment models, sample volumes, laboratory facility location, or specific tender deadlines..."
                            value={formData.details}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                details: e.target.value,
                              })
                            }
                            className={`${inputClass} resize-none`}
                          />
                        </div>
                      </Reveal>

                      {/* Row 5: Submit Button */}
                      <Reveal delay={460} duration={600} direction="up">
                        <div className="pt-2">
                          {formStatus === "error" && errorMessage && (
                            <div
                              role="alert"
                              className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-700"
                            >
                              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                              <span>{errorMessage}</span>
                            </div>
                          )}
                          <button
                            type="submit"
                            disabled={formStatus === "submitting"}
                            className="btn-interactive group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1864ff] px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:bg-[#0f54de] hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 disabled:opacity-60"
                          >
                            {formStatus === "submitting" ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Sending inquiry…</span>
                              </>
                            ) : (
                              <>
                                <span>Submit Inquiry</span>
                                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                              </>
                            )}
                          </button>
                          <p className="mt-3 text-center text-xs text-slate-600">
                            Official proforma invoices are prepared with registered tax clearance
                            and supplier warranties.
                          </p>
                        </div>
                      </Reveal>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. NEW LOCATION SECTION: Directional Animations (Left Info, Right Map Scale)
          ========================================================================= */}
      <section
        id="office-location"
        className="py-12 sm:py-16 lg:py-18 xl:py-24 bg-white border-t border-slate-100 overflow-hidden"
      >
        <div className="container-x">
          <Reveal delay={0} duration={750}>
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1864ff]">
                Location & Accessibility
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                Find Our Office
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Visit LabAid at our Accra office. Our team is ready to assist with your laboratory
                equipment and servicing requirements.
              </p>
            </div>
          </Reveal>

          {/* Two-column layout: Info from Left, Map from Right with subtle scale */}
          <div className="mt-8 sm:mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Card: Animate office information from the left */}
            <div className="lg:col-span-5">
              <Reveal direction="left" delay={120} duration={850} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-gradient-to-b from-slate-50/70 to-white p-7 sm:p-9 shadow-xs transition-all duration-300 hover:shadow-md hover:border-slate-300">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-200/80 pb-5">
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#1864ff]/10 text-[#1864ff] transition-transform duration-300 hover:scale-105 hover:rotate-3">
                        <Building2 className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900">LAB-AID Limited</h3>
                        <p className="text-xs text-slate-500">Accra Headquarters & Warehouse</p>
                      </div>
                    </div>

                    {/* Address */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                        Physical Address
                      </span>
                      <p className="text-sm font-semibold text-slate-900">
                        Kokomlemle, Royal Castle Road, House No. 50
                      </p>
                      <p className="text-xs text-slate-500">Accra, Greater Accra Region, Ghana</p>
                    </div>

                    {/* Telephone */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                        Telephone
                      </span>
                      <p className="text-sm font-medium text-slate-900">
                        <a
                          href="tel:+233559934740"
                          className="hover:text-[#1864ff] transition-colors"
                        >
                          055 993 4740
                        </a>
                        <span className="mx-2 text-slate-300">/</span>
                        <a
                          href="tel:+233506216611"
                          className="hover:text-[#1864ff] transition-colors"
                        >
                          050 621 6611
                        </a>
                      </p>
                    </div>

                    {/* Opening Hours */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                        Operating Hours
                      </span>
                      <p className="text-sm font-medium text-slate-900 flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-[#1864ff]" />
                        Monday – Friday: 8:00 AM – 5:00 PM
                      </p>
                      <p className="text-xs text-slate-500">
                        Closed on weekends & statutory public holidays
                      </p>
                    </div>
                  </div>

                  {/* Get Directions Button */}
                  <div className="pt-8 border-t border-slate-200/80 mt-6">
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=HQHP%2BVM+Accra%2C+Ghana"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-interactive group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1864ff] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-500/20 transition-all duration-300 hover:bg-[#0f54de] hover:shadow-md hover:-translate-y-0.5"
                    >
                      <Navigation className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-12" />
                      <span>Get Directions</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    <p className="mt-2 text-center text-[11px] text-slate-600">
                      Opens Google Maps navigation to our exact location.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Card: Reveal map from right with subtle scale */}
            <div className="lg:col-span-7">
              <Reveal direction="right" delay={180} duration={850} scale className="h-full">
                <div className="relative h-[320px] sm:h-[360px] md:h-[380px] lg:h-[380px] xl:h-[440px] w-full overflow-hidden rounded-3xl border border-slate-200/90 shadow-sm bg-slate-100 transition-all duration-300 hover:shadow-md">
                  <iframe
                    title="LAB-AID Limited Office Location — Accra, Ghana"
                    src="https://maps.google.com/maps?q=HQHP%2BVM+Accra%2C+Ghana&t=&z=17&ie=UTF8&iwloc=&output=embed"
                    className="h-full w-full border-0"
                    loading="lazy"
                    tabIndex={-1}
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. FAQ ACCORDION SECTION: Smooth Staggered Reveals
          ========================================================================= */}
      <section className="bg-slate-50/70 py-12 sm:py-16 lg:py-18 xl:py-24 border-t border-slate-100">
        <div className="container-x max-w-4xl">
          <Reveal className="text-center" delay={0}>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1864ff]">
              Common Inquiries
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm text-slate-500 max-w-xl mx-auto">
              Answers to common questions regarding proforma invoicing, warranties, service
              turnarounds, and calibration certificates.
            </p>
          </Reveal>

          <div className="mt-12 space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal key={idx} delay={80 + idx * 60} duration={650}>
                  <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:border-slate-300 hover:shadow-sm">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between p-5 sm:p-6 text-left"
                    >
                      <span className="font-semibold text-sm sm:text-base text-slate-900 pr-4">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#1864ff]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4 animate-rise">
                        {faq.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
