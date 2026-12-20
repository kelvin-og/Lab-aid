import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import logo from "@/assets/lab-aid-logo.png";
import { Reveal } from "@/components/Reveal";
import {
  WhatsAppIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
  XIcon,
} from "@/components/SocialIcons";

const socialLinks = [
  {
    name: "WhatsApp",
    icon: WhatsAppIcon,
    href: "https://wa.me/233559934740",
    hoverGlow:
      "hover:border-[#25D366]/50 hover:bg-[#25D366]/15 hover:shadow-[0_2px_12px_rgba(37,211,102,0.3)]",
  },
  {
    name: "LinkedIn",
    icon: LinkedInIcon,
    href: "https://www.linkedin.com/company/labaid-ghana",
    hoverGlow:
      "hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/15 hover:shadow-[0_2px_12px_rgba(10,102,194,0.3)]",
  },
  {
    name: "Facebook",
    icon: FacebookIcon,
    href: "https://www.facebook.com/labaidghana",
    hoverGlow:
      "hover:border-[#1877F2]/50 hover:bg-[#1877F2]/15 hover:shadow-[0_2px_12px_rgba(24,119,242,0.3)]",
  },
  {
    name: "Instagram",
    icon: InstagramIcon,
    href: "https://www.instagram.com/labaidghana",
    hoverGlow:
      "hover:border-[#E4405F]/50 hover:bg-[#E4405F]/15 hover:shadow-[0_2px_12px_rgba(228,64,95,0.3)]",
  },
  {
    name: "YouTube",
    icon: YouTubeIcon,
    href: "https://www.youtube.com/@labaidghana",
    hoverGlow:
      "hover:border-[#FF0000]/50 hover:bg-[#FF0000]/15 hover:shadow-[0_2px_12px_rgba(255,0,0,0.3)]",
  },
  {
    name: "X (Twitter)",
    icon: XIcon,
    href: "https://x.com/labaidghana",
    hoverGlow:
      "hover:border-white/50 hover:bg-white/15 hover:shadow-[0_2px_12px_rgba(255,255,255,0.2)]",
  },
];

const equipmentLinks = [
  { name: "Analytical Instruments", to: "/products" },
  { name: "Microscopy & Imaging", to: "/products" },
  { name: "Incubators & Ovens", to: "/products" },
  { name: "Mixing & Heating", to: "/products" },
  { name: "Glassware & Consumables", to: "/products" },
];

const serviceLinks = [
  { name: "Installation & Commissioning", to: "/services" },
  { name: "Traceable Calibration", to: "/services" },
  { name: "Preventive Maintenance", to: "/services" },
  { name: "Diagnostics & Repairs", to: "/services" },
  { name: "Genuine Spare Parts", to: "/services" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-ink text-ink-foreground border-t border-ink-foreground/5">
      {/* ── Main Footer Content Area (~230-260px on desktop) ── */}
      <div className="container-x pt-8 sm:pt-9 lg:pt-10 pb-7 sm:pb-8 lg:pb-8">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Column 1: Company Information & Social Links (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <Reveal delay={0} duration={500} direction="up">
              <div>
                <Link
                  to="/"
                  className="inline-block transition-transform duration-200 hover:opacity-90"
                >
                  <img
                    src={logo}
                    alt="LAB-AID Limited"
                    className="w-[140px] h-auto object-contain"
                    loading="lazy"
                    width={140}
                    height={38}
                  />
                </Link>

                <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-ink-foreground/70 line-clamp-3">
                  Ghana's premier laboratory equipment supplier and technical servicing partner
                  since 1998. Equipping healthcare, research institutes, and manufacturing
                  facilities nationwide.
                </p>

                {/* Official Social Media Brand Icons directly beneath description */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {socialLinks.map(({ name, icon: Icon, href, hoverGlow }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LAB-AID on ${name}`}
                      title={name}
                      className={`group relative flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 ${hoverGlow}`}
                    >
                      <Icon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-105" />
                    </a>
                  ))}
                </div>

                <div className="mt-2.5 flex items-center gap-2 text-[10px] text-ink-foreground/45">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-accent animate-pulse shrink-0" />
                  <span>Registered under Act 179 (Ghana Registrar General)</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Column 2: Equipment (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <Reveal delay={60} duration={500} direction="up">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent h-6 flex items-center">
                Equipment
              </h4>
              <ul className="mt-2.5 space-y-2.5 text-xs">
                {equipmentLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.to}
                      className="text-ink-foreground/70 transition-colors duration-150 hover:text-white inline-block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Column 3: Services (lg:col-span-3) */}
          <div className="lg:col-span-3">
            <Reveal delay={120} duration={500} direction="up">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent h-6 flex items-center">
                Services
              </h4>
              <ul className="mt-2.5 space-y-2.5 text-xs">
                {serviceLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.to}
                      className="text-ink-foreground/70 transition-colors duration-150 hover:text-white inline-block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Column 4: Head Office & Contacts (lg:col-span-3) */}
          <div className="lg:col-span-3">
            <Reveal delay={180} duration={500} direction="up">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent h-6 flex items-center">
                Head Office
              </h4>
              <div className="mt-2.5 space-y-2 text-xs text-ink-foreground/75">
                <div className="group flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-glow" />
                  <span className="leading-snug">
                    Kokomlemle, Royal Castle Rd, House No. 50, Accra
                  </span>
                </div>
                <div className="group flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-primary-glow" />
                  <span className="flex items-center gap-1">
                    <a href="tel:+233559934740" className="transition-colors hover:text-white">
                      055 993 4740
                    </a>
                    <span>/</span>
                    <a href="tel:+233506216611" className="transition-colors hover:text-white">
                      050 621 6611
                    </a>
                  </span>
                </div>
                <div className="group flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-primary-glow" />
                  <a
                    href="mailto:sales@lab-aid.com.gh"
                    className="transition-colors hover:text-white"
                  >
                    sales@lab-aid.com.gh
                  </a>
                </div>
              </div>

              <div className="mt-3">
                <Link
                  to="/contact"
                  className="btn-interactive group inline-flex items-center gap-1.5 rounded-full bg-ink-foreground/10 px-3 py-1.5 text-xs font-semibold text-ink-foreground transition-all duration-200 hover:bg-primary hover:text-primary-foreground hover:shadow-xs"
                >
                  Request a quote{" "}
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar: Copyright & Terms (~60px tall) ── */}
      <div className="border-t border-ink-foreground/10">
        <div className="container-x">
          <Reveal delay={220} duration={500} direction="up">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 h-auto sm:h-[60px] py-3.5 sm:py-0 text-xs text-ink-foreground/50">
              <p>© {currentYear} LAB-AID Limited. All rights reserved.</p>
              <div className="flex items-center gap-5">
                <Link to="/about" className="transition-colors hover:text-ink-foreground/80">
                  Privacy &amp; Terms
                </Link>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Accra, Ghana
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
