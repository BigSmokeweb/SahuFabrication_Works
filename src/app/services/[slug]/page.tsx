import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Ruler,
  Layers,
  ClipboardCheck,
  MessageSquare,
  ScanLine,
  FileCheck2,
  Hammer,
  Wrench,
  CircleCheck,
} from "lucide-react";
import { categories, services, findService } from "@/lib/services";
import { Breadcrumb, CTA } from "@/components/common";
import { EnquiryForm } from "@/components/enquiry-form";
import { ServiceKnowledge } from "@/components/service-knowledge";
import { isEnquiryDeliveryConfigured } from "@/lib/enquiry-config";
import { getServiceGuide } from "@/lib/service-guides";
import "../service-landing.css";

export function generateStaticParams() {
  return [
    ...categories.map((category) => ({ slug: category.slug })),
    ...services
      .filter(
        (service) =>
          !categories.some((category) => category.slug === service.slug),
      )
      .map((service) => ({ slug: service.slug })),
  ];
}
function resolve(slug: string) {
  const category = categories.find((item) => item.slug === slug);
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
  const page = resolve((await params).slug);
  return page
    ? {
        title: `${page.title} in Thane`,
        description: `Explore ${page.title.toLowerCase()} from Sahu Fabrication Works in Thane West. Discuss materials, dimensions, finishes and installation requirements.`,
      }
    : {};
}
const workflowIcons = [
  MessageSquare,
  ScanLine,
  FileCheck2,
  Hammer,
  Wrench,
  CircleCheck,
];

export default async function Service({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const page = resolve(slug);
  const guide = getServiceGuide(slug);
  if (!page || !guide) notFound();
  const { category, title } = page;
  const enquiryUrl = `/contact?service=${encodeURIComponent(title)}#enquiry`;
  const related = services.filter(
    (service) =>
      service.category.slug === category.slug && service.slug !== slug,
  );
  const chapters = [
    {
      title: "How it works",
      content: (
        <>
          <p>{guide.mechanism}</p>
          <div className="knowledge-callout">
            <Ruler size={20} aria-hidden="true" />
            <p>
              Bring measurements and photographs of your space. We’ll discuss
              the arrangement that suits the opening and how you intend to use
              it.
            </p>
          </div>
        </>
      ),
    },
    {
      title: "Site & installation",
      content: (
        <>
          <ul className="landing-list">
            {guide.checks.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          {guide.installation.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </>
      ),
    },
    {
      title: "Everyday use & care",
      content: (
        <>
          {guide.care.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </>
      ),
    },
    {
      title: "Before you enquire",
      content: (
        <>
          <p>
            A few useful details help us understand your requirement before
            discussing the specification and scope.
          </p>
          <ul className="landing-list">
            {guide.prepare.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          <Link className="text-link" href={enquiryUrl}>
            Share your requirement <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </>
      ),
    },
    {
      title: "Understanding your quote",
      content: (
        <>
          <p>
            Each quotation is based on the agreed work. These are the main
            factors to review when discussing or comparing a proposal.
          </p>
          <ul className="landing-list">
            {guide.quoteFactors.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          <p>
            Confirm the included work, any separate site preparation and the
            project schedule before proceeding.
          </p>
        </>
      ),
    },
  ];
  return (
    <div className="service-landing">
      <section className="service-hero">
        <div className="wrap">
          <Breadcrumb
            items={[
              { label: "Products & Services", href: "/services" },
              ...(slug !== category.slug
                ? [
                    {
                      label: category.title,
                      href: `/services/${category.slug}`,
                    },
                  ]
                : []),
              { label: title },
            ]}
          />
          <div className="service-hero-grid">
            <div className="service-hero-copy">
              <p className="service-badge">
                <span />
                Sahu Fabrication Works · Thane
              </p>
              <h1>
                {title}
                <span>Built around your space.</span>
              </h1>
              <p className="service-hero-intro">
                {guide.overview[0]
                  .split(/(?<=\.)\s+/)
                  .slice(0, 2)
                  .join(" ")}
              </p>
              <div className="service-hero-actions">
                <a className="button white" href="#options">
                  Explore your options{" "}
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a className="service-hero-secondary" href="#guide">
                  Read the detailed guide{" "}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
              <div className="service-hero-notes">
                <span>
                  <Ruler size={17} aria-hidden="true" />
                  Dimensions reviewed
                </span>
                <span>
                  <Layers size={17} aria-hidden="true" />
                  Material & finish options
                </span>
                <span>
                  <ClipboardCheck size={17} aria-hidden="true" />
                  Scope agreed with you
                </span>
              </div>
            </div>
            <EnquiryForm
              service={title}
              compact
              enabled={isEnquiryDeliveryConfigured()}
            />
          </div>
        </div>
      </section>
      <nav className="service-section-nav" aria-label="On this page">
        <div className="wrap">
          {[
            ["overview", "Overview"],
            ["options", "Your options"],
            ["quotation", "Quotation"],
            ["process", "Our process"],
            ["applications", "Applications"],
            ["guide", "Detailed guide"],
            ["faq", "FAQs"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
      </nav>
      <section id="overview" className="landing-section wrap landing-overview">
        <div className="service-product-visual">
          <Image
            src={category.image}
            alt={`${category.title} range`}
            width={1200}
            height={800}
            priority
            sizes="(max-width: 800px) 100vw, 48vw"
          />
          <span className="product-visual-label">{category.title}</span>
        </div>
        <div>
          <p className="eyebrow">Understand the service</p>
          <h2>The right fit starts with the details.</h2>
          {guide.overview.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p className="service-scope-note">
            Final design, specifications and availability are confirmed for your
            requirement.
          </p>
        </div>
      </section>
      <section id="options" className="landing-section landing-tinted">
        <div className="wrap">
          <div className="landing-section-heading">
            <p className="eyebrow">Your space. Your requirements.</p>
            <h2>Choose the details that matter.</h2>
            <p>
              Explore the decisions that shape your {title.toLowerCase()}. We’ll
              help you discuss the configuration, finish and fitting
              requirements together.
            </p>
          </div>
          <div className="configuration-grid">
            {guide.options.map((option, index) => (
              <article className="configuration-card" key={option.title}>
                <span className="configuration-number">0{index + 1}</span>
                <h3>{option.title}</h3>
                <p>{option.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="quotation" className="landing-section wrap">
        <div className="service-quotation">
          <div>
            <p className="eyebrow">A quotation that reflects the work</p>
            <h2>
              A clear scope.
              <br />A considered quote.
            </h2>
            <p>
              Dimensions, materials, operation and site conditions shape the
              final proposal. Start with your requirements so we can discuss
              what’s included.
            </p>
            <Link className="button white" href={enquiryUrl}>
              Request a service quotation{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="quotation-includes">
            <h3>What we discuss with you</h3>
            <ul>
              {guide.quoteFactors.map((text) => (
                <li key={text}>
                  <Check size={19} aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <a href="#guide">
              Get ready for your enquiry{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <section id="process" className="landing-section landing-tinted">
        <div className="wrap">
          <div className="landing-section-heading">
            <p className="eyebrow">From idea to installation</p>
            <h2>Good work follows a clear process.</h2>
            <p>
              Six stages to understand your space, agree the work and review the
              finished result.
            </p>
          </div>
          <ol className="workflow-grid">
            {guide.workflow.map((step, index) => {
              const Icon = workflowIcons[index];
              return (
                <li key={step.title}>
                  <div className="workflow-card-top">
                    <span>0{index + 1}</span>
                    <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <section id="applications" className="landing-section wrap">
        <div className="landing-section-heading">
          <p className="eyebrow">Practical possibilities</p>
          <h2>Considered for the way you use it.</h2>
          <p>
            The intended use helps us discuss the right specification. These are
            common settings to explore with our workshop.
          </p>
        </div>
        <div className="application-grid">
          {guide.applications.map((item, index) => (
            <article key={item.title}>
              <span className="application-number">/ 0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="guide" className="landing-section landing-tinted">
        <div className="wrap">
          <div className="landing-section-heading">
            <p className="eyebrow">A closer look</p>
            <h2>Your guide to {title.toLowerCase()}.</h2>
            <p>
              Choose a topic to understand operation, installation, care and the
              details to prepare before enquiring.
            </p>
          </div>
          <ServiceKnowledge chapters={chapters} />
        </div>
      </section>
      <section id="faq" className="landing-section wrap service-faq-section">
        <div className="faq-intro">
          <p className="eyebrow">Questions, answered</p>
          <h2>A little clarity before you start.</h2>
          <p>Frequently asked questions about {title.toLowerCase()}.</p>
          <Link href={enquiryUrl} className="text-link">
            Ask us about your project{" "}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="landing-faq">
          {guide.faqs.map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="service-project-banner">
        <div className="wrap">
          <div>
            <p className="eyebrow">Let’s make it work for you</p>
            <h2>
              Have a space in mind?
              <br />
              Let’s talk through the details.
            </h2>
          </div>
          <Link className="button primary" href={enquiryUrl}>
            Enquire About {title}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="landing-section wrap related-services">
        <div className="landing-section-heading">
          <p className="eyebrow">Keep exploring</p>
          <h2>Find the right solution for your space.</h2>
        </div>
        {related.length > 0 && (
          <div className="related-range">
            <h3>More from {category.title.toLowerCase()}</h3>
            <div>
              {related.map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`}>
                  {service.title}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}
        <div className="related-category-grid">
          {categories
            .filter((item) => item.slug !== category.slug)
            .map((item) => (
              <Link key={item.slug} href={`/services/${item.slug}`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  width={1200}
                  height={800}
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
                <div>
                  <h3>{item.title}</h3>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </div>
                <p>{item.short}</p>
              </Link>
            ))}
        </div>
      </section>
      <CTA />
    </div>
  );
}
