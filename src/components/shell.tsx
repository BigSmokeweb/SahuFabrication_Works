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
  ArrowUp,
  Mail,
  DoorOpen,
  PanelsTopLeft,
  Warehouse,
  Wrench,
  TrafficCone,
  Layers,
  GalleryVerticalEnd,
} from "lucide-react";
import { business, directionsLink, phoneLink, whatsappLink } from "@/lib/business";
import { shopVisitNote } from "@/lib/workshop";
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
    <footer className="site-footer" aria-label="Company information">
      <div className="wrap footer-grid">
        <div className="footer-about">
          <Brand />
          <p className="footer-intro">
            Rolling shutters, gates, aluminium work and custom fabrication
            for the places you live and work.
          </p>
          <span className="footer-locality">
            <MapPin size={15} aria-hidden="true" />
            Louis Wadi · Thane West
          </span>
          <Link className="footer-story" href="/about">
            Get to know our workshop <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <nav className="footer-nav" aria-labelledby="footer-explore-title">
          <h2 id="footer-explore-title">Explore</h2>
          <ul>
            {links.map(([url, label]) => (
              <li key={url}><Link href={url}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav className="footer-nav" aria-labelledby="footer-services-title">
          <h2 id="footer-services-title">Our services</h2>
          <ul>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/services/${category.slug}`}>{category.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <section className="footer-visit" aria-labelledby="footer-visit-title">
          <h2 id="footer-visit-title">Visit the workshop</h2>
          <address className="footer-address">
            <MapPin size={20} aria-hidden="true" />
            <div>
              <strong>{business.name}</strong>
              <p>{business.verifiedAddress}</p>
            </div>
          </address>
          <a className="footer-directions" href={directionsLink} target="_blank" rel="noopener noreferrer">
            Get directions <ArrowUpRight size={17} aria-hidden="true" />
            <span className="sr-only"> (opens Google Maps in a new tab)</span>
          </a>
          <p className="footer-visit-note">{shopVisitNote}</p>
          {business.verifiedPhone && (
            <div className="footer-phone-links">
              <a href={phoneLink(business.verifiedPhone)}>Call us</a>
              <a href={whatsappLink(business.verifiedPhone)}>WhatsApp</a>
            </div>
          )}
        </section>
      </div>
      <div className="wrap">
        <div className="footer-contact">
          <div>
            <h2>Have a project in mind?</h2>
            <p>Share your idea, measurements or a photo of your space.</p>
          </div>
          <div className="footer-contact-actions">
            <a className="footer-email" href={`mailto:${business.enquiryEmail}`}>
              <Mail size={18} aria-hidden="true" />{business.enquiryEmail}
            </a>
            <Link className="button primary" href="/contact">
              Make an Enquiry <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copyright">
            <span>
              © {new Date().getFullYear()} {business.legalOwnerName
                ? `${business.legalOwnerName}, ${business.name}`
                : business.name}. All rights reserved.
            </span>
            {business.gstin && <span>GSTIN: {business.gstin}</span>}
          </div>
          <nav className="footer-legal" aria-label="Legal information">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/photo-credits">Photo credits</Link>
          </nav>
          <a className="footer-top" href="#main">
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
