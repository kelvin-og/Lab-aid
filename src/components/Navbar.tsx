import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Phone, Mail } from "lucide-react";
import logo from "@/assets/lab-aid-logo.png";

const navItems = [
  { name: "Home", to: "/" },
  { name: "Products", to: "/products" },
  { name: "Services", to: "/services" },
  { name: "Collaborators", to: "/collaborators" },
  { name: "About", to: "/about" },
  { name: "Contact", to: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isLightHeader = isHome && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
        isLightHeader
          ? "bg-transparent py-2"
          : "border-b border-border/70 bg-background/85 backdrop-blur-xl shadow-soft py-0"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-6">
        {/* Logo */}
        <Link to="/" className="shrink-0 transition-opacity hover:opacity-90">
          <img
            src={logo}
            alt="LAB-AID Limited"
            className="h-8 w-auto md:h-9 transition-opacity duration-300"
            width={424}
            height={115}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className={`hidden items-center gap-1 rounded-full p-1 backdrop-blur-xl md:flex ${
            isLightHeader
              ? "border border-ink-foreground/20 bg-ink/50 text-ink-foreground"
              : "border border-border/70 bg-card/80 text-foreground shadow-soft"
          }`}
        >
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ease-out ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : isLightHeader
                      ? "text-ink-foreground/85 hover:bg-ink-foreground/15 hover:text-ink-foreground"
                      : "text-foreground/80 hover:bg-secondary hover:text-foreground"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/contact"
            className={`btn-interactive group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium ${
              isLightHeader
                ? "bg-primary text-primary-foreground hover:shadow-lift hover:brightness-105"
                : "bg-ink text-ink-foreground hover:bg-primary hover:text-primary-foreground"
            }`}
          >
            Request a quote
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          aria-label="Toggle navigation menu"
          onClick={() => setOpen(!open)}
          className={`grid h-11 w-11 place-items-center rounded-full border shadow-soft transition-colors md:hidden ${
            isLightHeader
              ? "border-ink-foreground/20 bg-ink/70 text-ink-foreground"
              : "border-border bg-card text-foreground"
          }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {open && (
        <div className="container-x pb-6 md:hidden">
          <div className="animate-rise rounded-3xl border border-border bg-card p-4 shadow-lift">
            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "text-foreground hover:bg-secondary"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            <div className="mt-4 border-t border-border pt-4">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3.5 text-center font-medium text-primary-foreground shadow-soft"
              >
                Request a quote <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="mt-4 flex flex-col gap-2 px-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <a href="tel:+233559934740" className="hover:text-foreground">
                      055 993 4740
                    </a>
                    <span>/</span>
                    <a href="tel:+233506216611" className="hover:text-foreground">
                      050 621 6611
                    </a>
                  </span>
                </div>
                <a
                  href="mailto:sales@lab-aid.com.gh"
                  className="flex items-center gap-2 hover:text-foreground"
                >
                  <Mail className="h-3.5 w-3.5 text-primary" /> sales@lab-aid.com.gh
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
