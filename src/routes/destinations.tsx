import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";

// ================== IMAGES ==================

// Existing
import destKedarnath from "@/assets/dest-kedarnath.webp";
import destBadrinath from "@/assets/dest-badrinath.webp";
import destHaridwar from "@/assets/dest-haridwar.webp";
import destNainital from "@/assets/dest-nainital.webp";
import destMussoorie from "@/assets/dest-mussoorie.webp";
import destValleyFlowers from "@/assets/dest-valley-flowers.webp";
import destAuli from "@/assets/dest-auli.webp";
import destCorbett from "@/assets/dest-corbett.webp";
import featuredRishikesh from "@/assets/featured-rishikesh.webp";

// New
import destGangotri from "@/assets/dest-gangotri.webp";
import destYamunotri from "@/assets/dest-yamunotri.webp";
import destRajaji from "@/assets/dest-rajaji.webp";
import destAsan from "@/assets/dest-assan.webp";
import destRishikesh from "@/assets/dest-rishikesh-rafting.webp";
import destChopta from "@/assets/dest-chopta.webp";
import destTehri from "@/assets/dest-tehrilake.webp";
import destBinsar from "@/assets/dest-binsar.webp";
import destAlmora from "@/assets/dest-almora.webp";
import destLansdowne from "@/assets/dest-lansdowne.webp";

// Trek images
import destKedarkantha from "@/assets/dest-kedarkantha.webp";
import destHarKiDun from "@/assets/dest-harkidun.webp";
import destRoopkund from "@/assets/dest-roopkund.webp";

// ================== ROUTE ==================

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      {
        title:
          "Best Uttarakhand Destinations | Kedarnath, Auli, Nainital & More",
      },
      {
        name: "description",
        content:
          "Explore top Uttarakhand destinations including Kedarnath, Badrinath, Auli, Mussoorie, Nainital, Valley of Flowers, Jim Corbett, and adventure treks with Dev Doon Travels.",
      },
      {
        name: "keywords",
        content:
          "Uttarakhand destinations, Kedarnath Yatra, Char Dham Yatra, Auli skiing, Mussoorie trip, Nainital tour, Valley of Flowers trek, Jim Corbett safari, Uttarakhand tourism",
      },
      {
        name: "author",
        content: "Dev Doon Travels",
      },
      {
        property: "og:title",
        content:
          "Best Uttarakhand Destinations | Dev Doon Travels",
      },
      {
        property: "og:description",
        content:
          "Discover sacred temples, hill stations, trekking adventures, wildlife safaris, and scenic destinations across Uttarakhand.",
      },
      {
        property: "og:url",
        content: "https://devdoontravels.com/destinations",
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
          "Best Uttarakhand Destinations | Dev Doon Travels",
      },
      {
        name: "twitter:description",
        content:
          "Explore Uttarakhand temples, hill stations, wildlife tours, trekking routes, and adventure destinations.",
      },
      {
        name: "twitter:image",
        content: "https://devdoontravels.com/og-image.jpg",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://devdoontravels.com/destinations",
      },
    ],
  }),
  component: DestinationsPage,
});

// ================== DATA ==================

const destinations = [
  {
    img: destKedarnath,
    name: "Kedarnath",
    desc: "One of the 12 Jyotirlingas, dedicated to Lord Shiva",
    price: "₹12,500",
    categories: ["Char Dham Yatra", "Pilgrimage"],
    featured: true,
  },
  {
    img: destBadrinath,
    name: "Badrinath",
    desc: "Sacred temple of Lord Vishnu in Char Dham circuit",
    price: "₹11,000",
    categories: ["Char Dham Yatra", "Pilgrimage"],
    featured: true,
  },
  {
    img: destGangotri,
    name: "Gangotri",
    desc: "Origin of the holy river Ganga",
    price: "₹10,500",
    categories: ["Char Dham Yatra"],
  },
  {
    img: destYamunotri,
    name: "Yamunotri",
    desc: "Source of river Yamuna",
    price: "₹10,000",
    categories: ["Char Dham Yatra"],
  },
  {
    img: destHaridwar,
    name: "Haridwar",
    desc: "Ganga Aarti at Har Ki Pauri",
    price: "₹5,500",
    categories: ["Pilgrimage"],
  },
  {
    img: featuredRishikesh,
    name: "Rishikesh",
    desc: "Yoga capital and spiritual hub",
    price: "₹6,500",
    categories: ["Pilgrimage"],
  },
  {
    img: destNainital,
    name: "Nainital",
    desc: "Scenic lake town",
    price: "₹8,200",
    categories: ["Hill Station"],
    featured: true,
  },
  {
    img: destMussoorie,
    name: "Mussoorie",
    desc: "Queen of the Hills",
    price: "₹7,500",
    categories: ["Hill Station"],
    featured: true,
  },
  {
    img: destLansdowne,
    name: "Lansdowne",
    desc: "Peaceful hill retreat",
    price: "₹6,800",
    categories: ["Hill Station"],
  },
  {
    img: destAlmora,
    name: "Almora",
    desc: "Cultural hill town",
    price: "₹7,200",
    categories: ["Hill Station"],
  },
  {
    img: destValleyFlowers,
    name: "Valley of Flowers",
    desc: "UNESCO trekking site",
    price: "₹14,000",
    categories: ["Trek"],
    featured: true,
  },
  {
    img: destKedarkantha,
    name: "Kedarkantha",
    desc: "Popular winter trek with snow trails",
    price: "₹9,500",
    categories: ["Trek"],
  },
  {
    img: destHarKiDun,
    name: "Har Ki Dun",
    desc: "Scenic valley trek",
    price: "₹11,500",
    categories: ["Trek"],
  },
  {
    img: destRoopkund,
    name: "Roopkund",
    desc: "High altitude mystery lake trek",
    price: "₹13,500",
    categories: ["Trek"],
  },
  {
    img: destAuli,
    name: "Auli",
    desc: "Ski destination",
    price: "₹15,000",
    categories: ["Adventure"],
    featured: true,
  },
  {
    img: destRishikesh,
    name: "Rishikesh Rafting",
    desc: "White water rafting",
    price: "₹4,500",
    categories: ["Adventure"],
    featured: true,
  },
  {
    img: destChopta,
    name: "Chopta",
    desc: "Mini Switzerland",
    price: "₹8,500",
    categories: ["Adventure"],
  },
  {
    img: destTehri,
    name: "Tehri Lake",
    desc: "Water sports",
    price: "₹6,500",
    categories: ["Adventure"],
  },
  {
    img: destCorbett,
    name: "Jim Corbett",
    desc: "Tiger reserve",
    price: "₹9,500",
    categories: ["Wildlife"],
    featured: true,
  },
  {
    img: destRajaji,
    name: "Rajaji National Park",
    desc: "Wildlife sanctuary",
    price: "₹7,500",
    categories: ["Wildlife"],
  },
  {
    img: destBinsar,
    name: "Binsar Sanctuary",
    desc: "Forest reserve",
    price: "₹6,800",
    categories: ["Wildlife"],
  },
  {
    img: destAsan,
    name: "Asan Barrage",
    desc: "Bird watching",
    price: "₹5,500",
    categories: ["Wildlife"],
  },
];

const categories = [
  "Featured",
  "Char Dham Yatra",
  "Pilgrimage",
  "Hill Station",
  "Trek",
  "Adventure",
  "Wildlife",
];

function DestinationsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Featured");

  const handleBooking = (name: string, price: string) => {
    const message = `Hello, I am interested in the ${name} package. Could you please share more details?`;

    const url = `https://wa.me/918171339466?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return destinations.filter((d) => {
      const matchesSearch =
        query === "" ||
        d.name.toLowerCase().includes(query) ||
        d.desc.toLowerCase().includes(query);

      const matchesCat =
        query !== ""
          ? true
          : activeCategory === "Featured"
            ? d.featured
            : d.categories.includes(activeCategory);

      return matchesSearch && matchesCat;
    });
  }, [search, activeCategory]);

  return (
    <>
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Uttarakhand Destinations",
            url: "https://devdoontravels.com/destinations",
            itemListElement: destinations.map((d, index) => ({
              "@type": "TouristDestination",
              position: index + 1,
              name: d.name,
              description: d.desc,
              touristType: d.categories,
            })),
          }),
        }}
      />

      <main
        className="mx-auto max-w-7xl px-6 py-16 relative"
        role="main"
        aria-label="Explore Uttarakhand Destinations"
      >
        {/* SEO Accessibility Context */}
        <div className="sr-only">
          Explore Uttarakhand destinations including Kedarnath,
          Badrinath, Gangotri, Yamunotri, Auli, Mussoorie,
          Nainital, Valley of Flowers, wildlife safaris,
          trekking routes, hill stations, and spiritual tours.
        </div>

        {/* Background Glow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-purple-500/10 blur-3xl" />

        {/* Header */}
        <header className="text-center">
          <h1 className="text-4xl font-bold md:text-5xl bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            Explore Uttarakhand
          </h1>

          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Sacred temples, calm lakes, and scenic treks.
          </p>

          {/* 🔥 CLEAN TRUST SECTION */}
          <div className="mt-10 flex flex-col items-center text-center gap-6">
            {/* Soft badges row */}
            <div className="flex flex-wrap justify-center gap-4 max-w-3xl">
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/70 backdrop-blur-md border shadow-sm hover:shadow-md transition">
                <span className="text-green-500 text-base">✔</span>

                <span className="text-sm text-foreground font-medium">
                  Government Registered
                </span>
              </div>

              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/70 backdrop-blur-md border shadow-sm hover:shadow-md transition">
                <span className="text-blue-500 text-base">🛡️</span>

                <span className="text-sm text-foreground font-medium">
                  Safe & Secure Booking
                </span>
              </div>

              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/70 backdrop-blur-md border shadow-sm hover:shadow-md transition">
                <span className="text-purple-500 text-base">📍</span>

                <span className="text-sm text-foreground font-medium">
                  Verified Local Operators
                </span>
              </div>
            </div>

            {/* Supporting line */}
            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
              Reliable travel experiences designed with local expertise,
              ensuring smooth planning, transparent pricing, and a
              comfortable journey throughout Uttarakhand.
            </p>
          </div>
        </header>

        {/* Search */}
        <div className="mx-auto mt-8 flex max-w-lg items-center rounded-full border bg-white/70 backdrop-blur px-4 py-2 shadow-sm">
          <input
            type="text"
            value={search}
            aria-label="Search Uttarakhand Destinations"
            title="Search Uttarakhand Destinations"
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search destinations..."
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
        </div>

        {/* Categories */}
        <nav
          className="mx-auto mt-5 flex flex-wrap justify-center gap-2"
          aria-label="Destination Categories"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-label={`Filter ${cat} destinations`}
              title={`Filter ${cat} destinations`}
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-md scale-105"
                  : "border bg-white/60 backdrop-blur hover:bg-primary/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </nav>

        {/* Grid */}
        <section
          className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          aria-label="Popular Uttarakhand Destinations"
        >
          {filtered.map((d) => (
            <article
              key={d.name}
              itemScope
              itemType="https://schema.org/TouristDestination"
              className="group rounded-2xl overflow-hidden bg-white/70 backdrop-blur shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="600"
                  itemProp="image"
                  className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-70" />

                {d.featured && (
                  <span className="absolute top-3 left-3 text-[10px] px-2 py-1 rounded-full bg-primary text-white">
                    Featured
                  </span>
                )}
              </div>

              <div className="p-4">
                <h2
                  className="font-semibold text-lg"
                  itemProp="name"
                >
                  {d.name}
                </h2>

                <p
                  className="text-xs text-muted-foreground mt-1"
                  itemProp="description"
                >
                  {d.desc}
                </p>

                <div className="mt-4 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-primary text-lg">
                    <span>🌿</span>
                    <span>🏔️</span>
                    <span>🌲</span>
                  </div>

                  <button
                    type="button"
                    aria-label={`Book ${d.name} package`}
                    title={`Book ${d.name} package`}
                    onClick={() =>
                      handleBooking(d.name, d.price)
                    }
                    className="cursor-pointer rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] hover:bg-navy-light"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}