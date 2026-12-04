import { CONTACT, OPENING_HOURS_SPEC, SCHOOL, getSiteUrl } from "./constants";

/** Schema.org data built only from verified business details. */
export function buildStructuredData() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": ["Preschool", "ChildCare"],
    "@id": `${url}/#school`,
    name: SCHOOL.name,
    alternateName: [SCHOOL.alternateName, SCHOOL.shortName],
    description: SCHOOL.description,
    slogan: SCHOOL.tagline,
    url,
    image: `${url}/opengraph-image`,
    telephone: CONTACT.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.address.street,
      addressLocality: CONTACT.address.locality,
      addressRegion: CONTACT.address.region,
      postalCode: CONTACT.address.postalCode,
      addressCountry: CONTACT.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CONTACT.geo.lat,
      longitude: CONTACT.geo.lng,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${CONTACT.geo.lat}%2C${CONTACT.geo.lng}`,
    openingHoursSpecification: OPENING_HOURS_SPEC.map((s) => ({
      "@type": "OpeningHoursSpecification",
      ...s,
    })),
    areaServed: ["Dwarka Mor", "Sewak Park", "Dwarka", "New Delhi"],
  };
}
