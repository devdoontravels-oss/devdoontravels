import { createFileRoute } from "@tanstack/react-router";

import destKedarnath from "@/assets/dest-kedarnath.webp";
import destNainital from "@/assets/dest-nainital.webp";
import destAuli from "@/assets/dest-auli.webp";
import destCorbett from "@/assets/dest-corbett.webp";
import destBadrinath from "@/assets/dest-badrinath.webp";
import destValleyFlowers from "@/assets/dest-valley-flowers.webp";
import destHaridwar from "@/assets/dest-haridwar.webp";
import destMussoorie from "@/assets/dest-mussoorie.webp";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      {
        title:
          "Uttarakhand Tour Packages | Char Dham, Auli & Kedarnath Tours",
      },
      {
        name: "description",
        content:
          "Book Uttarakhand tour packages including Char Dham Yatra, Kedarnath, Auli, Mussoorie, Nainital, Corbett Safari, and Valley of Flowers with Dev Doon Travels.",
      },
      {
        name: "keywords",
        content:
          "Uttarakhand tour packages, Char Dham Yatra, Kedarnath package, Auli skiing tour, Mussoorie trip, Nainital tour, Corbett safari, Valley of Flowers trek, Dev Doon Travels",
      },
      {
        name: "author",
        content: "Dev Doon Travels",
      },
      {
        property: "og:title",
        content:
          "Uttarakhand Tour Packages | Dev Doon Travels",
      },
      {
        property: "og:description",
        content:
          "Explore handpicked Uttarakhand tour packages with verified drivers, spiritual journeys, adventure experiences, and customizable itineraries.",
      },
      {
        property: "og:url",
        content: "https://devdoontravels.com/booking",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:image",
        content: "https://devdoontravels.com/og-image.jpg",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content:
          "Uttarakhand Tour Packages | Dev Doon Travels",
      },
      {
        name: "twitter:description",
        content:
          "Discover Char Dham, Kedarnath, Auli, Mussoorie, and Uttarakhand travel experiences with Dev Doon Travels.",
      },
      {
        name: "twitter:image",
        content: "https://devdoontravels.com/og-image.jpg",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://devdoontravels.com/booking",
      },
    ],
  }),
  component: PackagesPage,
});

const uttarakhandPackages = [
  {
    img: destKedarnath,
    place: "Kedarnath Yatra",
    badge: "Most Booked",
    rating: "4.9",
    desc: "Complete pilgrimage with trek, stay & darshan",
  },
  {
    img: destBadrinath,
    place: "Char Dham Complete",
    badge: "Top Rated",
    rating: "4.9",
    desc: "Visit Yamunotri, Gangotri, Kedarnath & Badrinath",
  },
  {
    img: destNainital,
    place: "Kumaon Lake Tour",
    badge: "Trending",
    rating: "4.7",
    desc: "Explore Nainital, Bhimtal & Sattal lakes",
  },
  {
    img: destAuli,
    place: "Auli Ski Adventure",
    rating: "4.8",
    desc: "Ski in India’s top winter destination",
  },
  {
    img: destCorbett,
    place: "Corbett Wildlife Safari",
    rating: "4.6",
    desc: "Jeep safari in Jim Corbett National Park",
  },
  {
    img: destValleyFlowers,
    place: "Valley of Flowers Trek",
    rating: "4.8",
    desc: "UNESCO alpine flower valley trek",
  },
  {
    img: destHaridwar,
    place: "Haridwar Retreat",
    rating: "4.5",
    desc: "Ganga Aarti & temple experience",
  },
  {
    img: destMussoorie,
    place: "Mussoorie Getaway",
    rating: "4.7",
    desc: "Luxury hill station escape",
  },
];

function PackagesPage() {
  return (
    <>
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Uttarakhand Tour Packages",
            url: "https://devdoontravels.com/booking",
            itemListElement: uttarakhandPackages.map((p, index) => ({
              "@type": "TouristTrip",
              position: index + 1,
              name: p.place,
              description: p.desc,
              touristType: "Travelers",
              provider: {
                "@type": "TravelAgency",
                name: "Dev Doon Travels",
                url: "https://devdoontravels.com",
              },
            })),
          }),
        }}
      />

      <main
        className="relative"
        role="main"
        aria-label="Uttarakhand Tour Packages"
      >
        {/* SEO Accessibility Context */}
        <div className="sr-only">
          Explore Uttarakhand tour packages including Kedarnath Yatra,
          Char Dham pilgrimage, Auli skiing tours, Mussoorie trips,
          Corbett safari adventures, Haridwar retreats, and Valley of
          Flowers trekking experiences with Dev Doon Travels.
        </div>

        {/* Background Glow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-white to-white" />

        <div className="mx-auto max-w-7xl px-6 py-16">
          {/* Hero Header */}
          <header className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold md:text-5xl leading-tight bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              Explore Uttarakhand’s Most Loved Tours
            </h1>

            <p className="mt-4 text-muted-foreground text-sm md:text-base">
              Handpicked packages designed for spiritual journeys, scenic
              escapes, and adventure experiences.
            </p>

            {/* Trust Bar */}
            <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs">
              <span className="bg-white shadow px-3 py-1 rounded-full">
                500+ Trips
              </span>

              <span className="bg-white shadow px-3 py-1 rounded-full">
                Verified Drivers
              </span>

              <span className="bg-white shadow px-3 py-1 rounded-full">
                Custom Plans
              </span>

              <span className="bg-white shadow px-3 py-1 rounded-full">
                24/7 Support
              </span>
            </div>
          </header>

          {/* Cards */}
          <section
            className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
            aria-label="Popular Uttarakhand Packages"
          >
            {uttarakhandPackages.map((p) => {
              return (
                <article
                  key={p.place}
                  itemScope
                  itemType="https://schema.org/TouristTrip"
                  className="group relative overflow-hidden rounded-2xl bg-white/70 backdrop-blur-md border border-gray-100 shadow-sm hover:shadow-2xl transition duration-300"
                >
                  {/* Image */}
                  <div className="relative">
                    <img
                      src={p.img}
                      alt={p.place}
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="600"
                      itemProp="image"
                      className="h-52 w-full object-cover group-hover:scale-110 transition duration-500"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                    {/* Badge */}
                    {p.badge && (
                      <span className="absolute top-3 left-3 bg-primary text-white text-[10px] px-2 py-1 rounded-full shadow">
                        {p.badge}
                      </span>
                    )}

                    {/* Rating */}
                    <span className="absolute top-3 right-3 bg-white/90 text-xs px-2 py-1 rounded shadow">
                      ⭐ {p.rating}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col gap-3">
                    <h2
                      className="font-semibold text-lg"
                      itemProp="name"
                    >
                      {p.place}
                    </h2>

                    <p
                      className="text-xs text-muted-foreground"
                      itemProp="description"
                    >
                      {p.desc}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        🌿 Nature
                      </span>

                      <span className="flex items-center gap-1">
                        📍 Uttarakhand
                      </span>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <a
                        href={`https://wa.me/918171339466?text=${encodeURIComponent(
                          `Hi, I'm interested in the ${p.place} package. Please share details and pricing.`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Book ${p.place} package on WhatsApp`}
                        title={`Book ${p.place} package`}
                        itemProp="url"
                        className="w-full rounded-lg bg-primary px-6 py-3 text-center text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] hover:bg-navy-light"
                      >
                        Book Now
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      </main>
    </>
  );
}