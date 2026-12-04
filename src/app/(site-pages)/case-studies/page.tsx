"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "@/app/page.module.css";
import FadeIn from "@/components/FadeIn";
import { ArrowRight } from "lucide-react";

export default function CaseStudiesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "name": "Beeclue Tech Case Studies",
        "description": "Explore the portfolio and successful case studies by Beeclue Tech.",
        "url": "https://beeclue.com/case-studies"
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://beeclue.com" },
          { "@type": "ListItem", "position": 2, "name": "Case Studies" }
        ]
      }
    ]
  };

  return (
    <main className={styles.main}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* HEADER SECTION */}
      <FadeIn className={styles.baseSection} style={{ paddingTop: "20vh", minHeight: "40vh", display: "flex", alignItems: "center", paddingBottom: "5vh" }}>
        <div className={styles.heroContent}>
          <h1 className={styles.title} style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
            <span className={styles.titleLinePrimary}>Our Case Studies</span>
          </h1>
          <p className={styles.subtitle} style={{ fontSize: "1.25rem", maxWidth: "800px" }}>
            Explore how we’ve helped businesses across the GTA scale through powerful, custom digital solutions.
          </p>
        </div>
      </FadeIn>

      {/* CASE STUDIES LIST */}
      <FadeIn className={styles.baseSection} style={{ paddingTop: "2rem" }}>
        <div className={styles.caseStudyList}>

          <div className={styles.caseStudyListItem}>
            <div className={styles.caseStudyListImage}>
              <Image 
                src="/images/4ln-home.webp" 
                alt="4 Learning Naturally WordPress &amp; WooCommerce Website" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
            <div className={styles.caseStudyListContent}>
              <h2>4 Learning Naturally — Dyslexia-Friendly Storybook E-Commerce</h2>
              <p>
                We partnered with certified teacher Ann Kristoff to design and build 4ln.ca — a bespoke, accessible WordPress theme (&ldquo;Beeclue Sprig&rdquo;) and WooCommerce digital product store. Featuring Atkinson Hyperlegible typography, calm warm paper palettes, and automated digital fulfillment via Stripe and Apple Pay, the platform delivers multisensory eBooks and printable learning games for young readers.
              </p>
              <div>
                <Link href="/case-studies/4-learning-naturally" className={styles.ctaButtonLight}>
                  Read More <ArrowRight className={styles.arrow} size={20} />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.caseStudyListItem}>
            <div className={styles.caseStudyListImage}>
              <Image 
                src="https://cdn.jsdelivr.net/gh/beeclue/clients@main/self/wnw-home.webp" 
                alt="Work N Wear Shopify E-commerce Website" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
            <div className={styles.caseStudyListContent}>
              <h2>Work N Wear — Shopify Web Design &amp; AI Shopping Agent</h2>
              <p>
                We partnered with Work N Wear to refine their Canadian brand identity, engineer a modern, high-converting Shopify e-commerce platform, and deploy an intelligent AI shopping agent. The conversational assistant helps trade professionals select the right safety gear, discover active deals, and significantly increases online sales.
              </p>
              <div>
                <Link href="/case-studies/work-n-wear" className={styles.ctaButtonLight}>
                  Read More <ArrowRight className={styles.arrow} size={20} />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.caseStudyListItem}>
            <div className={styles.caseStudyListImage}>
              <Image 
                src="https://cdn.jsdelivr.net/gh/beeclue/clients@main/self/tuxedoframegallery.webp" 
                alt="Tuxedo Frame Gallery Website" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
            <div className={styles.caseStudyListContent}>
              <h2>Tuxedo Frame Gallery — Luxury Web Experience, Local SEO &amp; Social Media</h2>
              <p>
                We partnered with Atlanta&apos;s premier custom picture framing atelier and fine art gallery in Buckhead. We designed a luxury digital platform, established local SEO dominance across Metro Atlanta, and executed an engaging social media strategy showcasing 35+ years of master craftsmanship, museum-quality restoration, and local art collections.
              </p>
              <div>
                <Link href="/case-studies/tuxedo-frame-gallery" className={styles.ctaButtonLight}>
                  Read More <ArrowRight className={styles.arrow} size={20} />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.caseStudyListItem}>
            <div className={styles.caseStudyListImage}>
              <Image 
                src="https://cdn.jsdelivr.net/gh/beeclue/clients@main/self/iv-uniforms.webp" 
                alt="IV Uniforms Website" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
            <div className={styles.caseStudyListContent}>
              <h2>IV Uniforms — WooCommerce E-commerce Platform</h2>
              <p>
                We partnered with Ismaili Volunteer Uniforms to build a robust, custom WooCommerce e-commerce platform designed to coordinate uniform distribution across North America. The site features weight-based Canada Post API shipping calculations and localized Jamatkhana pickup selectors to streamline logistics.
              </p>
              <div>
                <Link href="/case-studies/iv-uniforms" className={styles.ctaButtonLight}>
                  Read More <ArrowRight className={styles.arrow} size={20} />
                </Link>
              </div>
            </div>
          </div>
          
          <div className={styles.caseStudyListItem}>
            <div className={styles.caseStudyListImage}>
              <Image 
                src="https://cdn.jsdelivr.net/gh/beeclue/clients@main/self/mac-mates.webp" 
                alt="MacMates Device Repair Website" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
            <div className={styles.caseStudyListContent}>
              <h2>MacMates — Digital Platform &amp; Local SEO</h2>
              <p>
                We partnered with Oakville's premier device repair experts to build a high-performance digital presence. With a comprehensive Next.js platform, robust local SEO, custom logo design, and detailed analytics, we significantly boosted their local search visibility and lead generation.
              </p>
              <div>
                <Link href="/case-studies/mac-mates" className={styles.ctaButtonLight}>
                  Read More <ArrowRight className={styles.arrow} size={20} />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.caseStudyListItem}>
            <div className={styles.caseStudyListImage}>
              <Image 
                src="https://cdn.jsdelivr.net/gh/beeclue/clients@main/self/tara-lattanzio.webp" 
                alt="Tara Lattanzio Family Law Website" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
            <div className={styles.caseStudyListContent}>
              <h2>Tara Lattanzio Family Law — Digital Platform &amp; Legal Branding</h2>
              <p>
                We partnered with Waterloo Region family law attorney Tara Lattanzio to build an authoritative, compassionate digital presence. Leveraging Next.js and Tailwind CSS, we engineered intuitive consultation workflows, empathetic reassurance modules, and robust local SEO designed to build immediate client trust and drive consultation inquiries.
              </p>
              <div>
                <Link href="/case-studies/tara-lattanzio" className={styles.ctaButtonLight}>
                  Read More <ArrowRight className={styles.arrow} size={20} />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.caseStudyListItem}>
            <div className={styles.caseStudyListImage}>
              <Image 
                src="https://cdn.jsdelivr.net/gh/beeclue/clients@main/self/newangkorwat.webp" 
                alt="New Angkor Wat Website" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
            <div className={styles.caseStudyListContent}>
              <h2>New Angkor Wat & David P. Cross — Digital Platform</h2>
              <p>
                We partnered with author and public defender David P. Cross to build a comprehensive digital platform that promotes his book &quot;For Who? For What?&quot; and the New Angkor Wat organization, focusing on a clean, premium user experience with seamless animations.
              </p>
              <div>
                <Link href="/case-studies/new-angkor-wat" className={styles.ctaButtonLight}>
                  Read More <ArrowRight className={styles.arrow} size={20} />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.caseStudyListItem}>
            <div className={styles.caseStudyListImage}>
              <Image 
                src="https://cdn.jsdelivr.net/gh/beeclue/clients@main/self/sure-shot-photobooth-rental.webp" 
                alt="Sure Shot Photobooth Website" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
            <div className={styles.caseStudyListContent}>
              <h2>Sure Shot Photobooth — Web Experience</h2>
              <p>
                We partnered with Sure Shot Photobooth to elevate their digital presence with a highly interactive, modern Next.js website. We focused on delivering immersive UX animations and deep Search Console integration to capture leads and showcase their premium event experiences.
              </p>
              <div>
                <Link href="/case-studies/sure-shot-photobooth" className={styles.ctaButtonLight}>
                  Read More <ArrowRight className={styles.arrow} size={20} />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.caseStudyListItem}>
            <div className={styles.caseStudyListImage}>
              <Image 
                src="https://cdn.jsdelivr.net/gh/beeclue/clients@main/self/blues-contracting-services.webp" 
                alt="Blues Contracting Services Website" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
            <div className={styles.caseStudyListContent}>
              <h2>Blues Contracting — Digital Transformation</h2>
              <p>
                We completely revitalized the web presence for Blues Contracting Services using modern Next.js technology. Through strategic UX design and rigorous technical SEO, we built a robust platform that highlights their construction expertise and builds immediate trust.
              </p>
              <div>
                <Link href="/case-studies/blues-contracting-services" className={styles.ctaButtonLight}>
                  Read More <ArrowRight className={styles.arrow} size={20} />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.caseStudyListItem}>
            <div className={styles.caseStudyListImage}>
              <Image 
                src="https://cdn.jsdelivr.net/gh/beeclue/clients@main/self/gir-security.webp" 
                alt="GIR Security Website" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
            <div className={styles.caseStudyListContent}>
              <h2>G.I.R Security — Digital Overhaul</h2>
              <p>
                We partnered with Guard In Response Security Services to build a strong digital presence with a custom job portal, driving inbound leads and streamlining recruitment. This comprehensive overhaul modernized their operational workflows and established trust in the competitive GTA market.
              </p>
              <div>
                <Link href="/case-studies/gir-security" className={styles.ctaButtonLight}>
                  Read More <ArrowRight className={styles.arrow} size={20} />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.caseStudyListItem}>
            <div className={styles.caseStudyListImage}>
              <Image 
                src="https://cdn.jsdelivr.net/gh/beeclue/clients@main/self/lbf-skin-clinic.webp" 
                alt="LBF Skin Clinic Website" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
            <div className={styles.caseStudyListContent}>
              <h2>LBF Skin Clinic — Brand & Web Experience</h2>
              <p>
                We partnered with LBF Skin Clinic to build a strong and elegant digital presence that reflects their focus on beauty, skincare, and client trust. With a custom WordPress website, new logo design, and optimized Google Business Profile, we elevated their local visibility and bookings.
              </p>
              <div>
                <Link href="/case-studies/lbf-skin-clinic" className={styles.ctaButtonLight}>
                  Read More <ArrowRight className={styles.arrow} size={20} />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.caseStudyListItem}>
            <div className={styles.caseStudyListImage}>
              <Image 
                src="https://cdn.jsdelivr.net/gh/beeclue/clients@main/self/consumer-seva.webp" 
                alt="Consumer Seva Empower Legal LLP Website" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
              />
            </div>
            <div className={styles.caseStudyListContent}>
              <h2>Consumer Seva — Law Firm WordPress Platform &amp; Content Engine</h2>
              <p>
                We partnered with Empower Legal LLP to build a nationwide legal consultancy platform for Consumer Seva on WordPress. We delivered custom website design, new brand and logo identity, an SEO-optimized legal blogging engine, and fully managed cloud hosting to drive high-intent inquiries for consumer grievances, legal notices, and trademark services.
              </p>
              <div>
                <Link href="/case-studies/consumerseva" className={styles.ctaButtonLight}>
                  Read More <ArrowRight className={styles.arrow} size={20} />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </FadeIn>
    </main>
  );
}
