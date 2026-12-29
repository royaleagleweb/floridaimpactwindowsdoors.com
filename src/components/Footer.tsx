import Link from "next/link";
import Image from "next/image";
import ReferralNotice from "@/components/ReferralNotice";
import { GOOGLE_MAPS_LISTING_URL, GOOGLE_REVIEW_URL } from "@/lib/gbp";

const footerLinks = {
  services: [
    { name: "Impact Windows", href: "/services/impact-windows/" },
    { name: "Impact Doors", href: "/services/impact-doors/" },
    { name: "Hurricane Shutters", href: "/services/hurricane-shutters/" },
    { name: "Energy Efficient Windows", href: "/services/energy-efficient-windows/" },
    { name: "Window Replacement", href: "/services/window-replacement/" },
    { name: "Door Replacement", href: "/services/door-replacement/" },
    { name: "Commercial Services", href: "/services/commercial-services/" },
  ],
  windowTypes: [
    { name: "Single Hung", href: "/services/window-types/single-hung/" },
    { name: "Double Hung", href: "/services/window-types/double-hung/" },
    { name: "Casement", href: "/services/window-types/casement/" },
    { name: "Awning", href: "/services/window-types/awning/" },
    { name: "Sliding", href: "/services/window-types/sliding/" },
    { name: "Picture", href: "/services/window-types/picture/" },
    { name: "Bay Windows", href: "/services/window-types/bay/" },
    { name: "Bow Windows", href: "/services/window-types/bow/" },
    { name: "Hopper Windows", href: "/services/window-types/hopper/" },
  ],
  doorTypes: [
    { name: "Sliding Glass Doors", href: "/services/door-types/sliding-glass/" },
    { name: "French Doors", href: "/services/door-types/french/" },
    { name: "Entry Doors", href: "/services/door-types/entry/" },
    { name: "Patio Doors", href: "/services/door-types/patio/" },
    { name: "Pivot Doors", href: "/services/door-types/pivot/" },
    { name: "Garage Doors", href: "/services/door-types/garage/" },
    { name: "Storm Doors", href: "/services/door-types/storm/" },
  ],
  company: [
    { name: "Reviews", href: "/reviews/" },
    { name: "Blog", href: "/blog/" },
    { name: "Impact Window Cost", href: "/blog/impact-windows-cost-south-florida-2026/" },
    { name: "Financing Options", href: "/blog/financing-options-impact-windows-south-florida/" },
    { name: "Window ROI", href: "/blog/roi-impact-windows-south-florida/" },
    { name: "Noise Reduction", href: "/blog/noise-reduction-impact-windows-south-florida/" },
    { name: "Condensation", href: "/blog/impact-windows-reduce-condensation-south-florida/" },
    { name: "Wind Mitigation", href: "/blog/wind-mitigation-inspection-insurance-discount/" },
    { name: "FAQ", href: "/faq/" },
    { name: "Financing", href: "/financing/" },
    { name: "Our Process", href: "/our-process/" },
    { name: "Warranties", href: "/warranties/" },
    { name: "Hurricane Tips", href: "/hurricane-tips/" },
    { name: "Contractor Checklist", href: "/contractor-checklist/" },
    { name: "Careers", href: "/careers/" },
    { name: "Contact", href: "/contact/" },
    { name: "Door Quiz", href: "/quiz/door/" },
    { name: "Service Quiz", href: "/quiz/service/" },
    { name: "Get a Free Estimate", href: "/get-estimate/" },
  ],
  brands: [
    { name: "All Brands", href: "/brands/" },
    { name: "PGT Windows & Doors", href: "/brands/pgt/" },
    { name: "CGI Windows & Doors", href: "/brands/cgi/" },
    { name: "ES Windows", href: "/brands/es-windows/" },
    { name: "Custom Window Systems", href: "/brands/custom-window-systems/" },
  ],
  areas: [
    { name: "Miami", href: "/areas/miami/" },
    { name: "Miami Beach", href: "/areas/miami-beach/" },
    { name: "Coral Gables", href: "/areas/coral-gables/" },
    { name: "Hialeah", href: "/areas/hialeah/" },
    { name: "Doral", href: "/areas/doral/" },
    { name: "Aventura", href: "/areas/aventura/" },
    { name: "Homestead", href: "/areas/homestead/" },
    { name: "Key Biscayne", href: "/areas/key-biscayne/" },
    { name: "Pinecrest", href: "/areas/pinecrest/" },
    { name: "Miami Gardens", href: "/areas/miami-gardens/" },
    { name: "Fort Lauderdale", href: "/areas/fort-lauderdale/" },
    { name: "Hollywood", href: "/areas/hollywood/" },
    { name: "Pembroke Pines", href: "/areas/pembroke-pines/" },
    { name: "Miramar", href: "/areas/miramar/" },
    { name: "Coral Springs", href: "/areas/coral-springs/" },
    { name: "Plantation", href: "/areas/plantation/" },
    { name: "Weston", href: "/areas/weston/" },
    { name: "Davie", href: "/areas/davie/" },
    { name: "Pompano Beach", href: "/areas/pompano-beach/" },
    { name: "North Lauderdale", href: "/areas/north-lauderdale/" },
    { name: "Sunrise", href: "/areas/sunrise/" },
    { name: "Parkland", href: "/areas/parkland/" },
    { name: "West Palm Beach", href: "/areas/west-palm-beach/" },
    { name: "Boca Raton", href: "/areas/boca-raton/" },
    { name: "Delray Beach", href: "/areas/delray-beach/" },
    { name: "Boynton Beach", href: "/areas/boynton-beach/" },
    { name: "Jupiter", href: "/areas/jupiter/" },
    { name: "Palm Beach Gardens", href: "/areas/palm-beach-gardens/" },
    { name: "Wellington", href: "/areas/wellington/" },
    { name: "Lake Worth Beach", href: "/areas/lake-worth-beach/" },
    { name: "Royal Palm Beach", href: "/areas/royal-palm-beach/" },
    { name: "Greenacres", href: "/areas/greenacres/" },
    { name: "Juno Beach", href: "/areas/juno-beach/" },
    { name: "Tequesta", href: "/areas/tequesta/" },
    { name: "View All Cities →", href: "/areas/" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-[#E1D8C9] bg-[#F6EFE4] text-[#10242E]">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-3">
              <Image
                src="/images/logo.webp"
                alt="Florida Impact Windows & Doors"
                width={64}
                height={64}
                className="h-16 w-16 object-contain"
                loading="lazy"
              />
              <div>
                <span className="whitespace-nowrap font-display text-lg font-semibold text-[#07384D]">Florida Impact</span>
                <span className="block whitespace-nowrap text-[9px] uppercase tracking-[0.15em] text-[#4D616B]">Windows &amp; Doors</span>
              </div>
            </Link>
            <p className="mb-2 text-sm leading-relaxed text-[#4D616B]">
              Premium Impact Windows &amp; Doors At Affordable Prices. We connect you with a licensed contractor.
            </p>
            <p className="mb-2 text-sm text-[#10242E]">
              3001 N 29th Ave Suite C, Hollywood, FL 33020
            </p>
            <p className="mb-4 text-sm">
              <a href="tel:+17546004876" className="font-semibold text-[#07384D] hover:text-[#A9553A]">
                (754) 600-4876
              </a>
            </p>
            <p className="mb-4 text-sm text-[#4D616B]">
              Miami-Dade · Broward · Palm Beach
            </p>
            <div className="mb-6">
              <a
                href={GOOGLE_MAPS_LISTING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-col gap-1 hover:opacity-90"
              >
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-4 w-4 text-[#A9553A]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>
                <span className="whitespace-nowrap text-sm text-[#4D616B] hover:text-[#A9553A]">5.0 on Google</span>
              </a>
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-[#4D616B] hover:text-[#A9553A]"
              >
                Leave a Google review
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#07384D]">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-[#4D616B] hover:text-[#A9553A]">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#07384D]">Window Types</h3>
            <ul className="space-y-2">
              {footerLinks.windowTypes.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-[#4D616B] hover:text-[#A9553A]">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#07384D]">Door Types</h3>
            <ul className="space-y-2">
              {footerLinks.doorTypes.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-[#4D616B] hover:text-[#A9553A]">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#07384D]">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-[#4D616B] hover:text-[#A9553A]">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#07384D]">Service Areas</h3>
            <ul className="space-y-2">
              {footerLinks.areas.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-[#4D616B] hover:text-[#A9553A]">{link.name}</Link>
                </li>
              ))}
            </ul>
            <h3 className="mb-4 mt-8 text-sm font-bold uppercase tracking-wider text-[#07384D]">Brands</h3>
            <ul className="space-y-2">
              {footerLinks.brands.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="whitespace-nowrap text-sm text-[#4D616B] hover:text-[#A9553A]">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E1D8C9]">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <ReferralNotice tone="light" />
        </div>
      </div>

      <div className="border-t border-[#E1D8C9]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row">
          <div className="flex flex-wrap items-center gap-4 text-sm text-[#4D616B]">
            <span>&copy; {new Date().getFullYear()} Florida Impact Windows &amp; Doors. All rights reserved.</span>
            <Link href="/privacy-policy/" className="hover:text-[#A9553A]">Privacy Policy</Link>
            <Link href="/terms-of-service/" className="hover:text-[#A9553A]">Terms of Service</Link>
          </div>
          <div className="text-sm text-[#4D616B]">
            Licensed &amp; insured contractors
          </div>
        </div>
      </div>
    </footer>
  );
}
