import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { faqPageJsonLd, type FaqItem } from "@/lib/faqSchema";

export const metadata: Metadata = {
  title: "Impact Window & Door Permits and the HVHZ in South Florida",
  description:
    "Which South Florida counties are in the High-Velocity Hurricane Zone, when a window or door replacement needs a permit, and how a Miami-Dade NOA differs from a Florida Product Approval.",
  alternates: { canonical: "/hvhz-window-door-permits/" },
  openGraph: {
    title: "Impact Window and Door Permits and the HVHZ in South Florida",
    description:
      "A plain-English guide to HVHZ product approvals and window and door permits in Miami-Dade, Broward, Palm Beach, and St. Lucie County.",
    type: "article",
    publishedTime: "2026-12-10",
  },
};

const PAGE_URL = "https://floridaimpactwindowsdoors.com/hvhz-window-door-permits/";
const PUBLISHED = "2026-12-10";

const faqs: FaqItem[] = [
  {
    question: "Which South Florida counties are in the High-Velocity Hurricane Zone?",
    answer:
      "Only Broward County and Miami-Dade County. The 2023 Florida Building Code, Building, Section 202 defines the High-Velocity Hurricane Zone as those two counties. Palm Beach County, St. Lucie County, and Martin County are not in the HVHZ. Monroe County, the Florida Keys, is not in it either.",
  },
  {
    question: "Is a Florida Product Approval the same thing as a Miami-Dade NOA?",
    answer:
      "No. A Notice of Acceptance is Miami-Dade County's local product approval. A Florida Product Approval is the statewide approval. In the HVHZ, the product has to be approved for HVHZ use: either a Notice of Acceptance that meets the HVHZ tests, or a Florida Product Approval whose limitations of use include the HVHZ. Outside the HVHZ, a Florida Product Approval tested to the wind-borne debris standards is the usual document, if the missile level and the design pressures match the opening. Ask the building department which document it wants for that address.",
  },
  {
    question: "Do I need a permit to replace windows in the existing openings?",
    answer:
      "Plan on yes. Florida Statute 553.79 requires a permit before someone alters or repairs a building, and Florida Building Code Section 105.1 requires a permit to alter or repair a building and to replace impact-resistant coverings. The short exemption list in Section 105.2 does not name windows or exterior doors. A 2026 law tells local governments to exempt some single-family work valued under $7,500, but that exemption does not cover structural work or property in a flood hazard area, and it is not automatic. Do not remove a window on the theory that the dollar exemption applies. Ask the building department for the address.",
  },
  {
    question: "Does the county or the city issue the window permit?",
    answer:
      "Whichever building department has jurisdiction over the property. In Broward County, cities issue building permits. The Broward County Board of Rules and Appeals interprets the code; it does not issue a window permit. In Miami-Dade, Palm Beach, and St. Lucie, many cities issue their own permits and the county issues them for unincorporated areas. A house that feels like it is in Miami may actually be in Coral Gables, Miami Beach, or unincorporated Miami-Dade. How Fort Lauderdale, the City of Miami, and Boca Raton each handle the counter is covered in a separate city article.",
  },
  {
    question: "How much does the permit cost, and how long does review take?",
    answer:
      "This guide does not give a fee or a number of days. Each building department sets its own fees and its own review time, and both change. Florida Statute 553.79 says inspection fees may not be based on the total cost of the project and may not exceed the department's actual inspection costs. Read that department's fee schedule, or ask them, before you budget a number.",
  },
  {
    question: "What does the inspector look at?",
    answer:
      "The inspector compares the products in the openings, and how they were anchored, with the approved permit and the product approval. The City of Miami's residential window and door checklist names a window and door buck inspection and a final inspection. Other departments may inspect different stages or use different names. Ask before the anchors are covered up. A passed inspection is what closes the permit.",
  },
  {
    question: "Does Palm Beach County require impact windows?",
    answer:
      "Not as a blanket rule for the whole county. Palm Beach County is outside the HVHZ. Glazed openings have to be impact-resistant, or protected by an approved impact-resistant covering, where the address is in the wind-borne debris region. That region depends on the code wind map and the definition in Section 202, not on the county line. Some inland addresses are outside it. An association can still require impact products where the code does not.",
  },
  {
    question: "Is Port St. Lucie in the HVHZ?",
    answer:
      "No. Port St. Lucie is in St. Lucie County. The City of Port St. Lucie building department issues permits inside the city. Unincorporated St. Lucie County is permitted by the county, not by the city. Whether a particular address is in the wind-borne debris region is a map question for that department.",
  },
  {
    question: "Can the windows be installed first and permitted later?",
    answer:
      "No. The statute requires the permit before the work. The code allows a permit application the next business day for emergency repairs of equipment. A planned window or door replacement is not that emergency path.",
  },
  {
    question: "Do hurricane shutters need a permit too?",
    answer:
      "Yes. Florida Building Code Section 105.1 requires a permit to install or replace impact-resistant coverings. An approved shutter or other approved covering can satisfy the opening-protection rule instead of impact glass, in the HVHZ and in the wind-borne debris region, if that product passes the test that applies and is installed as its approval shows. The covering still has to be permitted.",
  },
];

const sections = [
  { id: "counties", label: "Which counties" },
  { id: "hvhz", label: "What HVHZ means" },
  { id: "debris-region", label: "Wind-borne debris" },
  { id: "approvals", label: "NOA and FL#" },
  { id: "when-required", label: "When a permit is required" },
  { id: "steps", label: "Permit steps" },
  { id: "departments", label: "Building departments" },
  { id: "faq", label: "FAQ" },
  { id: "sources", label: "Sources" },
];

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="text-palm-700 font-semibold underline underline-offset-2 hover:text-palm-800"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function In({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-palm-700 font-semibold underline underline-offset-2 hover:text-palm-800">
      {children}
    </Link>
  );
}

export default function HvhzWindowDoorPermitsPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Impact window and door permits and the High-Velocity Hurricane Zone in South Florida",
    description:
      "Which South Florida counties are in the High-Velocity Hurricane Zone, when a window or door replacement needs a permit, and how a Miami-Dade Notice of Acceptance differs from a Florida Product Approval.",
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: {
      "@type": "Organization",
      name: "Florida Impact Windows & Doors",
      url: "https://floridaimpactwindowsdoors.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Florida Impact Windows & Doors",
      url: "https://floridaimpactwindowsdoors.com",
    },
    mainEntityOfPage: PAGE_URL,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://floridaimpactwindowsdoors.com/" },
      { "@type": "ListItem", position: 2, name: "Window and door permits and the HVHZ" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqs)) }} />

      <section className="relative py-20 bg-ocean-950 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute top-10 left-20 w-80 h-80 bg-palm-500/10 rounded-full blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-10 right-10 w-80 h-80 bg-ocean-500/10 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "1.5s" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">Permits and the HVHZ</span>
          </nav>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-palm-400 rounded-full animate-pulse" />
              <span className="text-sm text-palm-300 font-medium">Reference guide · December 2026</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white leading-tight mb-6">
              Impact window and door permits and the <span className="gradient-text">High-Velocity Hurricane Zone</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
              A plain-English guide for homeowners, realtors, associations, and anyone linking to the rules. It covers Miami-Dade, Broward, Palm Beach, and St. Lucie County, which is where this site&apos;s city pages are. Fees and review times are not listed, because those belong to the building department.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold bg-gray-100 text-gray-600 hover:bg-palm-50 hover:text-palm-600 transition-colors"
              >
                {section.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 space-y-16 text-gray-700 leading-relaxed">
          <section id="counties" className="scroll-mt-24 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900">Which counties are in the HVHZ</h2>
            <p>
              The <Ext href="https://codes.iccsafe.org/content/FLBC2023P2/chapter-2-definitions">2023 Florida Building Code, Building, Section 202</Ext> defines the High-Velocity Hurricane Zone in one sentence: this zone consists of Broward and Miami-Dade counties. The same definition is in the residential volume. Every address in those two counties is in the HVHZ. The line does not stop at the beach.
            </p>
            <p>Counties that are not in the HVHZ include:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Palm Beach County, including Boca Raton, West Palm Beach, Delray Beach, and Jupiter.</li>
              <li>St. Lucie County, including Port St. Lucie and Fort Pierce. This site has a <In href="/areas/port-st-lucie/">Port St. Lucie</In> page. The city is not in Palm Beach County.</li>
              <li>Martin County, between Palm Beach and St. Lucie. This site does not have a city page there. The county building department is linked below.</li>
              <li>Monroe County. The Keys are not part of the HVHZ, even though the wind speeds are high.</li>
            </ul>
            <p>
              Being outside the HVHZ does not mean a house has no wind or debris rules. It means the HVHZ product tests are not the minimum. The wind-borne debris region, below, is the other map people mix up with the HVHZ.
            </p>
          </section>

          <section id="hvhz" className="scroll-mt-24 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900">What the HVHZ changes for windows and doors</h2>
            <p>
              In the HVHZ, exterior walls, roofs, doors, skylights, glazing, and similar parts of the building envelope have to pass an impact test or be protected by an external device that passes that test. That rule is <Ext href="https://codes.iccsafe.org/content/FLBC2023P1/chapter-16-structural-design">Florida Building Code, Building, Section 1626</Ext>. The tests are the Miami-Dade protocols TAS 201, TAS 202, and TAS 203: impact, uniform static air pressure, and cyclic pressure.
            </p>
            <p>
              For openings up to and including 30 feet above grade, Section 1626.2 uses the large-missile test. The missile is a nominal 2-by-4 weighing 9 pounds, traveling at 50 feet per second. Essential facilities (Risk Category IV) use 80 feet per second. Above 30 feet, Section 1626.3 uses the small-missile test, with a stricter large-missile rule still applying to essential facilities. The test specimen is the whole assembly, including the frame and the anchors, and the fasteners in the test have to match the fasteners used in the field.
            </p>
            <p>
              Two things follow from that, and they are the part that shows up on a permit:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>The product approval has to be for that assembly, including the size, the glass, the mullions, and the anchor option that will actually be used. A different screw, or a different substrate than the approval names, is not what was tested.</li>
              <li>The approval also has to cover the positive and negative design pressures required for that opening. Those pressures come from the wind speed, the exposure, the height, and where the opening sits on the wall. There is no single pounds-per-square-foot number for every house in the HVHZ. The City of Miami&apos;s residential checklist points applicants to Sections 1620.2 and 1620.3 for the pressures on that city&apos;s form. Another city, or a waterfront exposure, can be a different number. Use the form for the department that has the address.</li>
            </ul>
            <p>
              Approved shutters, and other approved impact coverings, are a legal way to meet Section 1626. Impact glass is the other way. A garage door is an opening too. <In href="/blog/impact-garage-doors-hvhz-south-florida/">Impact garage doors in the HVHZ</In> covers that product. The permit question for a garage door is the same kind of question as for a window: the replacement needs an approval that matches the door, and it goes through the building department.
            </p>
            <p>
              The shorter HVHZ article on this site, <In href="/blog/high-velocity-hurricane-zone-miami-dade-broward/">Understanding the High-Velocity Hurricane Zone</In>, is the overview. This page is the permit and county version.
            </p>
          </section>

          <section id="debris-region" className="scroll-mt-24 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900">The wind-borne debris region is a different line</h2>
            <p>
              Outside the HVHZ, Section 1609.1.2 requires glazed openings in the wind-borne debris region to be impact-resistant or protected with an impact-resistant covering. Within 30 feet of grade, that is the large-missile test of ASTM E1996. Above 30 feet, it is the small-missile test. Garage and rolling doors in that section are held to an approved impact standard or ANSI/DASMA 115. Florida Building Commission course material on the 8th Edition states that ASTM E1886 and ASTM E1996 are the standards used for product approval in the rest of Florida, and that those standards alone are not what Miami-Dade and Broward use.
            </p>
            <p>
              Section 202 defines the wind-borne debris region, inside hurricane-prone regions, as areas within 1 mile of the mean high-water line where an Exposure D condition exists upwind at the waterline and the ultimate design wind speed is 130 mph or greater, or areas where that wind speed is 140 mph or greater. For a typical house, which is Risk Category II, and for Risk Category III buildings other than health-care facilities, the map is Figure 1609.3(1). Risk Category III health-care facilities use Figure 1609.3(2). Risk Category IV essential facilities use Figure 1609.3(3). The <Ext href="https://www2.myfloridalicense.com/building-codes-and-standards/faqs/">state building-code FAQ</Ext> tells people to confirm the wind speed with the local building official where a contour splits a jurisdiction.
            </p>
            <p>
              Read that as an address rule, not a county rule. Coastal and higher-wind parts of Palm Beach County and St. Lucie County are in the wind-borne debris region. Some inland addresses in those counties are not. This page does not label a city as in or out. The building department, using the map for that risk category, is the confirmation. An association&apos;s architectural rule can require impact products on a street where the code&apos;s debris region does not.
            </p>
          </section>

          <section id="approvals" className="scroll-mt-24 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900">Miami-Dade NOA versus Florida Product Approval</h2>
            <p>
              Windows, exterior doors, shutters, skylights, and the other building-envelope products covered by the state system are approved in one of two ways. The <Ext href="https://www2.myfloridalicense.com/building-codes-and-standards/faqs/">Department of Business and Professional Regulation FAQ</Ext> draws the line this way: a Miami-Dade approval is a local approval. A state approval whose limitation of use says it is approved for the High-Velocity Hurricane Zone can be used in Miami-Dade and in the rest of the state, within those limitations. The technical rule for the state system is <Ext href="https://www.flrules.org/gateway/ChapterHome.asp?Chapter=61G20-3">Rule 61G20-3, Florida Administrative Code</Ext>. <Ext href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0553/Sections/0553.842.html">Florida Statute 553.842</Ext> is the statute behind statewide and local product approval. A statewide approval has to be accepted by local governments when the product is used within the conditions of that approval.
            </p>
            <p>In practice, on a window or door permit, the two documents are:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-gray-900">Miami-Dade Notice of Acceptance (NOA).</strong> Issued by Miami-Dade Product Control. Commission course material states that an NOA meeting TAS 201, TAS 202, and TAS 203 is approved for use in Miami-Dade and Broward. Look the file number up in the <Ext href="https://www.miamidade.gov/building/pc-search_app.asp">Product Control search</Ext>. Read the expiration, the limitations, and the installation sheet, not only the cover. The first part of the file number is a filing date, not a promise that the document is still current.
              </li>
              <li>
                <strong className="text-gray-900">Florida Product Approval (the FL number).</strong> Search it on <Ext href="https://www.floridabuilding.org/pr/pr_app_srch.aspx">Florida Building Code Online</Ext>. For an HVHZ job, the listing has to say the product is approved for HVHZ use. A statewide approval that does not say that is the non-HVHZ path. Miami-Dade&apos;s own <Ext href="https://www.miamidade.gov/global/economy/building/windows-shutters-doors.page">window, shutter, and door page</Ext> says Florida Building Commission product approvals are acceptable, and its older checklist says a high-velocity approval from the Commission may be submitted in place of an NOA. The <Ext href="https://www.miami.gov/files/assets/public/v/2/document-resources/pdf-docs/building/checklists/residential-permit-exterior-windows-and-doors-applicant-checklist_remediated.pdf">City of Miami residential checklist</Ext> asks for a current Miami-Dade NOA or a state product approval, and it says the approval cannot be expired and must be for the code in effect.
              </li>
            </ul>
            <p>
              Broward does not run a third approval system. The <Ext href="https://www.broward.org/codeappeals">Broward County Board of Rules and Appeals</Ext> amends and interprets the Florida Building Code and the fire code, hears appeals, and certifies people. It does not issue the product approval and it does not issue the window permit. The city does. If a reviewer asks for a different document than the one in the proposal, the answer is on that city&apos;s checklist, not in a statewide slogan.
            </p>
            <p>
              Palm Beach County, St. Lucie County, and Martin County are outside the HVHZ, so the usual minimum is a Florida Product Approval that matches the missile level and the design pressures for the site. Many of those departments will also accept a Miami-Dade NOA. Confirm which one that department wants. Specifying an HVHZ-approved product on a Palm Beach house is a product choice. It is not what the HVHZ line requires, because that line stops at the Broward county line.
            </p>
            <p>
              How the three cities people ask about most often apply this is in <In href="/blog/impact-window-permits-fort-lauderdale-miami-boca/">permits in Fort Lauderdale, Miami, and Boca Raton</In>. That article stays at the city counter. This page stays at the county rule.
            </p>
          </section>

          <section id="when-required" className="scroll-mt-24 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900">When a permit is required</h2>
            <p>
              <Ext href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0553/Sections/0553.79.html">Florida Statute 553.79(1)(a)</Ext> makes it unlawful to construct, alter, modify, repair, or demolish a building without first obtaining a permit from the enforcing agency, unless another law says otherwise. <Ext href="https://codes.iccsafe.org/content/FLBC2023P1/chapter-1-scope-and-administration">Section 105.1</Ext> of the building code says the same thing for altering or repairing a building, and it specifically requires a permit to install or replace impact-resistant coverings. Shutters are that kind of covering.
            </p>
            <p>
              Section 105.2 lists work that does not need a permit. The list is gas, mechanical, and plumbing items, plus a narrow allowance for ordinary minor repairs that do not cut away a wall or change a required exit. Windows and exterior doors are not on the list. The <Ext href="https://www.miami.gov/Permits-Construction/Work-Exempt-from-Permit">City of Miami&apos;s exempt-work page</Ext> follows that pattern: painting, wallpaper, and similar work, not a window replacement. The city&apos;s <Ext href="https://www.miami.gov/My-Government/Departments/Building/Post-Storm-Permitting-Plan">post-storm permitting plan</Ext> says impact window or door replacement, sliding-door replacement, and garage-door replacement require a permit, and that replacing glass in an existing, undamaged, approved frame does not. If the job is glass only, ask that department whether the frame is the kind of frame the exemption is talking about. Do not treat the post-storm note as a statewide rule.
            </p>
            <p>
              A newer exemption in section 553.79(1)(g) tells a local government to exempt an owner of a single-family home, or the owner&apos;s contractor, from a permit for work valued at less than $7,500. The exemption does not apply in a flood hazard area, and it does not apply to electrical, plumbing, structural, mechanical, or gas work. The owner or contractor has to submit a written exemption request, with the contract or other proof of the work, before relying on it. Exterior windows and doors are part of the cladding that resists wind. Do not assume a replacement qualifies. Ask the building department, and do not start the demolition while you are asking.
            </p>
            <p>
              Replacing units in the existing openings is still a permit. Making the opening larger, or moving it, is a different and usually heavier permit, because the wall changes. The City of Miami says opening changes are not part of its homeowner express window review and belong on a remodeling permit. Other cities draw that line in their own checklists.
            </p>
            <p>
              An existing house does not have to be upgraded merely because the code got stricter after it was built. The permit, when there is work, is what brings the openings in that scope up to the code edition that applies. Interior doors are a separate question. This guide is about exterior windows and exterior doors, including sliding glass doors and garage doors.
            </p>
            <p>
              Association approval is not the building permit. A board can require a color, a series, or a written application that the city never sees, and the city can require a permit the board never sees. Condo and HOA door projects are covered in <In href="/blog/hoa-approval-impact-doors-condos-south-florida/">HOA approval for condo impact doors</In>.
            </p>
          </section>

          <section id="steps" className="scroll-mt-24 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900">The usual permit and inspection steps</h2>
            <p>
              Departments do not share one form. Section 553.79(1)(b) and (1)(e) require each local agency to post its application, the required attachments, and its review procedure on its website, and to accept a completed application electronically. Use that page for the address. The steps below are the pattern those statutes and the South Florida checklists describe. They are not a promise about a particular week.
            </p>
            <ol className="list-decimal pl-6 space-y-3">
              <li>
                <strong className="text-gray-900">Name the enforcing agency.</strong> City or county, from the property address. Filing with the neighbor city is how applications sit.
              </li>
              <li>
                <strong className="text-gray-900">Name the applicant.</strong> A licensed contractor applies when a contractor is doing the work. An owner-builder application is allowed only where the licensing exemptions and that department&apos;s rules allow it. Miami-Dade&apos;s window page says owner-builders have an extra form. <Ext href="https://discover.pbcgov.org/pzb/building/Pages/default.aspx">Palm Beach County&apos;s building division</Ext> lets owner-builders file online and requires them to appear in person with identification before the permit is issued.
              </li>
              <li>
                <strong className="text-gray-900">Submit the product packet with the application.</strong> Miami-Dade and the City of Miami ask for the current approval for each window, door, and mullion, the sizes, the positive and negative pressures, the glass type and thickness, and the anchor option marked on the approval. Mark the option that will be built. A full NOA packet with nothing highlighted is a common reason a review comes back.
              </li>
              <li>
                <strong className="text-gray-900">Wait for review.</strong> Section 553.79(2) says the agency is not to issue the permit until the required plans have been found in compliance, aside from the code&apos;s allowance for preliminary work such as a foundation. This page does not give a review time. Ask the department, or read the status it is required to post.
              </li>
              <li>
                <strong className="text-gray-900">Build what the approval shows.</strong> Anchors, substrate, buck, and flashing are part of the approval, not a field preference. If the opening size changes after the permit is issued, that is a revision, not a quiet adjustment.
              </li>
              <li>
                <strong className="text-gray-900">Call for the inspections that department lists.</strong> Section 553.79(1)(d) requires the agency to accept inspection requests electronically. The City of Miami residential checklist lists a buck inspection and a final. St. Lucie County&apos;s application list includes an existing-building window and door buck affidavit. Another city may only list a final, or may want to see the anchors before stucco closes. Ask before they are covered.
              </li>
              <li>
                <strong className="text-gray-900">Close the permit.</strong> For a single-family dwelling, section 553.79(1)(c) says the permit expires one year after it is issued, or on the effective date of the next Florida Building Code edition, whichever is later. The local government may extend it. That sentence is about single-family permits. Ask about any other occupancy. The City of Port St. Lucie says a recorded Notice of Commencement has to be on file before inspections are scheduled. Other departments apply the construction-lien statute on their own forms. Confirm the threshold with them rather than guessing a dollar amount.
              </li>
            </ol>
            <p>
              <Ext href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0553/Sections/0553.79.html">Section 553.79(1)(f)</Ext> also says inspection fees may not be based on the total cost of the project and may not exceed the actual inspection costs. The permit fee itself is whatever that agency has adopted. Look it up there.
            </p>
          </section>

          <section id="departments" className="scroll-mt-24 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900">Building departments by county</h2>
              <p>
                The links below are the public pages for the departments that cover the counties on this site&apos;s city pages, plus Martin County because it sits between Palm Beach and St. Lucie and is easy to misfile. If a city is not linked, start at that city&apos;s website and ask whether the city or the county permits the address.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold font-display text-gray-900">Miami-Dade County — in the HVHZ</h3>
              <p>
                The whole county is in the HVHZ. Unincorporated neighborhoods are permitted by the county. Cities that have their own building department, including the City of Miami, Miami Beach, Coral Gables, and Hialeah, permit work inside their limits. All of them are still HVHZ. The product is a current NOA or a Florida Product Approval approved for HVHZ use, for the code edition on the application.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <Ext href="https://www.miamidade.gov/global/economy/building/home.page">Miami-Dade County building</Ext> for unincorporated areas.
                </li>
                <li>
                  <Ext href="https://www.miamidade.gov/global/economy/building/windows-shutters-doors.page">Miami-Dade windows, shutters, and doors</Ext> — the county&apos;s submittal lists.
                </li>
                <li>
                  <Ext href="https://www.miamidade.gov/global/economy/board-and-code/product-approval.page">Miami-Dade Product Control</Ext> and the <Ext href="https://www.miamidade.gov/building/pc-search_app.asp">NOA search</Ext>.
                </li>
                <li>
                  <Ext href="https://www.miami.gov/My-Government/Departments/Building">City of Miami Building Department</Ext> and its <Ext href="https://www.miami.gov/files/assets/public/v/2/document-resources/pdf-docs/building/checklists/residential-permit-exterior-windows-and-doors-applicant-checklist_remediated.pdf">residential exterior window and door checklist</Ext>.
                </li>
              </ul>
              <p>
                City-counter differences for Miami, as opposed to the county, are in the <In href="/blog/impact-window-permits-fort-lauderdale-miami-boca/">Fort Lauderdale, Miami, and Boca Raton article</In>.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold font-display text-gray-900">Broward County — in the HVHZ</h3>
              <p>
                The whole county is in the HVHZ, including cities well west of the Intracoastal. Permits are issued by the city. The Board of Rules and Appeals is the code authority, not the permit counter. Product approval is the same HVHZ choice as in Miami-Dade: an NOA that meets the HVHZ tests, or a Florida Product Approval marked for HVHZ use. Confirm the document on that city&apos;s checklist.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <Ext href="https://www.broward.org/codeappeals">Broward County Board of Rules and Appeals</Ext>.
                </li>
                <li>
                  <Ext href="https://www.fortlauderdale.gov/government/departments-a-h/development-services/building-services">City of Fort Lauderdale Building Services</Ext>.
                </li>
                <li>
                  <Ext href="https://www.hollywoodfl.org/building">City of Hollywood Building Division</Ext>.
                </li>
              </ul>
              <p>
                Hollywood, Fort Lauderdale, Pembroke Pines, Miramar, Coral Springs, and the other Broward city pages on this site are all inside this zone. The Fort Lauderdale portion of the <In href="/blog/impact-window-permits-fort-lauderdale-miami-boca/">three-city permit article</In> is the closer look at that counter.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold font-display text-gray-900">Palm Beach County — not in the HVHZ</h3>
              <p>
                Palm Beach County is outside the HVHZ. The wind-borne debris question is by address, using the Section 202 definition and Figure 1609.3. The county building division permits unincorporated Palm Beach County. Boca Raton, West Palm Beach, Delray Beach, Boynton Beach, Jupiter, Wellington, and the other cities permit themselves. A Florida Product Approval is often the minimum document. An NOA is a higher test, not the county line.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <Ext href="https://discover.pbcgov.org/pzb/building/Pages/default.aspx">Palm Beach County Building Division</Ext> — unincorporated county. The main office is on Jog Road in West Palm Beach, and a limited south-county office is in Delray Beach.
                </li>
                <li>
                  <Ext href="https://www.wpb.org/Departments/Development-Services/Building-Division">City of West Palm Beach Building Division</Ext>.
                </li>
                <li>
                  <Ext href="https://www.myboca.us/157/Building-Permits-and-Inspections/">City of Boca Raton Building Permits and Inspections</Ext>.
                </li>
              </ul>
              <p>
                Boca Raton&apos;s extra layer, association and neighborhood appearance, is not a substitute for the building permit. That distinction is in the <In href="/blog/impact-window-permits-fort-lauderdale-miami-boca/">Boca Raton section of the city article</In>.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold font-display text-gray-900">St. Lucie County — not in the HVHZ</h3>
              <p>
                St. Lucie County is outside the HVHZ. <Ext href="https://www.stlucieco.gov/departments-and-services/permitting-zoning">St. Lucie County Permitting</Ext> covers unincorporated St. Lucie County and says the City of Port St. Lucie, the City of Fort Pierce, and the Town of St. Lucie Village issue their own permits. The county&apos;s <Ext href="https://www.stlucieco.gov/departments-and-services/planning-and-development-services/permitting-zoning/permit-applications">permit application list</Ext> includes an existing-building window and door buck affidavit, which is a sign that window and door work is a permit item there. The wind-borne debris status of a given lot is still an address question.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <Ext href="https://www.cityofpsl.com/Government/Your-City-Government/Departments/Building">City of Port St. Lucie Building Department</Ext>. The city says a recorded Notice of Commencement has to be submitted before inspections are scheduled.
                </li>
                <li>
                  <In href="/areas/port-st-lucie/">Port St. Lucie service page</In> on this site.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold font-display text-gray-900">Martin County — not in the HVHZ</h3>
              <p>
                Martin County is outside the HVHZ for the same reason Palm Beach and St. Lucie are: Section 202 names only Broward and Miami-Dade. This site does not have a Martin County city page. Start with the <Ext href="https://www.martin.fl.us/building">Martin County Building Department</Ext> and confirm whether the county or a city such as Stuart has the address. The wind-borne debris rule is the same address-level question as in Palm Beach.
              </p>
            </div>
          </section>

          <section className="scroll-mt-24 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900">Which code edition applies in December 2026</h2>
            <p>
              The edition in effect on the date of the permit application governs the work for the life of the permit and any extension. That is <Ext href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0553/Sections/0553.73.html">Florida Statute 553.73(7)(d)</Ext>. The 2023 Florida Building Code, 8th Edition, is the code this guide cites. The <Ext href="https://codes.iccsafe.org/content/FLBC2026V1.0">2026 Florida Building Code, 9th Edition</Ext>, takes effect December 31, 2026. A Florida Building Commission course on the 9th Edition cites section 553.73(7)(e) for that date.
            </p>
            <p>
              <Ext href="https://www.miamidade.gov/resources/economy/building/documents/fbc-ninth-code-change.pdf">Miami-Dade County&apos;s notice</Ext> says applications submitted through its portal after 4 p.m. on December 30, 2026, have to comply with the 2026 edition. Other departments set their own cutoff for what counts as &quot;submitted.&quot; If you are filing near the end of December 2026, ask that department which edition your application will vest, and make sure the product approval matches the edition they will review. The free code library is on <Ext href="https://codes.iccsafe.org/codes/united-states/florida">ICC&apos;s Florida page</Ext>, which is where the state FAQ sends readers.
            </p>
            <p>
              Nothing in a new edition, or in this page, is a reason to skip the department. If a checklist and this guide ever disagree, the checklist for that address wins.
            </p>
          </section>
        </div>
      </article>

      <section id="faq" className="scroll-mt-24 py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-palm-600 uppercase tracking-wider mb-3">FAQ</span>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900">Questions people ask before they file</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer p-6 font-bold text-gray-900 font-display text-lg hover:text-palm-600 transition-colors">
                  {faq.question}
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="sources" className="scroll-mt-24 py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900 mb-6">Sources</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            The rules above are drawn from these public documents. Local checklists control the application. This page does not publish permit fees or review times.
          </p>
          <ul className="space-y-3 text-gray-700">
            <li>
              <Ext href="https://codes.iccsafe.org/codes/united-states/florida">Florida Building Code, online at ICC</Ext> — 8th Edition (2023) definitions, Section 105, Section 1609, and Section 1626. The 9th Edition overview is at <Ext href="https://codes.iccsafe.org/content/FLBC2026V1.0">FLBC2026V1.0</Ext>.
            </li>
            <li>
              <Ext href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0553/Sections/0553.73.html">Florida Statute 553.73</Ext> — which code edition governs a permit.
            </li>
            <li>
              <Ext href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0553/Sections/0553.79.html">Florida Statute 553.79</Ext> — permits, the under-$7,500 single-family exemption, inspection requests, and single-family expiration.
            </li>
            <li>
              <Ext href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0553/Sections/0553.842.html">Florida Statute 553.842</Ext> and <Ext href="https://www.flrules.org/gateway/ChapterHome.asp?Chapter=61G20-3">Rule 61G20-3</Ext> — state product approval.
            </li>
            <li>
              <Ext href="https://www2.myfloridalicense.com/building-codes-and-standards/faqs/">DBPR building codes and standards FAQ</Ext> — local approval versus a state HVHZ approval.
            </li>
            <li>
              <Ext href="https://www.floridabuilding.org/fbc/commission/FBC_0824/Commission_Education_POC/836/836-2-PRESMAT.pdf">Florida Building Commission wind-load course (8th Edition)</Ext> — TAS 201, 202, and 203 for an NOA in Miami-Dade and Broward, and ASTM E1886 / E1996 outside the HVHZ.
            </li>
            <li>
              <Ext href="https://www.floridabuilding.org/pr/pr_app_srch.aspx">Florida Product Approval search</Ext> and <Ext href="https://www.miamidade.gov/building/pc-search_app.asp">Miami-Dade Product Control search</Ext>.
            </li>
            <li>
              <Ext href="https://www.miamidade.gov/global/economy/building/windows-shutters-doors.page">Miami-Dade window, shutter, and door requirements</Ext>, the <Ext href="https://www.miami.gov/files/assets/public/v/2/document-resources/pdf-docs/building/checklists/residential-permit-exterior-windows-and-doors-applicant-checklist_remediated.pdf">City of Miami residential checklist</Ext>, and <Ext href="https://www.miamidade.gov/resources/economy/building/documents/fbc-ninth-code-change.pdf">Miami-Dade&apos;s 9th Edition notice</Ext>.
            </li>
            <li>
              County and city building departments linked in the sections above: Broward Board of Rules and Appeals, Fort Lauderdale, Hollywood, Palm Beach County, West Palm Beach, Boca Raton, St. Lucie County, Port St. Lucie, and Martin County.
            </li>
          </ul>
          <p className="text-gray-600 leading-relaxed mt-8">
            Related pages on this site: <In href="/blog/florida-building-code-impact-window-requirements/">Florida Building Code requirements</In>, <In href="/blog/building-permits-impact-windows-south-florida/">the shorter permit overview</In>, <In href="/blog/impact-window-labeling-how-to-read/">how to read a window label</In>, <In href="/contractor-checklist/">the contractor checklist</In>, and <In href="/services/hurricane-shutters/">hurricane shutters</In>.
          </p>
        </div>
      </section>

      <section className="py-20 bg-ocean-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">If you want a contractor to pull the permit</h2>
          <p className="text-lg text-gray-300 mb-8">
            Florida Impact Windows &amp; Doors is a marketing and referral service and is not a contractor. A form or a call connects you with an independent, state-licensed contractor in your area. That contractor measures, submits the product approval the jurisdiction asks for, and installs. The office is at 3001 N 29th Ave Suite C, Hollywood, FL 33020. The building department still has the last word on the form.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/get-estimate/"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-palm-500 to-palm-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-palm-600 hover:to-palm-700 transition-all"
            >
              Request an estimate
            </Link>
            <a
              href="tel:+17546004876"
              className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
            >
              (754) 600-4876
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
