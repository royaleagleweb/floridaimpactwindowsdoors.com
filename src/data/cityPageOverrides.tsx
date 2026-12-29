import Link from "next/link";
import type { ReactNode } from "react";
import type { FaqItem } from "@/lib/faqSchema";
import type { BuyerAnswerItem } from "@/components/BuyerAnswers";
import {
  aventura,
  coralSprings,
  davie,
  delrayBeach,
  fortLauderdale,
  miami,
  pembrokePines,
  plantation,
  weston,
  westPalmBeach,
} from "./cityHubOverrides";

export interface CityPageOverride {
  title: string;
  description: string;
  h1: ReactNode;
  heroIntro: ReactNode;
  countyBadge: string;
  uniqueHeading: string;
  uniqueBody: ReactNode;
  codeParagraph: ReactNode;
  hurricaneZone: string;
  buildingCodeNote?: string;
  officeLine?: string;
  faqs: FaqItem[];
  buyerAnswers?: {
    heading: string;
    intro?: ReactNode;
    items: BuyerAnswerItem[];
  };
}

function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-palm-600 font-semibold hover:text-palm-700 underline underline-offset-2">
      {children}
    </Link>
  );
}

const hollywood: CityPageOverride = {
  title: "Impact Windows in Hollywood, FL | Hollywood Office",
  description:
    "Licensed contractors install impact windows in Hollywood, FL. The office is at 3001 N 29th Ave Suite C. Broward HVHZ / Miami-Dade NOA products, permits pulled, free estimates. Call (754) 600-4876.",
  h1: (
    <>
      Impact Windows in <span className="gradient-text">Hollywood</span>, FL — Installed from N 29th Ave
    </>
  ),
  heroIntro: (
    <>
      Hollywood is our home base. A licensed contractor in your area measures, permits, and installs impact windows
      and doors. The office is at 3001 N 29th Ave Suite C, Hollywood, FL 33020 — not a remote call center.
      Beach condos along the Broadwalk, 1920s homes in Hollywood Lakes, and CBS ranches in Hollywood Hills all
      sit in Broward&apos;s High-Velocity Hurricane Zone, so the glass that gets installed has to carry a current Miami-Dade
      NOA, not a generic inland label.
    </>
  ),
  countyBadge: "Hollywood HQ · Broward HVHZ",
  uniqueHeading: "A Hollywood office, not a brand catalog with the city name swapped in",
  uniqueBody: (
    <>
      <p>
        Most &quot;impact windows Hollywood&quot; pages could be Fort Lauderdale with a find-replace. This one
        should not. The office is at 3001 N 29th Ave Suite C — just west of I-95, a short
        run to Hollywood Beach, Hollywood Lakes, Emerald Hills, Oakridge, and the 33020 neighborhoods around
        the shop. If you want to walk a{" "}
        <InlineLink href="/brands/pgt/">PGT WinGuard</InlineLink> sample or compare an{" "}
        <InlineLink href="/brands/es-windows/">ES Windows</InlineLink> aluminum single-hung next to a{" "}
        <InlineLink href="/brands/cgi/">CGI Sentinel</InlineLink> slider, you can do that here instead of
        guessing from a brochure.
      </p>
      <p>
        Hollywood is one city with two wind problems. East of US-1, salt spray and ocean fetch chew hardware
        and raise design pressure on Broadwalk condos and low-rise buildings along A1A. West toward Hollywood
        Hills and Emerald Hills, the threat is less salt and more neighbor debris — roof tile, oaks, and the
        same Wilma-style missiles that punched inland glass in 2005. The permit path is the same either way:
        City of Hollywood / Broward HVHZ. The licensed contractor pulls the permit, match anchors to the NOA, and meet the inspector.
      </p>
      <p>
        Airport-adjacent streets (FLL sits on Hollywood&apos;s north edge) are why a lot of 33021 and 33019
        owners ask about laminated glass even in a quiet week. Impact interlayers cut jet and I-95 noise
        better than the original single-pane aluminum that is still on many 1950s–60s Hollywood Hills ranches.
        That is a daily reason to replace, not a storm-season talking point.
      </p>
      <p>
        Hollywood sits between Dania Beach and Hallandale Beach. The Broadwalk and A1A are the beach
        side. Hollywood Boulevard runs to Young Circle and ArtsPark. Sheridan Street runs west toward
        Topeekeegee Yugnee Park and West Lake Park. North of Stirling Road, Fort Lauderdale-Hollywood
        International Airport and Port Everglades are the landmarks people use for the north end of
        town. The same Broward HVHZ rules cover the next cities over:{" "}
        <InlineLink href="/areas/dania-beach/">impact windows in Dania Beach</InlineLink> and, west of
        the Turnpike,{" "}
        <InlineLink href="/areas/cooper-city/">impact windows in Cooper City</InlineLink>. This page is
        the Hollywood service page. The shop address is here because the company is here.
      </p>
      <p>
        Brand fit from this shop: PGT WinGuard is the usual whole-house pick for typical Hollywood openings —
        vinyl or aluminum, single-hung and{" "}
        <InlineLink href="/services/door-types/sliding-glass/">sliding glass doors</InlineLink> from one factory.
        CGI is the conversation when a beach condo or a wide water-view slider needs a heavier coastal
        assembly. ES Windows is the conversation when you want every opening protected without stretching
        the budget, and you can wait for a South Florida-made aluminum line. A licensed contractor can install CWS when the
        opening calls for it. We are a referral service, not the manufacturer and not the installer — PGT, CGI, and ES manufacture; a licensed contractor in your area measures, permits, and sets the units.
      </p>
      <p>
        Financing and paperwork live on the same job:{" "}
        <InlineLink href="/financing/">financing options</InlineLink>, a free{" "}
        <InlineLink href="/get-estimate/">in-home estimate</InlineLink>, and straight answers on{" "}
        <InlineLink href="/faq/do-i-need-permit-for-impact-window-installation/">Hollywood permits</InlineLink>,{" "}
        <InlineLink href="/faq/do-impact-windows-lower-insurance-in-florida/">insurance credits</InlineLink>,
        and{" "}
        <InlineLink href="/brands/pgt/#compare">PGT vs ES</InlineLink> if you are still choosing a line.
        Call (754) 600-4876 — that number rings the Hollywood office.
      </p>
    </>
  ),
  codeParagraph: (
    <>
      Hollywood is in Broward County&apos;s High-Velocity Hurricane Zone. New impact windows and doors here
      need HVHZ-tested assemblies — typically a current Miami-Dade Notice of Acceptance — and a City of
      Hollywood permit with inspection. That is a stricter path than Palm Beach County, where a Florida
      Product Approval (FL#) is often accepted. The licensed contractor handles the Broward paperwork. The office is at 3001 N 29th Ave Suite C.
    </>
  ),
  hurricaneZone: "HVHZ (Broward)",
  buildingCodeNote: "City of Hollywood + FBC / NOA",
  officeLine: "3001 N 29th Ave Suite C, 33020 (HQ)",
  faqs: [
    {
      question: "Where is Florida Impact Windows & Doors in Hollywood?",
      answer:
        "Our shop and office is at 3001 N 29th Ave Suite C, Hollywood, FL 33020. Hollywood is the office — not a virtual storefront. Measuring, permitting, and installation are done by a licensed contractor in your area. Call (754) 600-4876.",
    },
    {
      question: "Are impact windows in Hollywood required to be Miami-Dade NOA products?",
      answer:
        "Hollywood is in Broward County’s High-Velocity Hurricane Zone, so replacement impact windows and doors generally need HVHZ-approved assemblies. In practice that means a current Miami-Dade NOA that matches the model, glass, and anchor schedule the inspector will see. The licensed contractor pulls the City of Hollywood permit and keep the approval documents with the job.",
    },
    {
      question: "Which impact window brand fits Hollywood Beach vs Hollywood Hills?",
      answer:
        "Beach and A1A condos often need higher design-pressure, corrosion-resistant assemblies — CGI Sentinel is a common conversation for large sliders and salt exposure. Typical Hollywood Hills and Emerald Hills houses usually land on PGT WinGuard for a whole-house mix of single-hungs and sliders. ES Windows is the value path when you want every opening protected on a tighter budget. Licensed contractors install all three from the Hollywood area and will not push a coastal series on an inland ranch just because it costs more.",
    },
    {
      question: "Do you pull the permit for Hollywood impact window replacement?",
      answer:
        "Yes. The licensed contractor pulls the City of Hollywood / Broward permit, schedules inspection, and installs to the product approval. Unpermitted glass is a problem at resale and on a wind-mitigation form. Permits are part of the job, not a homeowner homework assignment.",
    },
    {
      question: "How do I get a free impact window estimate in Hollywood?",
      answer:
        "Request a free in-home estimate or call (754) 600-4876. A Hollywood job starts with measurements from the Hollywood crew — not a phone-book price per window. We will recommend PGT, ES Windows, or CGI against your openings, HOA rules, and budget.",
    },
  ],
};

const bocaRaton: CityPageOverride = {
  title: "Impact Windows Boca Raton | Palm Beach County",
  description:
    "Impact windows in Boca Raton, with installation by a licensed contractor. Palm Beach County is a wind-borne debris region, not HVHZ — FL# products are often accepted. Permits pulled. Free estimates. (754) 600-4876.",
  h1: (
    <>
      Impact Windows in <span className="gradient-text">Boca Raton</span> — Palm Beach Rules, Not Broward HVHZ
    </>
  ),
  heroIntro: (
    <>
      Searching for impact windows in Boca Raton should not land you on a Broward template that calls every
      city an HVHZ. Boca is Palm Beach County: a wind-borne debris region where a current Florida Product
      Approval (FL#) is often accepted, and the City of Boca Raton — not Miami-Dade — signs the permit.
      A licensed contractor can still install the same PGT, CGI, and ES Windows lines used in Hollywood; the paperwork and the
      country-club design review are what change.
    </>
  ),
  countyBadge: "Palm Beach · not HVHZ",
  uniqueHeading: "Why Boca Raton is a different job than Hollywood or Miramar",
  uniqueBody: (
    <>
      <p>
        Hollywood and Miramar are Broward HVHZ. Boca Raton is not. Inspectors here are looking for a product
        approval that matches the opening and the Florida Building Code wind-borne debris rules for this
        municipality — often an FL# — rather than requiring a Miami-Dade NOA on every unit the way Broward
        typically does. If someone quotes you &quot;HVHZ-only&quot; glass for a West Boca CBS house without
        explaining the difference, they are recycling a Broward script. The licensed contractor pulls the City of Boca Raton
        permit and submit the approval the building department actually wants.
      </p>
      <p>
        East Boca (Mizner Park, Royal Palm Yacht, ocean and Intracoastal streets) still behaves like a
        coastal job: salt, higher wind on exposed elevations, and HOAs that care about bronze vs white
        frames as much as they care about the stamp on the glass. West Boca and the country-club belt —
        Boca West, Woodfield, Broken Sound, The Polo Club — is a different bottleneck. Architectural
        review boards want sightlines, grids, and colors that match the Mizner-influenced street. The
        hurricane problem is still real (Frances and Jeanne in 2004, then Wilma), but the delay is often
        the ARB packet, not the wind zone label.
      </p>
      <p>
        That is why brand choice in Boca is about openings and review boards, not a trophy logo.{" "}
        <InlineLink href="/brands/pgt/">PGT</InlineLink> WinGuard covers most single-family elevations and
        is easy to keep consistent across a whole house.{" "}
        <InlineLink href="/brands/cgi/">CGI</InlineLink> (Sentinel / Estate) is the conversation for
        oversized sliders, golf-course glass walls, and east-side buildings that need a heavier coastal
        assembly. <InlineLink href="/brands/es-windows/">ES Windows</InlineLink> is the value line when
        you want every opening done and the ARB will accept a clean aluminum profile. The office is at 3001 N 29th Ave Suite C in Hollywood — about a straight I-95 run north — and we treat Boca as a
        regular service city, not an afterthought.
      </p>
      <p>
        If you are comparing Boca quotes, read{" "}
        <InlineLink href="/blog/pgt-vs-cgi-impact-windows-comparison/">PGT vs CGI</InlineLink> and{" "}
        <InlineLink href="/brands/pgt/#compare">PGT vs ES Windows</InlineLink>, then look at{" "}
        <InlineLink href="/faq/do-i-need-permit-for-impact-window-installation/">who pulls the permit</InlineLink>{" "}
        and <InlineLink href="/financing/">financing</InlineLink>.{" "}
        <InlineLink href="/services/window-types/casement/">Casement</InlineLink> and{" "}
        <InlineLink href="/services/door-types/sliding-glass/">sliding glass doors</InlineLink> show up
        constantly on Boca club homes; picture windows and French doors show up on the Mizner elevations.
        Start with a free <InlineLink href="/get-estimate/">Boca Raton estimate</InlineLink> — (754) 600-4876.
      </p>
    </>
  ),
  codeParagraph: (
    <>
      Boca Raton is in Palm Beach County&apos;s wind-borne debris region. It is not in the High-Velocity
      Hurricane Zone that covers Miami-Dade and Broward. Impact windows still need a building permit and a
      current product approval; a Florida Product Approval (FL#) is often accepted here, whereas Hollywood
      and Miramar jobs typically need a Miami-Dade NOA. We submit what the City of Boca Raton building
      department requires for your address — we do not copy a Broward HVHZ packet onto a Boca permit by
      default.
    </>
  ),
  hurricaneZone: "Wind-borne debris (not HVHZ)",
  buildingCodeNote: "City of Boca Raton · FL# often accepted",
  officeLine: "Served from Hollywood HQ",
  faqs: [
    {
      question: "Is Boca Raton in the High-Velocity Hurricane Zone?",
      answer:
        "No. Boca Raton is in Palm Beach County, which is a wind-borne debris region under the Florida Building Code, not the HVHZ that covers Miami-Dade and Broward. You still need permitted, approved impact products (or another approved protection method). The approval path is often a Florida Product Approval (FL#) rather than a Miami-Dade NOA on every opening.",
    },
    {
      question: "Will Boca Raton accept an FL# instead of a Miami-Dade NOA?",
      answer:
        "Often yes. Palm Beach municipalities commonly accept current Florida Product Approvals that meet local wind-borne debris rules. The City of Boca Raton still decides what goes on the permit for your address, elevation, and product. The licensed contractor pulls the permit and submits the approval that matches the unit to be installed — we do not assume a Broward NOA package is required, or that any FL# will pass without checking the model.",
    },
    {
      question: "Do Boca country clubs and HOAs approve impact windows?",
      answer:
        "Most Boca Raton country-club communities (Boca West, Woodfield, Broken Sound, and similar) require architectural review for frame color, grids, and door style even when the glass is impact-rated. They are regulating the look of the street, not whether you are allowed hurricane protection. We provide cut sheets for the ARB packet and will not order a series the board has already rejected on your street.",
    },
    {
      question: "Why install impact windows in Boca Raton if I am not on the beach?",
      answer:
        "West Boca and the club communities still see hurricane debris — Frances and Jeanne in 2004 and Wilma in 2005 made that obvious inland. Impact glass is also the product that is always in place (no shutter crew), quieter on Glades and Palmetto Park traffic, and easier to document for insurance than a garage full of panels. Palm Beach rules are not a reason to leave original 1980s aluminum in the wall.",
    },
    {
      question: "Do you install impact windows in Boca Raton from the Hollywood shop?",
      answer:
        "Yes. Florida Impact Windows & Doors is based at 3001 N 29th Ave Suite C, Hollywood, FL 33020, and Boca Raton is a regular Palm Beach service city. A licensed contractor handles City of Boca Raton permitting, not a Broward form with the city name changed. Call (754) 600-4876 for a free estimate.",
    },
  ],
};

const miramar: CityPageOverride = {
  title: "Hurricane Windows & Impact Windows in Miramar, FL",
  description:
    "Hurricane windows and impact windows in Miramar, FL — Sunset Lakes, Riviera Isles, Town Center, and west Miramar. Broward HVHZ / NOA products, permits pulled, free estimates. Florida Impact Windows & Doors. (754) 600-4876.",
  h1: (
    <>
      Hurricane Windows and Impact Windows in <span className="gradient-text">Miramar</span>
    </>
  ),
  heroIntro: (
    <>
      Miramar homeowners searching for hurricane windows are usually not shopping a beach condo. They are
      in Sunset Lakes, Riviera Isles, Vizcaya, or west toward the Everglades, looking at two-story CBS homes
      that already &quot;meet code&quot; with shutters — and they want glass that is on the house every day
      of hurricane season. Miramar is Broward HVHZ. Licensed contractors install PGT, CGI, and ES Windows from our Hollywood
      shop and pull the City of Miramar permit.
    </>
  ),
  countyBadge: "Miramar · Broward HVHZ",
  uniqueHeading: "Hurricane windows in Miramar: the shutter house vs the glass house",
  uniqueBody: (
    <>
      <p>
        A lot of Miramar housing went up after 2000 with accordion or panel shutters as the legal opening
        protection. That is why &quot;hurricane windows Miramar&quot; and &quot;impact windows Miramar&quot;
        are the same shopping trip: people are tired of the pre-storm sprint on Miramar Parkway, Red Road,
        and the gated streets in Sunset Lakes. Permanent laminated glass does not make the wind lighter.
        It means you are not climbing a two-story gable with a panel while the cone is still wobbling.
      </p>
      <p>
        West Miramar is the wind story, not the salt story. Open Everglades fetch to the west raised
        Wilma&apos;s punch on newer roofs; tile from one house became the missile for the next. Impact
        windows are how you stop a neighbor&apos;s roof from becoming your living-room floor. Town Center
        and the mixed-use buildings along Miramar Parkway are a different product conversation (storefront
        and larger aluminum units). The residential cores — Sunset Falls, Island Reserve, Riviera Isles —
        are mostly standard single-hungs,{" "}
        <InlineLink href="/services/window-types/sliding/">horizontal rollers</InlineLink>, and{" "}
        <InlineLink href="/services/door-types/sliding-glass/">two- and three-panel sliders</InlineLink>{" "}
        on the lanai.
      </p>
      <p>
        Brand fit for a typical Miramar two-story:{" "}
        <InlineLink href="/brands/pgt/">PGT WinGuard</InlineLink> when you want one catalog for windows and
        doors and a name inspectors see constantly in Broward.{" "}
        <InlineLink href="/brands/es-windows/">ES Windows</InlineLink> when the goal is every opening
        protected and a South Florida-made line with a shorter production story.{" "}
        <InlineLink href="/brands/cgi/">CGI</InlineLink> when a lanai slider or a tall opening needs a
        higher design-pressure assembly than a builder-grade shutter house was designed around. We do not
        pretend Miramar is oceanfront just to upsell Sentinel on a standard bedroom window.
      </p>
      <p>
        Permits are City of Miramar / Broward HVHZ — Miami-Dade NOA products, not the Palm Beach FL# path
        we use in <InlineLink href="/areas/boca-raton/">Boca Raton</InlineLink>. Crews run from{" "}
        <InlineLink href="/areas/hollywood/">3001 N 29th Ave Suite C in Hollywood</InlineLink>, which is the
        next city north, not a three-county hop. Pair the estimate with{" "}
        <InlineLink href="/financing/">financing</InlineLink>,{" "}
        <InlineLink href="/faq/do-i-still-need-shutters-with-impact-windows/">whether you still need shutters</InlineLink>,
        and <InlineLink href="/brands/pgt/#compare">PGT vs ES</InlineLink>.{" "}
        <InlineLink href="/get-estimate/">Get a Miramar estimate</InlineLink> or call (754) 600-4876.
      </p>
    </>
  ),
  codeParagraph: (
    <>
      Miramar is in Broward County&apos;s High-Velocity Hurricane Zone, same band as Hollywood — not the
      Palm Beach wind-borne debris path used in Boca Raton. Impact window replacement here needs
      HVHZ-approved assemblies (typically a current Miami-Dade NOA) and a City of Miramar permit. The licensed contractor pulls
      that permit and install to the approval. Shutters already on the house can be a legal starting
      point; they are not a reason to skip the permit when you switch those openings to impact glass.
    </>
  ),
  hurricaneZone: "HVHZ (Broward)",
  buildingCodeNote: "City of Miramar + FBC / NOA",
  officeLine: "Served from Hollywood HQ",
  faqs: [
    {
      question: "Do I need hurricane windows in Miramar if my house already has shutters?",
      answer:
        "Not for code, if the shutters are approved and you actually close them. Most Miramar owners shopping hurricane windows want to stop deploying panels on a two-story house before every cone. Impact windows are the permanent method. Once every opening is impact-rated, you do not need shutters on those openings. We can leave shutters on a leftover garage or transom if that is the plan — we will not tell you to stack both on the same window for Broward code.",
    },
    {
      question: "Are impact windows in Miramar in the HVHZ?",
      answer:
        "Yes. Miramar is in Broward County’s High-Velocity Hurricane Zone. Replacement impact windows and doors generally need HVHZ-approved products — typically a current Miami-Dade NOA — and a City of Miramar permit. That is the same zone family as Hollywood, and a different permit story than Boca Raton in Palm Beach County.",
    },
    {
      question: "Which Miramar neighborhoods can a licensed contractor install hurricane windows in?",
      answer:
        "Licensed contractors install throughout Miramar, including Sunset Lakes, Sunset Falls, Riviera Isles, Vizcaya, Island Reserve, Miramar Park, the Town Center area, and the Miramar Parkway corridor. West Miramar openings are specified for Everglades fetch and neighbor-tile debris, not for ocean salt. Town Center mixed-use openings are a commercial conversation.",
    },
    {
      question: "PGT or ES Windows for a typical Miramar two-story home?",
      answer:
        "PGT WinGuard is the usual whole-house specification when you want vinyl or aluminum from a large Florida catalog and familiar Broward inspections. ES Windows is the usual specification when lead time and covering every opening on a budget matter more than a broader options list. CGI enters when a lanai slider or tall unit needs a higher design pressure. Licensed contractors install all three and will price them on the same opening list.",
    },
    {
      question: "Do you pull City of Miramar permits for impact windows?",
      answer:
        "Yes. The licensed contractor pulls the City of Miramar / Broward permit, meets the inspector, and installs to the NOA. The company is based at 3001 N 29th Ave Suite C, Hollywood, FL 33020 — close enough that Miramar is a core service city. Call (754) 600-4876 for a free estimate.",
    },
  ],
};

const daniaBeach: CityPageOverride = {
  title: "Impact Windows & Doors in Dania Beach, FL",
  description:
    "Impact windows and doors in Dania Beach, Broward County — not Miami-Dade. HVHZ homes from the historic downtown to the Intracoastal. Free estimates.",
  h1: (
    <>
      Impact Windows & Doors in <span className="gradient-text">Dania Beach</span>, FL
    </>
  ),
  heroIntro: (
    <>
      Dania Beach is in Broward County, between Fort Lauderdale and Hollywood, on the county line with
      Miami-Dade. It is not a Miami-Dade city. The antique district along US-1, 1920s houses downtown,
      1960s concrete-block houses, and newer townhomes all sit in the High-Velocity Hurricane Zone, with
      the Intracoastal, Port Everglades, and the airport on the edges of town.
    </>
  ),
  countyBadge: "Dania Beach · Broward HVHZ",
  uniqueHeading: "A Broward city on the Miami-Dade line, not a Miami-Dade city",
  uniqueBody: (
    <>
      <p>
        Dania Beach was founded in 1904 and is one of the oldest cities in Broward. The housing is not
        one subdivision repeated. Downtown still has early wood-frame houses and non-standard openings.
        Later streets are concrete block and stucco. Townhome rows are newer. East of US-1, low
        elevation, the Intracoastal, and the Port Everglades channel are the water problem. West of
        I-95 the problem is more ordinary Broward debris: tile, trees, and older single-pane aluminum.
      </p>
      <p>
        Because the city is Broward, the permit path is the HVHZ path: a current Miami-Dade Notice of
        Acceptance that matches the opening, and a City of Dania Beach permit. A Florida Product Approval
        that a Palm Beach city might accept is not the packet we copy onto a Dania Beach job. The licensed contractor pulls
        the permit. The office is at 3001 N 29th Ave Suite C, a short drive south.
      </p>
      <p>
        Sliding glass doors show up on these houses as often as the windows do. If the search was for
        doors, start with{" "}
        <InlineLink href="/services/impact-doors/">impact doors</InlineLink> and the{" "}
        <InlineLink href="/services/door-types/sliding-glass/">sliding glass door</InlineLink> page, then
        come back to the openings on the house. Neighbors with the same Broward rules are{" "}
        <InlineLink href="/areas/hollywood/">impact windows in Hollywood</InlineLink> to the south and{" "}
        <InlineLink href="/areas/fort-lauderdale/">Fort Lauderdale</InlineLink> to the north.{" "}
        <InlineLink href="/areas/hallandale-beach/">Hallandale Beach</InlineLink> is the next city south
        of Hollywood.
      </p>
    </>
  ),
  codeParagraph: (
    <>
      Dania Beach is in Broward County&apos;s High-Velocity Hurricane Zone, not Miami-Dade County. The
      city limits sit on the Miami-Dade line, which is why the county gets mixed up. Replacement impact
      windows and doors need HVHZ-approved assemblies — typically a current Miami-Dade NOA — and a City
      of Dania Beach permit. That is the same zone family as Hollywood, and a different path from Palm
      Beach County, where an FL# is often accepted.
    </>
  ),
  hurricaneZone: "HVHZ (Broward)",
  buildingCodeNote: "City of Dania Beach + FBC / NOA",
  officeLine: "Served from Hollywood HQ",
  buyerAnswers: {
    heading: "Hurricane windows and impact doors in Dania Beach",
    intro:
      "Dania Beach is Broward HVHZ. These are the questions that usually sit behind “hurricane windows Dania Beach” and “impact doors Dania Beach.”",
    items: [
      {
        title: "Which approvals and permits apply?",
        body: (
          <>
            Replacement windows and doors in Dania Beach generally need a current Miami-Dade Notice of
            Acceptance that matches the opening, plus a City of Dania Beach permit. A Palm Beach FL#
            packet is the wrong template here. The licensed contractor pulls the city permit. The office is at 3001 N 29th Ave Suite C, Hollywood.
          </>
        ),
      },
      {
        title: "What do published cost ranges look like?",
        body: (
          <>
            Across South Florida, a standard impact window is typically $500 to $1,500 installed, and a
            full home with 15 to 20 openings often lands around $10,000 to $30,000. Sliding glass doors
            are priced separately. Those are published starting ranges, not a Dania Beach quote — size,
            NOA configuration, and stucco repair move the number. See the{" "}
            <InlineLink href="/blog/impact-windows-cost-south-florida-2026/">2026 cost guide</InlineLink>.
          </>
        ),
      },
      {
        title: "Financing, timeline, and warranty",
        body: (
          <>
            Qualified buyers can use promotional 0% plans, longer fixed terms, or PACE where it fits — details
            are on <InlineLink href="/financing/">financing</InlineLink>. Most houses take one to three days
            on site after the units arrive; manufacturing is usually four to eight weeks, and the permit
            often adds two to four weeks. Manufacturer coverage is typically 10 years to a limited lifetime
            depending on the line, plus any workmanship warranty from the installing contractor. See{" "}
            <InlineLink href="/faq/what-warranty-comes-with-impact-windows/">the warranty FAQ</InlineLink>.
          </>
        ),
      },
    ],
  },
  faqs: [
    {
      question: "Is Dania Beach in Miami-Dade County or Broward County?",
      answer:
        "Broward County. Dania Beach is between Fort Lauderdale and Hollywood, on the county line with Miami-Dade. The city itself is Broward. Permits are City of Dania Beach permits, not Miami-Dade County permits.",
    },
    {
      question: "Are impact windows and doors in Dania Beach in the HVHZ?",
      answer:
        "Yes. All of Broward County is in the High-Velocity Hurricane Zone. Impact windows and doors in Dania Beach generally need a current Miami-Dade Notice of Acceptance for the size and anchors being installed, plus a City of Dania Beach permit and inspection.",
    },
    {
      question: "What kinds of homes are common in Dania Beach?",
      answer:
        "The city mixes 1920s wood-frame houses in the historic downtown, 1960s concrete-block houses, and newer townhomes. Older downtown openings are often not a stock size. East of US-1, houses deal with the Intracoastal and Port Everglades. West of I-95, the houses look more like the rest of inland Broward.",
    },
    {
      question: "Do you install impact doors in Dania Beach, or only windows?",
      answer:
        "Both. Entry doors and sliding glass doors are openings on the same Broward permit. A window-only scope leaves the largest opening on many of these houses unprotected. A licensed contractor measures windows and doors. The office is at 3001 N 29th Ave Suite C, Hollywood, and that contractor pulls the Dania Beach permit.",
    },
  ],
};

const tequesta: CityPageOverride = {
  title: "Impact Windows & Doors in Tequesta, FL",
  description:
    "Impact windows and doors in Tequesta, Palm Beach County. Not the HVHZ: river and inlet homes near Jupiter, where an FL# is often accepted. Free estimates.",
  h1: (
    <>
      Impact Windows & Doors in <span className="gradient-text">Tequesta</span>, FL
    </>
  ),
  heroIntro: (
    <>
      Tequesta is a Palm Beach County village at the Loxahatchee River and the Jupiter Inlet, on the
      Martin County line. It is not in the High-Velocity Hurricane Zone. Houses run from 1970s ranches
      to custom riverfront homes and golf-course houses around Tequesta Country Club, many of them with
      a lot of glass facing the water.
    </>
  ),
  countyBadge: "Tequesta · Palm Beach, not HVHZ",
  uniqueHeading: "A river-and-inlet village, with Palm Beach paperwork",
  uniqueBody: (
    <>
      <p>
        Tequesta sits at the north end of Palm Beach County, beside Jupiter and across the inlet from
        the coast. The Loxahatchee River is the southern and western edge of the village. Waterfront
        houses here were built to face that river, so the openings are larger than a typical inland
        ranch. Tequesta Country Club adds golf-course houses. Inland streets are more often 1970s
        single-family ranches. The tree canopy is part of the debris story in a storm, which Frances
        and Jeanne made obvious in 2004.
      </p>
      <p>
        Palm Beach County is a wind-borne debris region, not the HVHZ that covers Miami-Dade and
        Broward. A current Florida Product Approval is often what the Village of Tequesta permit asks
        for. We do not paste a Broward NOA packet onto a Tequesta application and call it the same job.
        Salt still matters on river and inlet elevations, so hardware and finish get specified for that
        exposure even when the approval type is an FL#.
      </p>
      <p>
        Jupiter is the neighboring city people often search instead.{" "}
        <InlineLink href="/areas/jupiter/">Impact windows in Jupiter</InlineLink> cover a larger town
        with the same county rules.{" "}
        <InlineLink href="/areas/palm-beach-gardens/">Palm Beach Gardens</InlineLink> and{" "}
        <InlineLink href="/areas/juno-beach/">Juno Beach</InlineLink> are farther south. For the
        difference between this county and Broward, read{" "}
        <InlineLink href="/blog/impact-window-cost-palm-beach-county/">Palm Beach County cost notes</InlineLink>.
        A licensed contractor measures Tequesta from the Hollywood shop and pull the local permit.
      </p>
    </>
  ),
  codeParagraph: (
    <>
      Tequesta is in Palm Beach County, not in the High-Velocity Hurricane Zone. Miami-Dade and Broward
      are the HVHZ. Tequesta is in the wind-borne debris region, where a Florida Product Approval (FL#)
      is often accepted. The Village of Tequesta still permits the work. We submit the approval that
      matches the product and the opening, rather than a copied Broward HVHZ package.
    </>
  ),
  hurricaneZone: "Wind-borne debris (not HVHZ)",
  buildingCodeNote: "Village of Tequesta · FL# often accepted",
  officeLine: "Served from Hollywood HQ",
  faqs: [
    {
      question: "Is Tequesta in the High-Velocity Hurricane Zone?",
      answer:
        "No. Tequesta is in Palm Beach County, which is a wind-borne debris region, not the HVHZ that covers Miami-Dade and Broward. Impact products still need a permit and a current approval. A Florida Product Approval is often accepted here.",
    },
    {
      question: "What county is Tequesta in?",
      answer:
        "Palm Beach County. The village is at the north end of the county, on the Martin County line, at the Loxahatchee River and the Jupiter Inlet. It is not in Martin County and it is not in Broward.",
    },
    {
      question: "What home styles are common in Tequesta?",
      answer:
        "Mostly single-family houses: 1970s ranches, custom waterfront homes with glass facing the Loxahatchee River, and golf-course houses around Tequesta Country Club. River elevations tend to have more glass than the inland streets.",
    },
    {
      question: "How is a Tequesta permit different from a Hollywood permit?",
      answer:
        "Hollywood is Broward HVHZ and typically needs a Miami-Dade NOA. Tequesta is Palm Beach County, and an FL# is often enough if it matches the opening. The licensed contractor pulls the Village of Tequesta permit either way. The office is at 3001 N 29th Ave Suite C, Hollywood.",
    },
  ],
};

const miamiLakes: CityPageOverride = {
  title: "Impact Windows & Doors in Miami Lakes, FL",
  description:
    "Impact windows and doors in Miami Lakes, Miami-Dade. HVHZ glass for planned ranch and two-story homes around the lakes and Town Center. Free estimates.",
  h1: (
    <>
      Impact Windows & Doors in <span className="gradient-text">Miami Lakes</span>, FL
    </>
  ),
  heroIntro: (
    <>
      Miami Lakes is a master-planned town in Miami-Dade County, built around a chain of lakes starting
      in the 1960s. Original sections are ranch and split-level concrete-block houses. Later sections,
      including Miami Lakes West, are two-story houses and townhomes. The whole town is in the
      High-Velocity Hurricane Zone.
    </>
  ),
  countyBadge: "Miami Lakes · Miami-Dade HVHZ",
  uniqueHeading: "A planned lake town, not a beach city with the name swapped",
  uniqueBody: (
    <>
      <p>
        Miami Lakes does not look like Miami Beach, and it should not be written like it. The Graham
        Companies planned the town on former dairy land. Streets wind around the lakes. Main Street and
        the Town Center are the commercial core. Neighborhoods such as Royal Oaks, Lakeshore, and Lake
        Patricia are single-family concrete-block houses, many of them from the 1960s and 1970s, with
        original aluminum single-hung or jalousie windows. Newer western sections add two-story houses
        and townhomes. HOAs in those sections often care that the new frames match the street.
      </p>
      <p>
        The town is inland Miami-Dade. There is no ocean salt story and no dune line. The lakes and the
        flat streets do not block wind, which is why Wilma in 2005 peeled roofs and sent tile through
        unprotected glass. The code story is still HVHZ: Miami-Dade County, a current Notice of
        Acceptance, and a Town of Miami Lakes permit. That is the same product standard as Hialeah or
        Doral, and a different approval path from Palm Beach County.
      </p>
      <p>
        Nearby pages with the same county rules:{" "}
        <InlineLink href="/areas/hialeah/">impact windows in Hialeah</InlineLink>,{" "}
        <InlineLink href="/areas/miami-gardens/">Miami Gardens</InlineLink>, and{" "}
        <InlineLink href="/areas/doral/">Doral</InlineLink>. For how Miami-Dade quotes differ from
        Broward, see{" "}
        <InlineLink href="/blog/impact-window-cost-miami-dade-county/">Miami-Dade cost notes</InlineLink>.
        A licensed contractor measures Miami Lakes. The office is at 3001 N 29th Ave Suite C in Hollywood.
      </p>
    </>
  ),
  codeParagraph: (
    <>
      Miami Lakes is in Miami-Dade County&apos;s High-Velocity Hurricane Zone, the same zone as the rest
      of the county and Broward. It is not on the Palm Beach path, where a Florida Product Approval is
      often accepted. Impact windows and doors here generally need a current Miami-Dade NOA and a Town
      of Miami Lakes permit. The licensed contractor pulls that permit and installs to the approval.
    </>
  ),
  hurricaneZone: "HVHZ (Miami-Dade)",
  buildingCodeNote: "Town of Miami Lakes + FBC / NOA",
  officeLine: "Served from Hollywood HQ",
  buyerAnswers: {
    heading: "Impact windows and hurricane windows in Miami Lakes",
    intro:
      "Miami Lakes is inland Miami-Dade HVHZ. The same buyer questions apply whether the search was “impact windows Miami Lakes” or “hurricane windows Miami Lakes.”",
    items: [
      {
        title: "Which approvals and permits apply?",
        body: (
          <>
            Miami Lakes is Miami-Dade HVHZ. Replacement glass generally needs a current Miami-Dade NOA
            and a Town of Miami Lakes permit — not a generic county form with the city name changed, and
            not a Palm Beach FL# packet. A licensed contractor measures and pulls the town permit. The office is at 3001 N 29th Ave Suite C.
          </>
        ),
      },
      {
        title: "What do published cost ranges look like?",
        body: (
          <>
            Published South Florida ranges are typically $500 to $1,500 per standard impact window
            installed, with many 15- to 20-opening homes around $10,000 to $30,000. Miami Lakes quotes
            still follow the opening list, HOA frame color, and whether the lanai slider is included.
            County notes are on the{" "}
            <InlineLink href="/blog/impact-window-cost-miami-dade-county/">Miami-Dade cost page</InlineLink>.
          </>
        ),
      },
      {
        title: "Financing, timeline, and warranty",
        body: (
          <>
            Financing options, including $0-down promotional plans for qualified buyers, are on{" "}
            <InlineLink href="/financing/">financing</InlineLink>. On-site install is usually one to three
            days after delivery; manufacturing is often four to eight weeks. Warranty is the manufacturer
            product coverage plus any workmanship warranty from the installing contractor —{" "}
            <InlineLink href="/warranties/">warranties</InlineLink>.
          </>
        ),
      },
    ],
  },
  faqs: [
    {
      question: "Is Miami Lakes in the High-Velocity Hurricane Zone?",
      answer:
        "Yes. Miami Lakes is in Miami-Dade County, and the entire county is in the HVHZ. Replacement impact windows and doors generally need a current Miami-Dade Notice of Acceptance and a Town of Miami Lakes permit.",
    },
    {
      question: "What do Miami Lakes houses usually look like?",
      answer:
        "The original sections are 1960s and 1970s ranch and split-level concrete-block houses with stucco, often still on aluminum single-hung or jalousie windows. Miami Lakes West and later sections add two-story houses and townhomes. Many streets are HOA communities that want the new frames to match.",
    },
    {
      question: "Is Miami Lakes a coastal install?",
      answer:
        "No. The town is inland, planned around its lakes, with the Palmetto Expressway and I-75 as the main highways. Wind and neighbor debris are the storm issue. Salt-air hardware specified for a beach condo is not the default conversation on these streets.",
    },
    {
      question: "Which nearby cities use the same permit rules?",
      answer:
        "Hialeah, Hialeah Gardens, Miami Gardens, and Doral are also Miami-Dade HVHZ. Each city still has its own building department. The licensed contractor pulls the Town of Miami Lakes permit for a Miami Lakes address, not a generic county form with the city name changed.",
    },
  ],
};

const loxahatchee: CityPageOverride = {
  title: "Impact Windows & Doors in Loxahatchee, FL",
  description:
    "Impact windows and doors in Loxahatchee, Palm Beach County. Not the HVHZ: acreage and equestrian homes beside the wildlife refuge. Free estimates.",
  h1: (
    <>
      Impact Windows & Doors in <span className="gradient-text">Loxahatchee</span>, FL
    </>
  ),
  heroIntro: (
    <>
      Loxahatchee, in western Palm Beach County, is acreage and equestrian property along the Arthur R.
      Marshall Loxahatchee National Wildlife Refuge — not a beach city and not the High-Velocity
      Hurricane Zone. Lots are often an acre or more, with ranch houses, barns, and custom homes rather
      than a repeated subdivision plan.
    </>
  ),
  countyBadge: "Loxahatchee · Palm Beach, not HVHZ",
  uniqueHeading: "Western acreage beside the refuge, with Palm Beach rules",
  uniqueBody: (
    <>
      <p>
        &quot;Loxahatchee&quot; on a 33470 address usually means the western Palm Beach communities along
        Southern Boulevard, Okeechobee Boulevard, and Seminole Pratt Whitney Road. Loxahatchee Groves is
        its own town in that area. The Acreage and the surrounding estate streets are mostly
        unincorporated Palm Beach County. The wildlife refuge, the northern Everglades, is the western
        edge. Wellington and Royal Palm Beach are the suburban cities to the east.
      </p>
      <p>
        Houses here are not a single floor plan. Equestrian properties often have a main house plus a
        barn, a guest house, or a workshop. Custom ranches and Mediterranean-style estates show up on
        the same roads as newer planned streets such as Fox Trail and Deer Run. Open terrain means wind
        crosses the refuge with little in the way. That is a design-pressure conversation. It does not
        turn Palm Beach County into the HVHZ.
      </p>
      <p>
        Palm Beach County is a wind-borne debris region. A Florida Product Approval is often the approval
        on the permit. Unincorporated addresses are reviewed by the county. Loxahatchee Groves reviews
        its own town. We say which one is on the proposal. Eastern neighbors with the same county rules
        are <InlineLink href="/areas/wellington/">impact windows in Wellington</InlineLink> and{" "}
        <InlineLink href="/areas/royal-palm-beach/">Royal Palm Beach</InlineLink>. The code contrast with
        Broward is on the{" "}
        <InlineLink href="/blog/impact-window-cost-palm-beach-county/">Palm Beach cost page</InlineLink>.
      </p>
    </>
  ),
  codeParagraph: (
    <>
      Loxahatchee is in Palm Beach County. It is not in the High-Velocity Hurricane Zone that covers
      Miami-Dade and Broward. Opening protection still applies in the wind-borne debris region, and a
      Florida Product Approval (FL#) is often accepted. Large custom openings and outbuildings still have
      to match the approval for that size. We do not treat a barn, a guest house, or a wide slider as a
      copy of a bedroom window.
    </>
  ),
  hurricaneZone: "Wind-borne debris (not HVHZ)",
  buildingCodeNote: "Palm Beach County or Loxahatchee Groves · FL# often accepted",
  officeLine: "Served from Hollywood HQ",
  faqs: [
    {
      question: "Is Loxahatchee in the HVHZ?",
      answer:
        "No. Loxahatchee is in western Palm Beach County, which is a wind-borne debris region, not the High-Velocity Hurricane Zone. Miami-Dade and Broward are the HVHZ. A Florida Product Approval is often accepted on Palm Beach permits.",
    },
    {
      question: "Is Loxahatchee its own city?",
      answer:
        "Partly. Loxahatchee Groves is an incorporated town. Much of the 33470 area people call Loxahatchee, including The Acreage, is unincorporated Palm Beach County. This page covers that western area. The county is Palm Beach either way.",
    },
    {
      question: "What homes are typical in Loxahatchee?",
      answer:
        "Acreage lots with ranch houses, equestrian properties that include barns or guest houses, and custom homes. Some newer streets, including Fox Trail and Deer Run, repeat a plan. Many older properties do not. Openings are often larger than a standard suburban single-hung.",
    },
    {
      question: "Who permits impact windows in Loxahatchee?",
      answer:
        "Unincorporated Palm Beach County addresses go through the county. The Town of Loxahatchee Groves permits inside the town. The licensed contractor identifies which one applies before the application goes in. The office is at 3001 N 29th Ave Suite C, Hollywood.",
    },
  ],
};

const cooperCity: CityPageOverride = {
  title: "Impact Windows & Doors in Cooper City, FL",
  description:
    "Impact windows and doors in Cooper City, Broward County. HVHZ glass for Rock Creek, Embassy Lakes, Monterra, and other CBS subdivisions. Free estimates.",
  h1: (
    <>
      Impact Windows & Doors in <span className="gradient-text">Cooper City</span>, FL
    </>
  ),
  heroIntro: (
    <>
      Cooper City is a Broward suburb between Davie and Pembroke Pines, with Southwest Ranches to the
      west. Most houses are 1980s and 1990s two-story concrete-block homes in subdivisions such as Rock
      Creek and Embassy Lakes, plus newer houses in Monterra. The city is in the High-Velocity Hurricane
      Zone.
    </>
  ),
  countyBadge: "Cooper City · Broward HVHZ",
  uniqueHeading: "Subdivision CBS houses, with Broward HVHZ permits",
  uniqueBody: (
    <>
      <p>
        A Cooper City house is usually a two-story concrete-block home with a tile roof, a two-car
        garage, and a screened lanai. Rock Creek, Embassy Lakes, Country Glen, and Cooper Colony are
        that pattern. Monterra is the newer end of town. The openings repeat more than they do in
        downtown Hollywood or Dania Beach, but a lanai slider and a second-story window are still the
        lines that change a quote. Many of these houses were built with shutter tracks rather than
        impact glass.
      </p>
      <p>
        Wilma in 2005 took tile off roofs in Rock Creek and Embassy Lakes, and that tile became the
        debris for the next house. The western edge, toward Southwest Ranches, is more open. None of
        that changes the code map: Cooper City is Broward, so it is HVHZ. The City of Cooper City
        permit expects an approval that matches the opening, typically a current Miami-Dade NOA. Palm
        Beach&apos;s FL# path is the wrong template here.
      </p>
      <p>
        Davie is north, Pembroke Pines is south, and Hollywood is east. Pages for those cities:{" "}
        <InlineLink href="/areas/davie/">impact windows in Davie</InlineLink>,{" "}
        <InlineLink href="/areas/pembroke-pines/">Pembroke Pines</InlineLink>, and{" "}
        <InlineLink href="/areas/hollywood/">impact windows in Hollywood</InlineLink>. The garage still
        counts as an opening if the goal is the whole house — see{" "}
        <InlineLink href="/services/door-types/garage/">impact garage doors</InlineLink>. A licensed contractor measures
        Cooper City. The office is the Hollywood shop.
      </p>
    </>
  ),
  codeParagraph: (
    <>
      Cooper City is in Broward County&apos;s High-Velocity Hurricane Zone, same as Davie, Pembroke
      Pines, and Hollywood. It is not on the Palm Beach wind-borne debris path. Impact windows and
      doors need HVHZ-approved assemblies — typically a current Miami-Dade NOA — and a City of Cooper
      City permit. Shutters already on the house can be a legal starting point. Switching those
      openings to impact glass still needs a permit.
    </>
  ),
  hurricaneZone: "HVHZ (Broward)",
  buildingCodeNote: "City of Cooper City + FBC / NOA",
  officeLine: "Served from Hollywood HQ",
  buyerAnswers: {
    heading: "Impact windows in Cooper City, FL",
    intro:
      "Cooper City is Broward HVHZ. Subdivision houses here usually have a lanai slider and, often, shutter tracks rather than impact glass.",
    items: [
      {
        title: "Which approvals and permits apply?",
        body: (
          <>
            Cooper City is Broward HVHZ. Impact windows and doors generally need a current Miami-Dade NOA
            and a City of Cooper City permit. Palm Beach’s FL# path is the wrong template. Switching
            shuttered openings to impact glass still needs a permit.
          </>
        ),
      },
      {
        title: "What do published cost ranges look like?",
        body: (
          <>
            Use the published South Florida ranges as a starting point: typically $500 to $1,500 per
            standard window installed, and about $10,000 to $30,000 for many 15- to 20-opening homes.
            A second-story window, a lanai slider, or an unrated garage door changes a Cooper City quote.
            See the <InlineLink href="/blog/impact-windows-cost-south-florida-2026/">cost guide</InlineLink>.
          </>
        ),
      },
      {
        title: "Financing, timeline, and warranty",
        body: (
          <>
            Payment plans are on <InlineLink href="/financing/">financing</InlineLink>. Most homes are
            installed in one to three days once product arrives. Manufacturer warranties run from about
            10 years to a limited lifetime depending on the line, plus any workmanship coverage from the installing contractor.
          </>
        ),
      },
    ],
  },
  faqs: [
    {
      question: "Is Cooper City in the HVHZ?",
      answer:
        "Yes. Cooper City is in Broward County, and all of Broward is in the High-Velocity Hurricane Zone. Impact windows and doors generally need a current Miami-Dade NOA and a City of Cooper City permit.",
    },
    {
      question: "What do Cooper City homes look like?",
      answer:
        "Mostly 1980s and 1990s two-story concrete-block houses with tile roofs, two-car garages, and screened lanais, in subdivisions such as Rock Creek, Embassy Lakes, Country Glen, and Cooper Colony. Monterra is newer. Many houses were built with shutter tracks.",
    },
    {
      question: "How is Cooper City different from Hollywood?",
      answer:
        "Both are Broward HVHZ, so the product standard is the same family. Hollywood includes beach condos, salt air, and older ranches. Cooper City is inland subdivisions with repeated two-story plans, a lanai slider, and western exposure toward Southwest Ranches. The City of Cooper City signs the permit, not the City of Hollywood.",
    },
    {
      question: "Do garage doors count on a Cooper City impact window job?",
      answer:
        "The garage is its own opening. Protecting the windows and leaving a non-rated garage door is a common way to miss whole-house opening protection. We can include an impact garage door in the same Cooper City scope, or phase it, as long as the proposal says which openings are in this visit.",
    },
  ],
};

const tamarac: CityPageOverride = {
  title: "Impact Windows in Tamarac, FL | Broward HVHZ",
  description:
    "Impact windows in Tamarac, Broward County. HVHZ glass for Mainlands, Woodlands, and other 1960s–70s communities. Permits pulled from Hollywood. Free estimates.",
  h1: (
    <>
      Impact Windows in <span className="gradient-text">Tamarac</span>, FL
    </>
  ),
  heroIntro: (
    <>
      Tamarac is a Broward city of 1960s–1970s active-adult communities such as the Mainlands and
      Woodlands, plus later single-family subdivisions. Original jalousie and awning windows failed
      across those streets in Wilma. The whole city is in the High-Velocity Hurricane Zone.
    </>
  ),
  countyBadge: "Tamarac · Broward HVHZ",
  uniqueHeading: "Garden condos and patio homes, with Broward HVHZ permits",
  uniqueBody: (
    <>
      <p>
        A Tamarac job is often a repeated unit type: low-rise garden condominiums and patio homes from
        the 1960s and 1970s, many still on jalousie or single-pane aluminum. Newer western subdivisions
        look more like the rest of inland Broward. HOAs in the older communities often have to approve
        frame color before a building-wide or unit-level replacement.
      </p>
      <p>
        Tamarac is Broward, so it is HVHZ. The City of Tamarac permit expects an approval that matches
        the opening, typically a current Miami-Dade NOA. Nearby pages with the same county rules:{" "}
        <InlineLink href="/areas/lauderdale-lakes/">Lauderdale Lakes</InlineLink>,{" "}
        <InlineLink href="/areas/north-lauderdale/">North Lauderdale</InlineLink>, and{" "}
        <InlineLink href="/areas/sunrise/">Sunrise</InlineLink>. A licensed contractor measures. The office is at 3001 N 29th Ave Suite C, Hollywood.
      </p>
    </>
  ),
  codeParagraph: (
    <>
      Tamarac is in Broward County&apos;s High-Velocity Hurricane Zone. It is not on the Palm Beach
      path, where an FL# is often accepted. Replacement impact windows and doors generally need a
      current Miami-Dade NOA and a City of Tamarac permit.
    </>
  ),
  hurricaneZone: "HVHZ (Broward)",
  buildingCodeNote: "City of Tamarac + FBC / NOA",
  officeLine: "Served from Hollywood HQ",
  buyerAnswers: {
    heading: "Impact windows in Tamarac, FL",
    intro:
      "“Impact windows Tamarac FL” usually means a 1960s–70s unit, an HOA, and a Broward HVHZ permit.",
    items: [
      {
        title: "Which approvals and permits apply?",
        body: (
          <>
            Tamarac is Broward HVHZ. Replacement windows generally need a current Miami-Dade NOA that
            matches the opening and a City of Tamarac permit. Condo associations may also require
            written appearance approval before the glass is ordered.
          </>
        ),
      },
      {
        title: "What do published cost ranges look like?",
        body: (
          <>
            Published South Florida ranges are typically $500 to $1,500 per standard impact window
            installed. Repeated condo openings can be simpler to measure than a custom house, but HOA
            rules, access, and remaining original jalousies still change the proposal. See the{" "}
            <InlineLink href="/blog/impact-windows-cost-south-florida-2026/">cost guide</InlineLink>.
          </>
        ),
      },
      {
        title: "Financing, timeline, and warranty",
        body: (
          <>
            Financing, including plans used by fixed-income owners, is on{" "}
            <InlineLink href="/financing/">financing</InlineLink>. On-site work is usually one to three
            days after the units arrive. Manufacturer coverage plus any workmanship warranty from the installing contractor is
            explained on <InlineLink href="/warranties/">warranties</InlineLink>.
          </>
        ),
      },
    ],
  },
  faqs: [
    {
      question: "Is Tamarac in the HVHZ?",
      answer:
        "Yes. Tamarac is in Broward County, and all of Broward is in the High-Velocity Hurricane Zone. Impact windows generally need a current Miami-Dade NOA and a City of Tamarac permit.",
    },
    {
      question: "What homes are common in Tamarac?",
      answer:
        "Large 1960s–1970s active-adult communities such as the Mainlands and Woodlands, with garden condominiums and patio homes, plus newer single-family subdivisions. Original jalousie and awning windows are still common in the older sections.",
    },
    {
      question: "Do Tamarac condo associations have to approve impact windows?",
      answer:
        "Often yes. Many associations require the new frames to match an approved color and profile. The licensed contractor includes that paperwork on the proposal when the building requires it.",
    },
    {
      question: "Do you pull the Tamarac permit?",
      answer:
        "Yes. The licensed contractor pulls the City of Tamarac permit, installs to the product approval, and meets the inspection. The office is at 3001 N 29th Ave Suite C, Hollywood.",
    },
  ],
};

const oaklandPark: CityPageOverride = {
  title: "Impact Windows & Sliding Doors in Oakland Park, FL",
  description:
    "Impact windows and sliding glass doors in Oakland Park, Broward HVHZ. Mid-century CBS homes, city permits, free estimates from Hollywood.",
  h1: (
    <>
      Impact Windows & Doors in <span className="gradient-text">Oakland Park</span>, FL
    </>
  ),
  heroIntro: (
    <>
      Oakland Park sits between Fort Lauderdale and Wilton Manors. Neighborhoods such as the Corals
      and North Andrews Gardens still have 1950s–1960s CBS ranches with non-standard openings. The
      city is Broward HVHZ. Sliding glass doors are a frequent part of the same permit as the windows.
    </>
  ),
  countyBadge: "Oakland Park · Broward HVHZ",
  uniqueHeading: "Mid-century openings, not a copied Fort Lauderdale page",
  uniqueBody: (
    <>
      <p>
        Oakland Park houses often mix original mid-century windows with later additions, so the
        opening list is rarely one stock size. East of I-95, Wilma sent trees through 1950s glass.
        The Corals and streets near the Intracoastal add water and debris exposure. Window replacement
        here is usually a full-frame job in CBS and stucco, not a simple insert into a 1990s vinyl
        buck.
      </p>
      <p>
        If the search was for sliders, start with{" "}
        <InlineLink href="/services/door-types/sliding-glass/">impact sliding glass doors</InlineLink>{" "}
        and <InlineLink href="/services/impact-doors/">impact doors</InlineLink>. Neighbors with the
        same Broward rules are{" "}
        <InlineLink href="/areas/fort-lauderdale/">Fort Lauderdale</InlineLink> and{" "}
        <InlineLink href="/areas/wilton-manors/">Wilton Manors</InlineLink>. The licensed contractor pulls the City of Oakland Park permit. The office is in Hollywood.
      </p>
    </>
  ),
  codeParagraph: (
    <>
      Oakland Park is in Broward County&apos;s High-Velocity Hurricane Zone. Replacement windows and
      doors generally need HVHZ-approved assemblies — typically a current Miami-Dade NOA — and a City
      of Oakland Park permit. That is a different path from Palm Beach County, where an FL# is often
      accepted.
    </>
  ),
  hurricaneZone: "HVHZ (Broward)",
  buildingCodeNote: "City of Oakland Park + FBC / NOA",
  officeLine: "Served from Hollywood HQ",
  buyerAnswers: {
    heading: "Impact sliding glass doors and windows in Oakland Park",
    intro:
      "Searches such as “impact sliding glass doors Oakland Park” and “window replacement Oakland Park” land on the same Broward HVHZ rules.",
    items: [
      {
        title: "Which approvals and permits apply?",
        body: (
          <>
            Oakland Park is Broward HVHZ. Windows and sliding glass doors generally need a current
            Miami-Dade NOA for the size being installed and a City of Oakland Park permit. A
            window-only scope can leave the largest opening on the house unprotected.
          </>
        ),
      },
      {
        title: "What do published cost ranges look like?",
        body: (
          <>
            Standard impact windows are typically $500 to $1,500 installed. Sliding glass impact doors
            on the published guides generally run about $1,500 to $5,000 depending on size. Mid-century
            openings that are not a stock size cost more than a repeated subdivision window. See the{" "}
            <InlineLink href="/blog/impact-windows-cost-south-florida-2026/">cost guide</InlineLink>.
          </>
        ),
      },
      {
        title: "Financing, timeline, and warranty",
        body: (
          <>
            Payment options are on <InlineLink href="/financing/">financing</InlineLink>. Most houses
            take one to three days on site after delivery. Warranty is manufacturer product coverage
            plus any workmanship warranty from the installing contractor.
          </>
        ),
      },
    ],
  },
  faqs: [
    {
      question: "Is Oakland Park in the HVHZ?",
      answer:
        "Yes. Oakland Park is in Broward County, which is entirely in the High-Velocity Hurricane Zone. Impact windows and doors generally need a current Miami-Dade NOA and a City of Oakland Park permit.",
    },
    {
      question: "Do you replace sliding glass doors in Oakland Park?",
      answer:
        "Yes. Sliding glass doors are openings on the same city permit as the windows. Many Oakland Park houses still have original or later non-impact sliders.",
    },
    {
      question: "Are Oakland Park window openings a standard size?",
      answer:
        "Often no. Mid-century CBS homes in neighborhoods such as the Corals and North Andrews Gardens frequently have non-standard openings and later additions that mixed window types.",
    },
    {
      question: "Who permits window replacement in Oakland Park?",
      answer:
        "The City of Oakland Park. The licensed contractor pulls that permit and schedules the inspection after installation. The office is at 3001 N 29th Ave Suite C, Hollywood.",
    },
  ],
};

const royalPalmBeach: CityPageOverride = {
  title: "Impact Windows in Royal Palm Beach, FL",
  description:
    "Impact windows in Royal Palm Beach, Palm Beach County. Not HVHZ: village permits, FL# often accepted, free estimates from Hollywood.",
  h1: (
    <>
      Impact Windows in <span className="gradient-text">Royal Palm Beach</span>, FL
    </>
  ),
  heroIntro: (
    <>
      Royal Palm Beach is a western Palm Beach County village of 1990s–2000s CBS homes in planned
      communities such as Madison Green and Crestwood. It is not in the High-Velocity Hurricane Zone.
      Many houses were built with shutters and are ready for permanent impact glass.
    </>
  ),
  countyBadge: "Royal Palm Beach · Palm Beach, not HVHZ",
  uniqueHeading: "A Palm Beach village, not a Broward HVHZ template",
  uniqueBody: (
    <>
      <p>
        Royal Palm Beach housing is mostly one- and two-story CBS homes with tile roofs and repeating
        openings. HOAs often require the new frames to match community standards. Western exposure
        toward the Everglades is an open-terrain wind conversation. It does not put the village in
        the HVHZ.
      </p>
      <p>
        Palm Beach County is a wind-borne debris region. A current Florida Product Approval (FL#) is
        often what the Village of Royal Palm Beach permit asks for. We do not paste a Broward NOA
        packet onto a Royal Palm Beach application and call it the same job. Neighbors with the same
        county rules include{" "}
        <InlineLink href="/areas/wellington/">Wellington</InlineLink> and{" "}
        <InlineLink href="/areas/loxahatchee/">Loxahatchee</InlineLink>. County cost notes are on the{" "}
        <InlineLink href="/blog/impact-window-cost-palm-beach-county/">Palm Beach cost page</InlineLink>.
      </p>
    </>
  ),
  codeParagraph: (
    <>
      Royal Palm Beach is in Palm Beach County, not in the High-Velocity Hurricane Zone that covers
      Miami-Dade and Broward. Opening protection still applies in the wind-borne debris region, and a
      Florida Product Approval (FL#) is often accepted. The Village of Royal Palm Beach still permits
      the work.
    </>
  ),
  hurricaneZone: "Wind-borne debris (not HVHZ)",
  buildingCodeNote: "Village of Royal Palm Beach · FL# often accepted",
  officeLine: "Served from Hollywood HQ",
  buyerAnswers: {
    heading: "Impact windows company serving Royal Palm Beach",
    intro:
      "“Impact windows company near me” from a Royal Palm Beach address is a Palm Beach permit question, not a Miami-Dade HVHZ packet.",
    items: [
      {
        title: "Which approvals and permits apply?",
        body: (
          <>
            Royal Palm Beach is Palm Beach County, outside the HVHZ. A current Florida Product
            Approval is often accepted if it matches the opening. The village still issues the permit.
            Miami-Dade and Broward jobs generally need a current NOA instead.
          </>
        ),
      },
      {
        title: "What do published cost ranges look like?",
        body: (
          <>
            Published South Florida ranges are typically $500 to $1,500 per standard impact window
            installed, with many full-home projects around $10,000 to $30,000. Repeating subdivision
            openings help; a large lanai slider and HOA color rules still move a Royal Palm Beach
            quote. See the{" "}
            <InlineLink href="/blog/impact-window-cost-palm-beach-county/">Palm Beach cost notes</InlineLink>.
          </>
        ),
      },
      {
        title: "Financing, timeline, and warranty",
        body: (
          <>
            Financing is on <InlineLink href="/financing/">financing</InlineLink>. On-site install is
            usually one to three days after manufacturing, which is often four to eight weeks. Warranty
            details are on <InlineLink href="/warranties/">warranties</InlineLink>. A licensed contractor measures. The office is at 3001 N 29th Ave Suite C, Hollywood.
          </>
        ),
      },
    ],
  },
  faqs: [
    {
      question: "Is Royal Palm Beach in the HVHZ?",
      answer:
        "No. Royal Palm Beach is in Palm Beach County, which is a wind-borne debris region, not the High-Velocity Hurricane Zone. A Florida Product Approval is often accepted. The village still permits the work.",
    },
    {
      question: "What homes are common in Royal Palm Beach?",
      answer:
        "Mostly 1990s–2000s CBS single-family homes in master-planned communities such as Madison Green, Crestwood, and Victoria Groves. Many were built with shutters rather than impact glass.",
    },
    {
      question: "Do Royal Palm Beach HOAs have to approve impact windows?",
      answer:
        "Often yes. Planned communities typically require the new frames to match approved exterior standards. The licensed contractor notes that on the proposal when the association requires it.",
    },
    {
      question: "Who permits impact windows in Royal Palm Beach?",
      answer:
        "The Village of Royal Palm Beach. The licensed contractor pulls that permit and installs to the approval that matches the opening. The office is at 3001 N 29th Ave Suite C, Hollywood.",
    },
  ],
};

const southMiami: CityPageOverride = {
  title: "Impact Windows in South Miami, FL | Older Homes",
  description:
    "Impact windows in South Miami, Miami-Dade HVHZ. Older CBS homes, non-standard openings, city permits. Free estimates from Hollywood.",
  h1: (
    <>
      Impact Windows in <span className="gradient-text">South Miami</span>, FL
    </>
  ),
  heroIntro: (
    <>
      South Miami is a compact Miami-Dade city around the Sunset Drive corridor. Surrounding streets
      are mostly 1940s–1960s CBS homes, bungalows, and ranches, many still on original aluminum
      windows. The city is in the High-Velocity Hurricane Zone. Older openings are often not a stock
      size.
    </>
  ),
  countyBadge: "South Miami · Miami-Dade HVHZ",
  uniqueHeading: "Older Miami-Dade houses, with city permits",
  uniqueBody: (
    <>
      <p>
        South Miami is not a 1990s subdivision. Mid-century CBS houses and bungalows around Sunset
        Drive, Dante Fascell Park, and Murray Park often have corroded aluminum frames and openings
        that were never a catalog size. Wilma’s tree canopy was the debris problem. Andrew’s outer
        edge hit homes south of Sunset Drive in 1992.
      </p>
      <p>
        Historic or architecturally distinctive houses still have to meet HVHZ product rules. For the
        installation questions that come with older openings, read{" "}
        <InlineLink href="/faq/impact-windows-in-older-homes/">impact windows in older homes</InlineLink>.
        Nearby Miami-Dade pages include{" "}
        <InlineLink href="/areas/coral-gables/">Coral Gables</InlineLink> and{" "}
        <InlineLink href="/areas/miami/">Miami</InlineLink>. The licensed contractor pulls the City of South Miami permit. The office is in Hollywood.
      </p>
    </>
  ),
  codeParagraph: (
    <>
      South Miami is in Miami-Dade County&apos;s High-Velocity Hurricane Zone. Replacement impact
      windows and doors generally need a current Miami-Dade NOA and a City of South Miami permit.
      That is a different approval path from Palm Beach County, where an FL# is often accepted.
    </>
  ),
  hurricaneZone: "HVHZ (Miami-Dade)",
  buildingCodeNote: "City of South Miami + FBC / NOA",
  officeLine: "Served from Hollywood HQ",
  buyerAnswers: {
    heading: "Installing impact windows in older South Miami homes",
    intro:
      "Searches about historic or older Miami houses often land here and on the older-homes FAQ. South Miami’s housing stock is the local version of that question.",
    items: [
      {
        title: "Which approvals and permits apply?",
        body: (
          <>
            South Miami is Miami-Dade HVHZ. Replacement windows generally need a current Miami-Dade
            NOA that matches the opening — including non-standard sizes — and a City of South Miami
            permit. Palm Beach FL# paperwork is the wrong path.
          </>
        ),
      },
      {
        title: "What do published cost ranges look like?",
        body: (
          <>
            Published ranges are typically $500 to $1,500 per standard window installed. Older South
            Miami openings that need custom fabrication, stucco cut-back, or structural work around
            the buck can land above a stock-size ranch window. See the{" "}
            <InlineLink href="/blog/impact-window-cost-miami-dade-county/">Miami-Dade cost notes</InlineLink>.
          </>
        ),
      },
      {
        title: "Financing, timeline, and warranty",
        body: (
          <>
            Financing is on <InlineLink href="/financing/">financing</InlineLink>. Custom older-home
            units still follow the usual manufacturing window of about four to eight weeks; on-site
            install is usually one to three days. Warranty is manufacturer coverage plus our
            workmanship warranty.
          </>
        ),
      },
    ],
  },
  faqs: [
    {
      question: "Is South Miami in the HVHZ?",
      answer:
        "Yes. South Miami is in Miami-Dade County, and the entire county is in the High-Velocity Hurricane Zone. Impact windows generally need a current Miami-Dade NOA and a City of South Miami permit.",
    },
    {
      question: "Can impact windows go into older South Miami homes?",
      answer:
        "Yes. Many South Miami houses are 1940s–1960s CBS homes and bungalows with original aluminum windows. Openings are often non-standard, so the units are measured and fabricated for that house rather than pulled from a stock size.",
    },
    {
      question: "Do older openings change the permit?",
      answer:
        "The HVHZ product rule stays the same. The approval still has to match the size and anchors being installed. Custom sizes need an approval that covers that configuration.",
    },
    {
      question: "Who permits impact windows in South Miami?",
      answer:
        "The City of South Miami. The licensed contractor pulls that permit and meets the inspection after installation. The office is at 3001 N 29th Ave Suite C, Hollywood.",
    },
  ],
};

export const cityPageOverrides: Record<string, CityPageOverride> = {
  hollywood,
  "boca-raton": bocaRaton,
  miramar,
  "fort-lauderdale": fortLauderdale,
  miami,
  weston,
  "pembroke-pines": pembrokePines,
  "coral-springs": coralSprings,
  plantation,
  davie,
  aventura,
  "delray-beach": delrayBeach,
  "west-palm-beach": westPalmBeach,
  "dania-beach": daniaBeach,
  tequesta,
  "miami-lakes": miamiLakes,
  loxahatchee,
  "cooper-city": cooperCity,
  tamarac,
  "oakland-park": oaklandPark,
  "royal-palm-beach": royalPalmBeach,
  "south-miami": southMiami,
};

export function getCityPageOverride(slug: string): CityPageOverride | undefined {
  return cityPageOverrides[slug];
}
