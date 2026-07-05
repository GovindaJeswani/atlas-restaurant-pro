import { restaurantInfo } from "@/data/restaurant";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurantInfo.name,
    description: restaurantInfo.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "42 Rue de la Paix",
      addressLocality: "New York",
      addressRegion: "NY",
      postalCode: "10001",
      addressCountry: "US",
    },
    telephone: restaurantInfo.phone,
    email: restaurantInfo.email,
    url: "https://lamaison.com",
    servesCuisine: ["French", "Mediterranean"],
    priceRange: "$$$",
    openingHoursSpecification: restaurantInfo.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: h.open,
      closes: h.close,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "342",
      bestRating: "5",
    },
    image: "https://lamaison.com/images/hero.jpg",
    acceptsReservations: "True",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
