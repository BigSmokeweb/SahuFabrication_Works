import { JsonLd } from "@/components/json-ld";
import { localBusinessJsonLd, websiteJsonLd } from "@/lib/structured-data";
import Image from "next/image";
import Link from "next/link";
import { Check, Ruler, Layers, Wrench } from "lucide-react";
import { Hero } from "@/components/hero";
import { CTA, ServiceCards } from "@/components/common";
export default function Home() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <Hero />
      <section className="section wrap about-section">
        <div className="about-visual workshop-visual">
          <div className="dot-pattern" />
          <Image
            src="/images/workshop/workshop-interior.webp"
            alt="Sahu Fabrication Works main shop in Louis Wadi"
            width={1086}
            height={1448}
            sizes="(max-width: 700px) 100vw, 48vw"
          />
          <div className="visual-caption">
            <strong>Our workshop. Our craft.</strong>
            <span>LOUIS WADI · THANE WEST</span>
          </div>
        </div>
        <div className="about-copy">
          <p className="eyebrow">ABOUT COMPANY</p>
          <h2>
            A practical approach.
            <br />
            <span className="muted">A lasting impression.</span>
          </h2>
          <p>
            Sahu Fabrication Works brings together rolling shutters, gates,
            safety doors and aluminium work for homes, businesses and industrial
            spaces. Our workshop is in Louis Wadi, Thane West, beside New Lucky
            Autoparts and near Riddhi Siddhi Complex.
          </p>
          <p>
            Every opening and every site is different. We start with your
            requirements, then discuss the materials, operating options and
            finish that suit your space.
          </p>
          <ul className="check-list">
            <li>
              <Check />
              Residential & commercial fabrication
            </li>
            <li>
              <Check />
              Manual & motorised shutter and gate options
            </li>
            <li>
              <Check />
              Aluminium windows, sheds & custom metalwork
            </li>
          </ul>
          <Link className="button dark" href="/about">
            More About Us
          </Link>
        </div>
      </section>
      <section className="section services-section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR PRODUCTS & SERVICES</p>
              <h2>Crafted for everyday demands.</h2>
            </div>
            <Link className="text-link" href="/services">
              View all products & services
            </Link>
          </div>
          <ServiceCards exclude={["pvc-fittings"]} />
        </div>
      </section>
      <section className="section wrap approach">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR APPROACH</p>
            <h2>Details make the difference.</h2>
          </div>
          <p>
            Clear requirements. Considered materials.
            <br />
            Practical solutions for your space.
          </p>
        </div>
        <div className="approach-grid">
          {[
            {
              icon: Ruler,
              title: "Understand the space",
              text: "Tell us how you use the space, the opening size and what matters to you.",
            },
            {
              icon: Layers,
              title: "Explore the options",
              text: "Discuss materials, finishes and manual or motorised operation to suit your needs.",
            },
            {
              icon: Wrench,
              title: "Plan the work",
              text: "Agree the scope and installation requirements before fabrication begins.",
            },
          ].map((x) => (
            <div key={x.title}>
              <x.icon />
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="gallery-teaser">
        <div className="wrap">
          <div>
            <p className="eyebrow">EXPLORE THE POSSIBILITIES</p>
            <h2>
              Find the right fit
              <br />
              for your next project.
            </h2>
            <p>
              Browse our product visuals, from shutters and entrance gates to
              aluminium windows.
            </p>
            <Link className="button dark" href="/gallery">
              Explore the Gallery
            </Link>
          </div>
          <div className="teaser-images">
            <Image
              src="/images/products/gates-and-doors.webp"
              alt="Fabricated sliding gate"
              width={1200}
              height={800}
              sizes="(max-width: 700px) 50vw, 30vw"
            />
            <Image
              src="/images/products/aluminium-work.webp"
              alt="Aluminium sliding window"
              width={1200}
              height={800}
              sizes="(max-width: 700px) 50vw, 30vw"
            />
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
