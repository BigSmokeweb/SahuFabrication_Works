"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  MapPin,
  Search,
  ChevronDown,
  ChevronRight,
  ArrowUpRight,
  DoorOpen,
  PanelsTopLeft,
  Warehouse,
  Wrench,
  TrafficCone,
  Layers,
  GalleryVerticalEnd,
} from "lucide-react";
import { business, phoneLink, whatsappLink } from "@/lib/business";
import { categories, services } from "@/lib/services";
const categoryIcons = [
  GalleryVerticalEnd,
  DoorOpen,
  PanelsTopLeft,
  Warehouse,
  Wrench,
  TrafficCone,
  Layers,
];
const links = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Products & Services"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact Us"],
];
export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="brand" href="/" onClick={onClick}>
      <Image
        className="brand-awning"
        src="/images/sahu-awning.svg"
        alt=""
        width={216}
        height={68}
        priority
      />
      <strong>Sahu Fabrication Works</strong>
    </Link>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [selected, setSelected] = useState<string>(categories[0].slug);
  const [query, setQuery] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const servicesTrigger = useRef<HTMLButtonElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const category = categories.find((item) => item.slug === selected)!;
  const search = query.trim().toLowerCase();
  const results = services.filter((service) =>
    search
      ? `${service.title} ${service.category.title}`
          .toLowerCase()
          .includes(search)
      : service.category.slug === selected,
  );
  function closeNavigation() {
    setOpen(false);
    setServicesOpen(false);
    setQuery("");
  }
  useEffect(() => {
    if (!open && !servicesOpen) return;
    const outside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open, servicesOpen]);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header
        className="site-header"
        ref={headerRef}
        onBlur={(event) => {
          if (
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget)
          )
            closeNavigation();
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            if (servicesOpen) {
              setServicesOpen(false);
              servicesTrigger.current?.focus();
            } else if (open) {
              setOpen(false);
              menuTrigger.current?.focus();
            }
          }
        }}
      >
        <div className="wrap nav-wrap">
          <Brand onClick={closeNavigation} />
          <button
            ref={menuTrigger}
            className="menu-button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => {
              setOpen(!open);
              setServicesOpen(false);
            }}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            id="primary-navigation"
            className={open ? "nav open" : "nav"}
            aria-label="Main navigation"
          >
            {links
              .filter(([href]) => href !== "/services")
              .slice(0, 2)
              .map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                  onClick={closeNavigation}
                >
                  {label}
                </Link>
              ))}
            <button
              ref={servicesTrigger}
              className="services-trigger"
              aria-expanded={servicesOpen}
              aria-controls="services-discovery"
              data-active={path.startsWith("/services") || undefined}
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Products & Services <ChevronDown size={15} aria-hidden="true" />
            </button>
            {servicesOpen && (
              <div id="services-discovery" className="services-discovery">
                <div className="discovery-top">
                  <div>
                    <span className="eyebrow">Made for your space</span>
                    <h2>What can we help you build?</h2>
                  </div>
                  <Link href="/services" onClick={closeNavigation}>
                    View all services{" "}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                  <button
                    className="discovery-close"
                    aria-label="Close services menu"
                    onClick={() => {
                      setServicesOpen(false);
                      servicesTrigger.current?.focus();
                    }}
                  >
                    <X size={19} />
                  </button>
                  <label className="discovery-search">
                    <Search size={20} aria-hidden="true" />
                    <span className="sr-only">
                      Search products and services
                    </span>
                    <input
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search shutters, gates, windows and more…"
                    />
                  </label>
                </div>
                <div className="discovery-body">
                  <div
                    className="discovery-categories"
                    aria-label="Service categories"
                  >
                    {categories.map((item, index) => {
                      const Icon = categoryIcons[index];
                      return (
                        <button
                          key={item.slug}
                          aria-pressed={!search && selected === item.slug}
                          onClick={() => {
                            setSelected(item.slug);
                            setQuery("");
                          }}
                        >
                          <span className="category-symbol">
                            <Icon size={19} aria-hidden="true" />
                          </span>
                          <span>{item.title}</span>
                          <ChevronRight size={15} aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                  <div className="discovery-results">
                    <div className="discovery-heading">
                      <div>
                        <h3>{search ? "Search results" : category.title}</h3>
                        <p aria-live="polite">
                          {results.length}{" "}
                          {results.length === 1 ? "service" : "services"}
                          {search
                            ? ` matching “${query.trim()}”`
                            : " to explore"}
                        </p>
                      </div>
                      {!search && (
                        <Link
                          href={`/services/${selected}`}
                          onClick={closeNavigation}
                        >
                          Explore range{" "}
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                    <div className="discovery-grid">
                      {results.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={closeNavigation}
                        >
                          <span>
                            {service.title}
                            {search && <small>{service.category.title}</small>}
                          </span>
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                    {!results.length && (
                      <div className="discovery-empty">
                        <h3>No matching services</h3>
                        <p>
                          Try a broader word such as “shutter”, “gate” or “PVC”,
                          or tell us what you need.
                        </p>
                        <Link href="/contact#enquiry" onClick={closeNavigation}>
                          Discuss your requirement{" "}
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
                <div className="discovery-footer">
                  <span>
                    Not sure which option fits? Let’s discuss your project.
                  </span>
                  <Link href="/contact#enquiry" onClick={closeNavigation}>
                    Talk to our workshop{" "}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
            {links.slice(3).map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={path === href ? "page" : undefined}
                onClick={closeNavigation}
              >
                {label}
              </Link>
            ))}
            <Link
              className="button primary nav-cta"
              href="/contact#enquiry"
              onClick={closeNavigation}
            >
              Request a Quote
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <Brand />
          <p>
            Practical metalwork. Thoughtful fabrication.
            <br />
            Made around your requirements.
          </p>
          <span className="location">
            <MapPin size={16} />
            {business.locality}
          </span>
        </div>
        <div>
          <h2>Explore</h2>
          {links.map(([url, label]) => (
            <Link key={url} href={url}>
              {label}
            </Link>
          ))}
        </div>
        <div>
          <h2>What we do</h2>
          <Link href="/services/rolling-shutters">Rolling shutters</Link>
          <Link href="/services/gates-and-doors">Gates & safety doors</Link>
          <Link href="/services/aluminium-work">Aluminium work</Link>
          <Link href="/services/sheds-and-awnings">Sheds & awnings</Link>
        </div>
        <div>
          <h2>Let’s talk fabrication.</h2>
          <p>
            Have a requirement in mind?
            <br />
            Tell us about your space.
          </p>
          <Link className="button primary" href="/contact">
            Make an Enquiry
          </Link>
          {business.verifiedPhone && (
            <>
              <a href={phoneLink(business.verifiedPhone)}>Call us</a>
              <a href={whatsappLink(business.verifiedPhone)}>WhatsApp</a>
            </>
          )}
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>
          © {new Date().getFullYear()} {business.legalOwnerName
            ? `${business.legalOwnerName}, ${business.name}`
            : business.name}. All rights reserved.
        </span>
        {business.gstin && <span>GSTIN: {business.gstin}</span>}
        <Link href="/privacy">Privacy Policy</Link>
        <Link href="/terms">Terms</Link>
      </div>
    </footer>
  );
}
