import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/services";
import { CTA } from "@/components/common";
export const metadata: Metadata = {
  title: "Products & Services",
  description:
    "Detailed guides to rolling shutters, gates, grilles, aluminium windows, sheds, fabrication and site-safety fittings in Thane West.",
};
export default function Services() {
  return (
    <>
      <section className="section wrap page-content service-catalogue">
        <h1 className="content-title">Products &amp; services.</h1>
        <p className="content-intro">
          Explore our range and open a service for details on options, fitting
          and care.
        </p>
        {categories.map((c) => (
          <article className="category-block" key={c.slug}>
            <div className="category-layout">
              <Link href={"/services/" + c.slug}>
                <Image
                  src={c.image}
                  alt={c.imageAlt}
                  width={1200}
                  height={800}
                  sizes="(max-width: 700px) 100vw, 45vw"
                />
              </Link>
              <div>
                <p className="eyebrow">{c.short}</p>
                <h2>
                  <Link href={"/services/" + c.slug}>{c.title}</Link>
                </h2>
                <p>{c.description}</p>
                <div className="product-links">
                  {c.products.map((title) => (
                    <Link
                      key={title}
                      href={
                        "/services/" +
                        title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
                      }
                    >
                      {title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
      <CTA />
    </>
  );
}
