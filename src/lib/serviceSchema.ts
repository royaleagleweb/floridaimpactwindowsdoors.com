import { ORGANIZATION_ID } from "@/lib/gbp";

export function servicePageJsonLd({
  name,
  description,
  url,
  serviceType,
}: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    url,
    serviceType,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: [
      {
        "@type": "County",
        name: "Miami-Dade County",
        containedIn: { "@type": "State", name: "Florida" },
      },
      {
        "@type": "County",
        name: "Broward County",
        containedIn: { "@type": "State", name: "Florida" },
      },
      {
        "@type": "County",
        name: "Palm Beach County",
        containedIn: { "@type": "State", name: "Florida" },
      },
    ],
  };
}
