import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import HowItWorks from "@/components/HowItWorks";
import InstantEstimateBar from "@/components/InstantEstimateBar";
import BuyerAnswers from "@/components/BuyerAnswers";
import { homeGuides } from "@/lib/guideLinks";
import { GOOGLE_MAPS_LISTING_URL, GOOGLE_REVIEW_URL } from "@/lib/gbp";

export const metadata: Metadata = {
  title: { absolute: "Impact Windows & Doors in South Florida" },
  description:
    "Impact windows and doors for homes in Miami-Dade, Broward, and Palm Beach. Hurricane-rated installation and free in-home estimates. Call (754) 600-4876.",
  openGraph: {
    title: "Impact Windows & Doors in South Florida",
    description:
      "Impact windows and doors for homes in Miami-Dade, Broward, and Palm Beach. Hurricane-rated installation and free in-home estimates. Call (754) 600-4876.",
  },
  alternates: { canonical: "https://floridaimpactwindowsdoors.com/" },
};

const testimonials = [
  {
    name: "Verified Customer",
    location: "Google Review",
    text: "If I could give 10 stars, I would! We replaced all the windows and doors in the house and the process was a breeze! From the first visit where Abe, who are the company owners, explained the process, realistic timeline and what to expect.",
  },
  {
    name: "Verified Customer",
    location: "Google Review",
    text: "By far this was the best overall experience I have ever had. From the first conversation through installation, everything went smoothly. Thank you to both Abe for an exceptional experience.",
  },
  {
    name: "Verified Customer",
    location: "Google Review",
    text: "Abe have built and continue to operate an amazing business. Approaching each job with the utmost professionalism, personal attention and communication. From the first estimate to the installation it was almost effortless.",
  },
  {
    name: "Verified Customer",
    location: "Google Review",
    text: "From the moment I first met with Abe, I was intrigued by how they've consistently achieved five-star reviews. Now, having experienced their service first-hand with the installation of 15 windows in my home, I've found the answer.",
  },
  {
    name: "Verified Customer",
    location: "Google Review",
    text: "This is the company you want to call about impact windows and sliding glass doors. I got 5 quotes. Three were crazy high. Florida Impact and the other were way less. The other company had no reviews so I went with Florida Impact due to great reviews.",
  },
  {
    name: "Verified Customer",
    location: "Google Review",
    text: "I have to share a wonderful experience I had working with Florida Impact Windows. From the onset, Abe (the owners) were both very respectful, informative, and professional explaining the window installation process.",
  },
];

const StarRow = ({ className = "h-4 w-4 text-[#A9553A]" }: { className?: string }) => (
  <div className="flex">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className={className} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export default function HomePage() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Impact Windows & Doors in South Florida",
    description: "Impact windows and doors for homes in Miami-Dade, Broward, and Palm Beach County. Hurricane-rated installation and free in-home estimates.",
    url: "https://floridaimpactwindowsdoors.com/",
    isPartOf: { "@type": "WebSite", name: "Florida Impact Windows & Doors", url: "https://floridaimpactwindowsdoors.com" },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What makes an impact window so strong?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Impact windows are constructed with heavy-duty reinforced frames and impact-resistant laminated glass. A durable liner called polyvinyl butyral (PVB) keeps the glass bonded together even when cracked. A special silicone sealant anchors the laminated glass to the frame, ensuring the window continues to protect even after impact.",
        },
      },
      {
        "@type": "Question",
        name: "What is design pressure (DP) rating?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The most important performance factor for impact windows. This rating measures how much wind load (positive and negative pressure) a window can withstand, measured in pounds per square foot (psf). In South Florida, building codes require windows to meet minimum DP ratings based on location, building height, and exposure.",
        },
      },
      {
        "@type": "Question",
        name: "Can impact windows get you a discount on your insurance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes — after a licensed inspector documents every glazed opening on form OIR-B1-1802. Florida Statute §627.0629 requires carriers to offer wind-mitigation credits. Opening protection is all-or-nothing, and new inspections on or after April 1, 2026 use the revised form. The credit is not a fixed percentage for every house.",
        },
      },
      {
        "@type": "Question",
        name: "What is a High Velocity Hurricane Zone (HVHZ)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Florida Building Code designates high-velocity hurricane zones as areas most vulnerable to hurricanes. Only Miami-Dade and Broward County are designated as HVHZ. Of the 292 hurricanes that have hit the U.S. since 1851, 120 made landfall in Florida, and 57 hit Broward and Miami-Dade County.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between Low-E glass and tinted glass?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tinted glass blocks more of the sun's light than heat. Low-E glass blocks more of the sun's heat than light. Low-E glass reflects about 70-85% of the sun's heat, tinted glass reflects about 40-60%, and clear laminated glass reflects only about 10-30%.",
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <StickyMobileCTA />

      <section id="hero" className="relative min-h-[100svh] overflow-hidden">
        <Image
          src="/images/property-1.webp"
          alt="South Florida oceanfront home with floor-to-ceiling impact glass"
          width={1600}
          height={1067}
          className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
          priority
          fetchPriority="high"
        />
        <div className="hero-scrim absolute inset-0" />

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-start px-4 pb-6 pt-24 sm:px-6 lg:justify-end lg:pb-36 lg:pt-32">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F4D9C8] [text-shadow:0_1px_12px_rgba(5,30,42,0.65)]">
            South Florida impact windows &amp; doors
          </p>
          <h1 className="home-title max-w-4xl text-[clamp(48px,6.2vw,96px)] text-white [text-shadow:0_2px_18px_rgba(5,30,42,0.45)]">
            Live with the <em className="italic text-[#F4D9C8]">ocean</em> in every room.
          </h1>
          <p className="hero-description mt-4 max-w-2xl text-base leading-relaxed text-white md:mt-6 md:text-xl" data-speakable="true">
            Floor-to-ceiling views, open glass walls, and hurricane-rated protection for homes across Miami-Dade, Broward, and Palm Beach.
          </p>
          <p className="mt-3 hidden max-w-2xl text-sm leading-relaxed text-white/90 sm:block">
            A licensed contractor in your area measures, permits, and installs. Our office is at 3001 N 29th Ave Suite C, Hollywood. For the city itself, see{" "}
            <Link href="/areas/hollywood/" className="underline decoration-white/40 underline-offset-4 hover:decoration-[#F4D9C8]">
              impact windows in Hollywood
            </Link>
            .
          </p>

          <div className="mt-5 lg:hidden">
            <InstantEstimateBar />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 hidden lg:block">
          <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
            <InstantEstimateBar />
          </div>
        </div>
      </section>

      <section className="home-section bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/gallery-1.webp"
              alt="Contemporary South Florida home with large impact glass walls"
              width={1200}
              height={900}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="home-title text-4xl text-[#10242E] md:text-5xl">Impact windows</h2>
            <p className="mt-5 text-lg leading-relaxed text-[#4D616B]">
              Laminated impact glass stays in the frame after a debris hit, so wind and water stay outside. Miami-Dade and Broward jobs generally need a current Miami-Dade NOA; Palm Beach often accepts an FL#.
            </p>
            <ul className="mt-8 divide-y divide-[#E1D8C9] border-y border-[#E1D8C9]">
              {[
                { href: "/services/impact-windows/", label: "Impact window installation" },
                { href: "/services/window-replacement/", label: "Window replacement" },
                { href: "/services/energy-efficient-windows/", label: "Energy efficient windows" },
                { href: "/services/window-types/", label: "Window types" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex min-h-12 items-center justify-between py-3 text-[#10242E] hover:text-[#A9553A]">
                    <span>{item.label}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/blog/noise-reduction-impact-windows-south-florida/" className="link-terra mt-6 inline-block">
              Read the noise-reduction guide
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section bg-[#F6EFE4]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div className="lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/property-2.webp"
                alt="South Florida residence with impact doors and architectural openings"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:order-1">
            <h2 className="home-title text-4xl text-[#10242E] md:text-5xl">Impact doors &amp; shutters</h2>
            <p className="mt-5 text-lg leading-relaxed text-[#4D616B]">
              Sliding glass, French, and entry doors are the largest openings on many South Florida homes. Hurricane shutters remain an option when glass is not the right product for the opening.
            </p>
            <ul className="mt-8 divide-y divide-[#E1D8C9] border-y border-[#E1D8C9]">
              {[
                { href: "/services/impact-doors/", label: "Impact doors" },
                { href: "/services/door-types/sliding-glass/", label: "Sliding glass doors" },
                { href: "/services/door-replacement/", label: "Door replacement" },
                { href: "/services/hurricane-shutters/", label: "Hurricane shutters" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex min-h-12 items-center justify-between py-3 text-[#10242E] hover:text-[#A9553A]">
                    <span>{item.label}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/services/hurricane-shutters/" className="link-terra mt-6 inline-block">
              Compare shutters with impact glass
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="bg-[#0B4F6C] p-8 text-white md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F4D9C8]">Published ranges</p>
            <h2 className="home-title mt-4 text-4xl md:text-5xl">Transparent pricing</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/85">
              These are published South Florida ranges, not a quote for a specific house. A free in-home visit is how openings get priced.
            </p>
            <dl className="mt-10 space-y-6">
              <div className="border-t border-white/20 pt-5">
                <dt className="text-sm uppercase tracking-[0.14em] text-[#F4D9C8]">Standard window</dt>
                <dd className="mt-2 font-display text-4xl">$500–$1,500</dd>
              </div>
              <div className="border-t border-white/20 pt-5">
                <dt className="text-sm uppercase tracking-[0.14em] text-[#F4D9C8]">Typical home</dt>
                <dd className="mt-2 font-display text-4xl">$10,000–$30,000</dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/financing/" className="btn-terra">See financing</Link>
              <Link href="/blog/impact-windows-cost-south-florida-2026/" className="inline-flex min-h-11 items-center text-white underline decoration-white/40 underline-offset-4 hover:decoration-[#F4D9C8]">
                Read the cost guide
              </Link>
            </div>
          </div>
          <div className="border border-[#E1D8C9] p-8 md:p-12">
            <h2 className="home-title text-4xl text-[#10242E]">Brands we work with</h2>
            <p className="mt-5 leading-relaxed text-[#4D616B]">
              We are not PGT, CGI, ES Windows, or CWS, and we are not an authorized dealer. Those factories make the units. Ask about product lines during the estimate.
            </p>
            <ul className="mt-8 divide-y divide-[#E1D8C9] border-y border-[#E1D8C9]">
              {[
                { href: "/brands/pgt/", label: "PGT" },
                { href: "/brands/cgi/", label: "CGI" },
                { href: "/brands/es-windows/", label: "ES Windows" },
                { href: "/brands/custom-window-systems/", label: "CWS" },
              ].map((brand) => (
                <li key={brand.href}>
                  <Link href={brand.href} className="flex min-h-14 items-center justify-between py-3 font-display text-2xl text-[#07384D] hover:text-[#A9553A]">
                    <span className="whitespace-nowrap">{brand.label}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/brands/" className="link-terra mt-6 inline-block">View all brands</Link>
          </div>
        </div>
      </section>

      <HowItWorks />

      <section id="reviews" className="home-section bg-[#F6EFE4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 max-w-2xl">
            <h2 className="home-title text-4xl text-[#10242E] md:text-5xl">What Our Customers Say</h2>
            <div className="mt-5 flex items-center gap-2">
              <StarRow className="h-5 w-5 text-[#A9553A]" />
              <span className="text-sm font-medium text-[#4D616B]">on Google, Yelp &amp; BBB</span>
            </div>
          </div>

          <blockquote className="mb-8 border border-[#E1D8C9] bg-white p-8 md:p-12">
            <StarRow className="h-5 w-5 text-[#A9553A]" />
            <p className="my-6 font-display text-2xl leading-relaxed text-[#10242E] md:text-3xl">
              &ldquo;{testimonials[0].text}&rdquo;
            </p>
            <footer>
              <p className="font-semibold text-[#10242E]">{testimonials[0].name}</p>
              <p className="mt-0.5 text-sm text-[#4D616B]">{testimonials[0].location}</p>
            </footer>
          </blockquote>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(1, 6).map((t) => (
              <blockquote key={t.text} className="border border-[#E1D8C9] bg-white p-8">
                <StarRow />
                <p className="my-5 text-[15px] leading-relaxed text-[#4D616B]">&ldquo;{t.text}&rdquo;</p>
                <footer>
                  <p className="text-sm font-semibold text-[#10242E]">{t.name}</p>
                  <p className="mt-0.5 text-xs text-[#4D616B]">{t.location}</p>
                </footer>
              </blockquote>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href="/reviews/" className="link-terra inline-flex min-h-11 items-center">
              Read All Reviews
            </Link>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center border border-[#07384D] px-5 text-sm font-semibold text-[#07384D] hover:border-[#A9553A] hover:text-[#A9553A]"
            >
              Leave us a Google review
            </a>
          </div>
        </div>
      </section>

      <BuyerAnswers
        heading="Straight answers before you book a visit"
        intro="County rules, published cost ranges, insurance paperwork, and noise are the questions homeowners ask first."
        items={[
          {
            title: "Who measures, permits, and installs?",
            body: (
              <>
                Florida Impact Windows &amp; Doors is a referral service at 3001 N 29th Ave Suite C, Hollywood, FL 33020 — (754) 600-4876. We are not the installer. We are not PGT, CGI, ES Windows, or CWS, and we are not an authorized dealer. Those factories make the units. A licensed contractor in your area measures, permits, and sets them in Miami-Dade, Broward, and Palm Beach.
              </>
            ),
          },
          {
            title: "Which county rules apply?",
            body: (
              <>
                Miami-Dade and Broward are the High-Velocity Hurricane Zone. Replacement glass there generally needs a current Miami-Dade NOA. Palm Beach is a wind-borne debris region, not HVHZ — a Florida Product Approval (FL#) is often accepted. Fort Lauderdale is a service city in that HVHZ band, not our headquarters. See{" "}
                <Link href="/blog/high-velocity-hurricane-zone-miami-dade-broward/" className="link-terra">HVHZ rules</Link>.
              </>
            ),
          },
          {
            title: "What do impact windows cost?",
            body: (
              <>
                Published South Florida ranges are typically $500–$1,500 per standard window installed, and about $10,000–$30,000 for many 15- to 20-opening homes. Sliding glass doors are priced separately. See the{" "}
                <Link href="/blog/impact-windows-cost-south-florida-2026/" className="link-terra">cost guide</Link>
                {" "}and{" "}
                <Link href="/financing/" className="link-terra">financing</Link>.
              </>
            ),
          },
          {
            title: "Can impact windows lower insurance?",
            body: (
              <>
                Yes — after a licensed inspector documents every glazed opening on form OIR-B1-1802. Florida Statute §627.0629 requires carriers to offer wind-mitigation credits. The credit is not a fixed percentage for every house. See the{" "}
                <Link href="/faq/do-impact-windows-lower-insurance-in-florida/" className="link-terra">insurance FAQ</Link>
                {" "}and{" "}
                <Link href="/blog/wind-mitigation-inspection-insurance-discount/" className="link-terra">wind mitigation inspections</Link>.
              </>
            ),
          },
          {
            title: "Do impact windows reduce noise?",
            body: (
              <>
                Laminated impact glass is the usual first step for homes on busy roads. The interlayer dampens sound; homeowners typically notice a quieter interior after original single-pane or aluminum windows come out. Read the{" "}
                <Link href="/blog/noise-reduction-impact-windows-south-florida/" className="link-terra">noise-reduction guide</Link>.
              </>
            ),
          },
        ]}
      />

      <section className="home-section bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="home-title mb-10 text-4xl text-[#10242E] md:text-5xl">Impact window questions</h2>
          <div className="space-y-3">
            {[
              {
                q: "What makes an impact window so strong?",
                a: "Impact windows are constructed with heavy-duty reinforced frames and impact-resistant laminated glass. A durable liner called polyvinyl butyral (PVB) keeps the glass bonded together even when cracked. A special silicone sealant anchors the laminated glass to the frame, ensuring the window continues to protect even after impact.",
              },
              {
                q: "What is design pressure (DP) rating?",
                a: "The most important performance factor for impact windows. This rating measures how much wind load (positive and negative pressure) a window can withstand, measured in pounds per square foot (psf). In South Florida, building codes require windows to meet minimum DP ratings based on location, building height, and exposure.",
              },
              {
                q: "Can impact windows get you a discount on your insurance?",
                a: "Yes. Under Florida law (Statute §627.0629), all residential property insurance companies are required to offer discounts or credits to homeowners who harden their homes against hurricane damage, including through impact-resistant windows and doors.",
              },
              {
                q: "What is a High Velocity Hurricane Zone (HVHZ)?",
                a: "The Florida Building Code designates high-velocity hurricane zones as areas most vulnerable to hurricanes. Only Miami-Dade and Broward County are designated as HVHZ. Of the 292 hurricanes that have hit the U.S. since 1851, 120 made landfall in Florida, and 57 hit Broward and Miami-Dade County.",
              },
              {
                q: "What is the difference between Low-E glass and tinted glass?",
                a: "Tinted glass blocks more of the sun's light than heat. Low-E glass blocks more of the sun's heat than light. Low-E glass reflects about 70-85% of the sun's heat, tinted glass reflects about 40-60%, and clear laminated glass reflects only about 10-30%.",
              },
            ].map((faq) => (
              <details key={faq.q} className="group border border-[#E1D8C9] bg-white">
                <summary className="flex cursor-pointer items-center justify-between px-6 py-5 font-display text-lg text-[#10242E]">
                  <span className="pr-6">{faq.q}</span>
                  <span className="text-2xl leading-none text-[#4D616B] group-open:hidden" aria-hidden="true">+</span>
                  <span className="hidden text-2xl leading-none text-[#4D616B] group-open:inline" aria-hidden="true">−</span>
                </summary>
                <p className="px-6 pb-6 text-[15px] leading-relaxed text-[#4D616B]">{faq.a}</p>
              </details>
            ))}
          </div>
          <Link href="/faq/" className="link-terra mt-8 inline-block">View All FAQ Articles</Link>
        </div>
      </section>

      <section className="home-section bg-[#F6EFE4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="home-title mb-5 text-4xl text-[#10242E] md:text-5xl">We Serve These Counties</h2>
          <p className="mb-12 max-w-3xl text-lg leading-relaxed text-[#4D616B]">
            The Hollywood office is at 3001 N 29th Ave Suite C. Miami-Dade and Broward are HVHZ. Palm Beach is a wind-borne debris region — Fort Lauderdale is a service city, not our headquarters.
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                county: "Broward County",
                cities: [
                  { name: "Fort Lauderdale", href: "/areas/fort-lauderdale/" },
                  { name: "Hollywood", href: "/areas/hollywood/" },
                  { name: "Pembroke Pines", href: "/areas/pembroke-pines/" },
                  { name: "Dania Beach", href: "/areas/dania-beach/" },
                ],
              },
              {
                county: "Palm Beach County",
                cities: [
                  { name: "West Palm Beach", href: "/areas/west-palm-beach/" },
                  { name: "Boca Raton", href: "/areas/boca-raton/" },
                  { name: "Delray Beach", href: "/areas/delray-beach/" },
                  { name: "Jupiter", href: "/areas/jupiter/" },
                ],
              },
              {
                county: "Miami-Dade County",
                cities: [
                  { name: "Miami", href: "/areas/miami/" },
                  { name: "Miami Beach", href: "/areas/miami-beach/" },
                  { name: "Coral Gables", href: "/areas/coral-gables/" },
                  { name: "Aventura", href: "/areas/aventura/" },
                ],
              },
            ].map((area) => (
              <div key={area.county} className="border-t border-[#E1D8C9] pt-6">
                <h3 className="font-display text-2xl text-[#10242E]">{area.county}</h3>
                <ul className="mt-4 space-y-2">
                  {area.cities.map((city) => (
                    <li key={city.href}>
                      <Link href={city.href} className="text-[#4D616B] hover:text-[#A9553A]">{city.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href="/areas/" className="link-terra mt-10 inline-block">View all cities</Link>
          <div className="mt-16 border-t border-[#E1D8C9] pt-12">
            <h3 className="font-display text-2xl text-[#10242E]">Guides from the Hollywood office</h3>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {homeGuides.map((guide) => (
                <li key={guide.href}>
                  <Link href={guide.href} className="text-[#07384D] underline decoration-[#E1D8C9] underline-offset-4 hover:text-[#A9553A] hover:decoration-[#A9553A]">
                    {guide.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#07384D]">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[320px] lg:min-h-[520px]">
            <Image
              src="/images/gallery-1.webp"
              alt="South Florida home with floor-to-ceiling glass"
              width={1200}
              height={900}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-16 text-white sm:px-12 lg:px-16">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F4D9C8]">Hollywood office</p>
            <h2 className="home-title mt-4 text-4xl md:text-5xl">Visit or call</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/85">
              3001 N 29th Ave Suite C, Hollywood, FL 33020
            </p>
            <p className="mt-2 text-lg">
              <a href="tel:+17546004876" className="font-semibold text-white hover:text-[#F4D9C8]">(754) 600-4876</a>
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={GOOGLE_MAPS_LISTING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center border border-white/30 px-5 text-sm font-semibold text-white hover:border-[#F4D9C8] hover:text-[#F4D9C8]"
              >
                Google Maps
              </a>
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center border border-white/30 px-5 text-sm font-semibold text-white hover:border-[#F4D9C8] hover:text-[#F4D9C8]"
              >
                Leave a Google Review
              </a>
              <Link href="/contact/" className="btn-terra">Contact</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
