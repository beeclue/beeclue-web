import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import styles from "@/app/page.module.css";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CreditCard,
  Download,
  Eye,
  Globe,
  Layers,
  Palette,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "WordPress & Digital Publishing Case Study: 4 Learning Naturally | Beeclue",
  description:
    "Explore our case study for 4 Learning Naturally (4ln.ca). Learn how we built a custom dyslexia-friendly WordPress theme and WooCommerce digital product platform.",
  alternates: {
    canonical: "https://beeclue.com/case-studies/4-learning-naturally",
  },
};

export default function FourLearningNaturallyCaseStudy() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CaseStudy",
        "name": "4 Learning Naturally — Custom WordPress & Digital Publishing Platform",
        "description":
          "Custom WordPress theme (Beeclue Sprig) and WooCommerce digital downloads platform engineered for 4 Learning Naturally.",
        "datePublished": "2026-12-03",
        "dateModified": "2026-12-03",
        "image": "https://beeclue.com/images/4ln-home.webp",
        "author": {
          "@type": "Organization",
          "name": "Beeclue Tech",
        },
        "publisher": {
          "@type": "Organization",
          "name": "Beeclue Tech",
        },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://beeclue.com" },
          { "@type": "ListItem", "position": 2, "name": "Case Studies", "item": "https://beeclue.com/case-studies" },
          { "@type": "ListItem", "position": 3, "name": "4 Learning Naturally — Digital Publishing Platform" },
        ],
      },
    ],
  };

  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HEADER SECTION */}
      <FadeIn
        className={styles.baseSection}
        style={{ paddingTop: "20vh", minHeight: "50vh", display: "flex", alignItems: "center" }}
      >
        <div className={styles.heroContent}>
          <h1 className={styles.title} style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
            <span className={styles.titleLinePrimary}>4 Learning Naturally</span>
            <span className={styles.titleLine}>Digital Publishing Experience</span>
          </h1>
          <p className={styles.subtitle} style={{ fontSize: "1.25rem", maxWidth: "800px" }}>
            We partnered with certified Canadian teacher Ann Kristoff to build a custom,
            dyslexia-friendly WordPress and WooCommerce platform designed to deliver downloadable
            children&apos;s eBooks and printable learning games seamlessly to families and
            educators.
          </p>
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
            <a
              href="https://4ln.ca?utm_source=beeclue&utm_medium=portfolio&utm_campaign=4-learning-naturally"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaButton}
            >
              Visit Live Website <Globe size={20} />
            </a>
            <Link href="/contact" className={styles.ctaButton}>
              Start Your Project <ArrowRight className={styles.arrow} />
            </Link>
          </div>
        </div>
      </FadeIn>

      {/* OVERVIEW SECTION */}
      <FadeIn className={styles.luxuryIntro}>
        <div className={styles.luxuryBlobs}>
          <div className={styles.blob1}></div>
          <div className={styles.blob2}></div>
        </div>
        <div className={styles.luxuryIntroContent}>
          <div className={`${styles.luxuryText} ${styles.aboutSection}`}>
            <h2>Supporting Young Learners Online</h2>
            <p>
              <strong>4 Learning Naturally</strong> was founded by certified educator Ann Kristoff
              to make early reading and math more hands-on for children, drawing directly on her
              experience with dyslexia and multisensory teaching. To share these educational
              resources with families and teachers everywhere, they needed an inviting digital
              storefront built around accessibility and effortless digital delivery.
            </p>
            <p>
              We engineered a bespoke WordPress platform powered by our custom &ldquo;Beeclue
              Sprig&rdquo; theme and WooCommerce digital fulfillment. By pairing warm storybook
              aesthetics with dyslexia-conscious typography, automated checkout, and instant file
              delivery, we created a calm, self-sustaining publishing hub.
            </p>
          </div>

          <div className={styles.aboutImageContainer}>
            <div
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                position: "relative",
                width: "100%",
                height: "400px",
              }}
            >
              <Image
                src="/images/4ln-home.webp"
                alt="4 Learning Naturally Website Preview"
                fill
                priority
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
          </div>

          <div className={`${styles.luxuryCard} ${styles.fullWidthCard}`}>
            <h3>What We Delivered</h3>
            <p>
              A custom WordPress and WooCommerce platform engineered for readability, instant
              digital downloads, and effortless store management.
            </p>
            <div className={styles.luxuryChecklistGrid}>
              <div className={styles.luxuryCheckItem}>
                <Palette size={24} color="var(--primary-light)" />
                <span>Custom Storybook WordPress Theme</span>
              </div>
              <div className={styles.luxuryCheckItem}>
                <Eye size={24} color="var(--primary-light)" />
                <span>Dyslexia-Friendly Typography &amp; Palette</span>
              </div>
              <div className={styles.luxuryCheckItem}>
                <Download size={24} color="var(--primary-light)" />
                <span>Automated Digital Fulfillment</span>
              </div>
              <div className={styles.luxuryCheckItem}>
                <CreditCard size={24} color="var(--primary-light)" />
                <span>WooPayments &amp; Apple Pay Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* DETAILED FEATURES */}
      <FadeIn className={`${styles.baseSection} ${styles.servicesSection}`}>
        <div className={styles.servicesHeader}>
          <h2>Key Transformations</h2>
          <p>How Beeclue Tech brought 4 Learning Naturally&apos;s educational mission online.</p>
        </div>

        <div className={styles.scroller}>
          <div className={styles.serviceCard}>
            <Palette className={styles.serviceIcon} />
            <h3>Custom WordPress Theme Architecture</h3>
            <p>
              We developed a custom block theme paired with Elementor, crafting warm cream paper
              surfaces, arch-framed illustrations, and tactile category cards designed specifically
              around children&apos;s storytelling without bloated templates.
            </p>
          </div>
          <div className={styles.serviceCard}>
            <Eye className={styles.serviceIcon} />
            <h3>Accessible &amp; Dyslexia-Friendly UX</h3>
            <p>
              Self-hosted Atkinson Hyperlegible Next and Fraunces typography reduce reading strain,
              supported by low-glare background colors, clear keyboard focus states, and
              reduced-motion preferences throughout the site.
            </p>
          </div>
          <div className={styles.serviceCard}>
            <Download className={styles.serviceIcon} />
            <h3>Instant Digital Delivery Engine</h3>
            <p>
              We configured WooCommerce virtual download pipelines paired with WooPayments,
              Stripe, and Apple Pay so parents and educators receive immediate access to digital
              resources right after checkout.
            </p>
          </div>
          <div className={styles.serviceCard}>
            <Layers className={styles.serviceIcon} />
            <h3>Scalable Navigation &amp; Discovery</h3>
            <p>
              Structured intuitive browsing pathways by format, learning subject, and age group,
              along with clean parent account portals and compliant legal pages built to scale as
              new resources launch.
            </p>
          </div>
        </div>
      </FadeIn>

      {/* IMPACT SECTION */}
      <FadeIn className={`${styles.baseSection} ${styles.valueSection}`}>
        <div className={styles.valueHeader}>
          <h2>The Strategic Impact</h2>
        </div>
        <div className={styles.valueGrid}>
          <div className={styles.valueItem}>
            <CheckCircle2 className={styles.valueIcon} />
            <div>
              <h3>Accessible Reading Experience</h3>
              <p>
                Purpose-built typography, soft color contrast, and clean layouts ensure the digital
                experience reflects the inclusive philosophy behind the teaching materials.
              </p>
            </div>
          </div>
          <div className={styles.valueItem}>
            <CheckCircle2 className={styles.valueIcon} />
            <div>
              <h3>Hands-Free Digital Fulfillment</h3>
              <p>
                Automated payments and instant downloadable file delivery eliminate manual order
                processing, making every purchase immediate and effortless.
              </p>
            </div>
          </div>
          <div className={styles.valueItem}>
            <CheckCircle2 className={styles.valueIcon} />
            <div>
              <h3>Frictionless Checkout UX</h3>
              <p>
                Mobile-ready WooCommerce blocks with Apple Pay and Stripe support allow busy
                parents and teachers to complete orders in seconds.
              </p>
            </div>
          </div>
          <div className={styles.valueItem}>
            <CheckCircle2 className={styles.valueIcon} />
            <div>
              <h3>Future-Ready Publishing Platform</h3>
              <p>
                Modular WordPress and WooCommerce architecture makes publishing new stories,
                subject collections, and printable games turnkey from a single dashboard.
              </p>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* MORE RESOURCES / RELATED INDUSTRY */}
      <FadeIn
        className={styles.baseSection}
        style={{ textAlign: "center", borderTop: "1px solid var(--border)", paddingBottom: "10rem" }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <BookOpen size={48} color="var(--primary-light)" style={{ marginBottom: "2rem" }} />
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "1.5rem" }}>
            Need a Custom WordPress or Digital Storefront?
          </h2>
          <p
            style={{
              color: "var(--muted)",
              fontSize: "1.125rem",
              marginBottom: "2.5rem",
              lineHeight: "1.7",
            }}
          >
            Whether you are launching an educational initiative, digital publishing storefront, or
            custom WordPress platform, Beeclue Tech designs and engineers websites built for clarity
            and growth.
          </p>
          <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/wordpress-web-design-canada" className={styles.ctaButton}>
              Explore WordPress Design <ArrowRight className={styles.arrow} />
            </Link>
            <Link href="/contact" className={styles.ctaButtonLight}>
              Book a Strategy Call <ArrowRight className={styles.arrow} size={20} />
            </Link>
          </div>
        </div>
      </FadeIn>
    </main>
  );
}
