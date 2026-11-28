import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, services, findService } from "@/lib/services";
import { PageHeading, CTA } from "@/components/common";
import { getServiceGuide } from "@/lib/service-guides";
export function generateStaticParams() {
  return [
    ...categories.map((c) => ({ slug: c.slug })),
    ...services
      .filter((s) => !categories.some((c) => c.slug === s.slug))
      .map((s) => ({ slug: s.slug })),
  ];
}
function resolve(slug: string) {
  const category = categories.find((c) => c.slug === slug);
  const service = findService(slug);
  return category
    ? { category, title: category.title }
    : service
      ? { category: service.category, title: service.title }
      : null;
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const p = resolve((await params).slug);
  return p
    ? {
        title: `${p.title} in Thane`,
        description: `Explore ${p.title.toLowerCase()} from Sahu Fabrication Works in Thane West. Discuss materials, dimensions, finishes and installation requirements.`,
      }
    : {};
}
export default async function Service({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const p = resolve(slug);
  const guide = getServiceGuide(slug);
  if (!p || !guide) notFound();
  const { category: c, title } = p;
  return (
    <>
      <PageHeading
        eyebrow="Products & Services"
        title={title}
        description={c.short}
        breadcrumbs={[
          { label: "Products & Services", href: "/services" },
          ...(slug !== c.slug
            ? [{ label: c.title, href: `/services/${c.slug}` }]
            : []),
          { label: title },
        ]}
      />
      <section className="section wrap detail-layout">
        <article className="service-guide">
          <Image
            src={c.image}
            alt={`${c.title} range`}
            width={1200}
            height={800}
            sizes="(max-width: 700px) 100vw, 65vw"
          />
          <p className="notice">
            Final design, specifications and availability are confirmed for your
            requirement.
          </p>
          <nav className="guide-index" aria-label="On this page">
            <strong>In this guide</strong>
            <div>
              {[
                ["overview", "Overview"],
                ["how-it-works", "How it works"],
                ["options", "Your options"],
                ["applications", "Applications"],
                ["process", "Our process"],
                ["installation", "Site & installation"],
                ["care", "Care"],
                ["quotation", "Planning a quotation"],
                ["faq", "FAQs"],
              ].map(([id, label]) => (
                <a key={id} href={`#${id}`}>
                  {label}
                </a>
              ))}
            </div>
          </nav>
          <section id="overview">
            <p className="eyebrow">Understand the service</p>
            <h2>{title}: a detailed guide</h2>
            {guide.overview.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
          <section id="how-it-works">
            <h2>How it works</h2>
            <p>{guide.mechanism}</p>
          </section>
          <section id="options">
            <h2>Choosing the right configuration</h2>
            <div className="guide-grid">
              {guide.options.map((item) => (
                <div className="guide-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </section>
          <section id="applications">
            <h2>Where it can be used</h2>
            {guide.applications.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </section>
          <section id="process">
            <h2>From your enquiry to the finished work</h2>
            <ol className="guide-steps">
              {guide.workflow.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </section>
          <section id="installation">
            <h2>Site planning and installation</h2>
            <ul className="guide-list">
              {guide.checks.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            {guide.installation.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
          <section id="care">
            <h2>Everyday use and care</h2>
            {guide.care.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
          <section id="quotation">
            <h2>Planning your quotation</h2>
            <p>
              We price the agreed requirement after reviewing the dimensions,
              specification and site conditions. Share the details below so we
              can discuss a scope that fits your space.
            </p>
            <div className="guide-grid">
              <div className="guide-card">
                <h3>What influences the cost</h3>
                <ul className="guide-list">
                  {guide.quoteFactors.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </div>
              <div className="guide-card">
                <h3>What to send us</h3>
                <ul className="guide-list">
                  {guide.prepare.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
          <section id="faq">
            <h2>Frequently asked questions</h2>
            <div className="service-faq">
              {guide.faqs.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
          <Link
            className="button primary"
            href={"/contact?service=" + encodeURIComponent(title) + "#enquiry"}
          >
            Enquire About {title}
          </Link>
        </article>
        <aside className="service-related">
          <h2>Explore this range</h2>
          {c.products.map((t) => (
            <Link
              key={t}
              href={"/services/" + t.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
            >
              {t}
            </Link>
          ))}
          <h2 className="mt-8">Other services</h2>
          {categories
            .filter((x) => x.slug !== c.slug)
            .map((x) => (
              <Link key={x.slug} href={"/services/" + x.slug}>
                {x.title}
              </Link>
            ))}
          <Link className="button dark" href="/contact">
            Discuss Your Project
          </Link>
        </aside>
      </section>
      <CTA />
    </>
  );
}
