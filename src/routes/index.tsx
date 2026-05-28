import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import featuredImg from "@/assets/featured-rishikesh.webp";
import destKedarnath from "@/assets/dest-kedarnath.webp";
import destNainital from "@/assets/dest-nainital.webp";
import destMussoorie from "@/assets/dest-mussoorie.webp";
import destRishikeshRafting from "@/assets/dest-rishikesh-rafting.webp";
import destAuli from "@/assets/dest-auli.webp";
import destHaridwar from "@/assets/dest-haridwar.webp";
import destCorbett from "@/assets/dest-corbett.webp";
import destBadrinath from "@/assets/dest-badrinath.webp";
import blogChopta from "@/assets/blog-chopta.jpg";
import phoneMockup from "@/assets/phone-uttarakhand.png";
import bgUttarakhand from "@/assets/bg-uttarakhand.webp";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      {
        title:
          "Dev Doon Travels – Uttarakhand Sacred Temples, Himalayan Treks & Adventure Tours",
      },
      {
        name: "description",
        content:
          "Discover the best of Uttarakhand – Kedarnath, Rishikesh, Nainital, Auli, Jim Corbett and more. Book pilgrimage tours, adventure trips, and scenic getaways in Devbhoomi, Land of the Gods.",
      },
      {
        name: "keywords",
        content:
          "Uttarakhand travel, Kedarnath yatra, Rishikesh rafting, Nainital tour, Char Dham, Auli skiing, Jim Corbett safari, Haridwar, Badrinath, Mussoorie hill station, Himalayan trek, Uttarakhand tourism",
      },
      { name: "robots", content: "index, follow" },
      { name: "author", content: "Dev Doon Travels" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Dev Doon Travels" },
      {
        property: "og:title",
        content:
          "Dev Doon Travels – Sacred Temples, Himalayan Treks & Adventure Tours",
      },
      {
        property: "og:description",
        content:
          "Discover sacred temples, serene lakes, and majestic Himalayan peaks. Plan your perfect Uttarakhand journey with curated tours and travel guides.",
      },
      { property: "og:url", content: "https://devdoontravels.com/" },
      {
        property: "og:image",
        content: "https://devdoontravels.com/og-image.jpg",
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Majestic Himalayan peaks of Uttarakhand",
      },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Dev Doon Travels – Himalayan Tours & Pilgrimage",
      },
      {
        name: "twitter:description",
        content:
          "From the Char Dham Yatra to white-water rafting in Rishikesh – discover the best of Devbhoomi.",
      },
      {
        name: "twitter:image",
        content: "https://devdoontravels.com/og-image.jpg",
      },
      { name: "twitter:image:alt", content: "Himalayan peaks of Uttarakhand" },
      { name: "geo.region", content: "IN-UT" },
      { name: "geo.placename", content: "Uttarakhand, India" },
    ],
    links: [{ rel: "canonical", href: "https://devdoontravels.com/" }],
  }),
});

// ─── JSON-LD Structured Data ────────────────────────────────────────────────

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Dev Doon Travels",
  url: "https://devdoontravels.com/",
  logo: "https://devdoontravels.com/logo.png",
  description:
    "Curated travel packages and guides for Uttarakhand – pilgrimage, adventure, wildlife and hill stations.",
  areaServed: {
    "@type": "State",
    name: "Uttarakhand",
    containedInPlace: { "@type": "Country", name: "India" },
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-8171339466",
    contactType: "customer service",
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: [
    "https://www.instagram.com/devdoontravels",
    "https://www.facebook.com/devdoontravels",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Dev Doon Travels",
  url: "https://devdoontravels.com/",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://devdoontravels.com/destinations?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://devdoontravels.com/",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best time to visit Uttarakhand?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The best time to visit Uttarakhand is from February to May and September to November. Summers are ideal for trekking and pilgrimage, while winters are perfect for Auli skiing.",
      },
    },
    {
      "@type": "Question",
      name: "How to reach Rishikesh?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Rishikesh is well connected by road and rail. The nearest airport is Jolly Grant Airport, Dehradun (18 km). Regular trains run from Delhi to Haridwar (25 km from Rishikesh).",
      },
    },
    {
      "@type": "Question",
      name: "What is the Char Dham Yatra?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Char Dham Yatra is a sacred Hindu pilgrimage covering four shrines – Yamunotri, Gangotri, Kedarnath, and Badrinath – situated in the Garhwal Himalayas of Uttarakhand.",
      },
    },
  ],
};

const tourPackagesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Popular Uttarakhand Travel Packages",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "TouristTrip",
        name: "Kedarnath Yatra",
        description:
          "Spiritual Himalayan Journey to the sacred Kedarnath temple",
        touristType: "Religious",
        itinerary: { "@type": "ItemList", name: "Kedarnath Yatra Itinerary" },
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "TouristTrip",
        name: "Nainital Getaway",
        description: "Lakes, hills, and peaceful views in the Kumaon region",
        touristType: "Leisure",
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "TouristTrip",
        name: "Auli Adventure",
        description: "Snow peaks, skiing, and cable car views in Garhwal",
        touristType: "Adventure",
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "TouristTrip",
        name: "Jim Corbett Safari",
        description:
          "Wildlife and jungle experience at Jim Corbett National Park",
        touristType: "Ecotourism",
      },
    },
  ],
};

// ─── Destinations Data ───────────────────────────────────────────────────────

const allDestinations = [
  {
    img: destKedarnath,
    name: "Kedarnath",
    region: "Garhwal",
    tags: ["temple", "pilgrimage", "trek", "snow"],
    alt: "Kedarnath temple in the snow-covered Himalayas",
  },
  {
    img: destNainital,
    name: "Nainital",
    region: "Kumaon",
    tags: ["lake", "hill station", "boating", "nature"],
    alt: "Naini Lake surrounded by hills in Nainital",
  },
  {
    img: destMussoorie,
    name: "Mussoorie",
    region: "Garhwal",
    tags: ["hill station", "colonial", "waterfall", "nature"],
    alt: "Scenic view of Mussoorie hill station in Uttarakhand",
  },
  {
    img: destRishikeshRafting,
    name: "Rishikesh Rafting",
    region: "Garhwal",
    tags: ["rafting", "adventure", "river", "nature"],
    alt: "White water rafting on the Ganges at Rishikesh",
  },
  {
    img: destAuli,
    name: "Auli",
    region: "Garhwal",
    tags: ["skiing", "snow", "adventure", "winter"],
    alt: "Snow-covered ski slopes at Auli with Himalayan backdrop",
  },
  {
    img: destHaridwar,
    name: "Haridwar",
    region: "Garhwal",
    tags: ["pilgrimage", "spiritual", "ganga", "aarti"],
    alt: "Ganga Aarti ceremony at Haridwar ghats",
  },
  {
    img: destCorbett,
    name: "Jim Corbett",
    region: "Kumaon",
    tags: ["wildlife", "safari", "tiger", "nature"],
    alt: "Tiger in the forests of Jim Corbett National Park",
  },
  {
    img: destBadrinath,
    name: "Badrinath",
    region: "Garhwal",
    tags: ["temple", "pilgrimage", "char dham", "snow"],
    alt: "Badrinath temple in the Char Dham circuit, Uttarakhand",
  },
];

const regions = ["All", "Garhwal", "Kumaon"];

// ─── Component ───────────────────────────────────────────────────────────────

function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeRegion, setActiveRegion] = useState("All");

  const filteredDestinations = useMemo(() => {
    return allDestinations.filter((dest) => {
      const matchesSearch =
        searchQuery === "" ||
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.tags.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase()),
        );
      const matchesRegion =
        activeRegion === "All" || dest.region === activeRegion;
      return matchesSearch && matchesRegion;
    });
  }, [searchQuery, activeRegion]);

  return (
    <main>
      {/* ── JSON-LD Structured Data ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(tourPackagesSchema),
        }}
      />

      <div className="overflow-hidden">
        {/* ── Hero Section ── */}
        <section
          aria-label="Dev Doon Travels – Uttarakhand Himalayan travel and pilgrimage"
          className="relative w-full min-h-screen overflow-hidden"
          onMouseMove={(e) => {
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            e.currentTarget.style.setProperty("--x", `${x}%`);
            e.currentTarget.style.setProperty("--y", `${y}%`);
          }}
        >
          {/* Background */}
          <div className="absolute inset-0 z-0" aria-hidden="true">
            <img
              src={bgUttarakhand}
              alt="Majestic Himalayan landscape of Uttarakhand"
              className="h-full w-full object-cover scale-105 contrast-110 saturate-110"
              fetchpriority="high"
              decoding="async"
              width={1920}
              height={1080}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-white/20 to-transparent" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at var(--x,50%) var(--y,50%), rgba(255,255,255,0.25), transparent 40%)",
              }}
            />
          </div>

          {/* Content */}
          <div className="relative z-20 mx-auto max-w-7xl px-5 h-full flex items-start pt-24 md:items-center md:pt-0 md:px-6">
            <div className="grid gap-12 md:grid-cols-2 items-center w-full">
              {/* Text */}
              <div className="text-center md:text-left">
                <div className="relative inline-block rounded-3xl bg-white/25 backdrop-blur-2xl px-8 py-8 shadow-[0_25px_100px_rgba(0,0,0,0.3)] overflow-hidden">
                  <div
                    className="absolute -top-16 -left-16 w-52 h-52 bg-primary/40 blur-3xl opacity-50 animate-pulse"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute -bottom-16 -right-16 w-52 h-52 bg-purple-500/40 blur-3xl opacity-50 animate-pulse"
                    aria-hidden="true"
                  />
                  <div className="relative z-10">
                    <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.5em] text-primary">
                      Devbhoomi — Land of the Gods
                    </p>
                    <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl text-gray-900">
                      Explore the Soul of <br />
                      <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-[length:200%_auto] bg-clip-text text-transparent animate-[shine_6s_linear_infinite]">
                        Uttarakhand
                      </span>
                    </h1>
                    <p className="mt-5 max-w-lg text-base md:text-lg leading-relaxed text-gray-700">
                      Discover sacred temples, serene lakes, and majestic
                      Himalayan peaks — a journey where spirituality meets
                      adventure and nature comes alive.
                    </p>
                    <div className="mt-7 flex justify-center md:justify-start gap-4">
                      <Link
                        to="/destinations"
                        className="rounded-xl bg-primary px-8 py-3 text-base font-semibold text-primary-foreground shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_40px_rgba(0,0,0,0.35)]"
                        aria-label="Explore all Uttarakhand destinations"
                        title="Explore Uttarakhand Destinations – Dev Doon Travels"
                      >
                        Explore
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Images */}
              <div
                className="relative"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = (e.clientX - rect.left - rect.width / 2) / 25;
                  const y = (e.clientY - rect.top - rect.height / 2) / 25;
                  e.currentTarget.style.setProperty("--mx", `${x}px`);
                  e.currentTarget.style.setProperty("--my", `${y}px`);
                }}
                aria-hidden="true"
              >
                {/* Mobile */}
                <div
                  className="md:hidden flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory"
                  role="list"
                  aria-label="Uttarakhand destination highlights"
                >
                  {[
                    {
                      src: destRishikeshRafting,
                      alt: "White water rafting in Rishikesh",
                    },
                    { src: destNainital, alt: "Naini Lake in Nainital" },
                    { src: destMussoorie, alt: "Mussoorie hill station view" },
                    {
                      src: destCorbett,
                      alt: "Jim Corbett National Park jungle",
                    },
                    { src: destAuli, alt: "Snow slopes at Auli ski resort" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      role="listitem"
                      className="snap-center min-w-[75%] rounded-2xl overflow-hidden shadow-lg flex-shrink-0"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="h-[240px] w-full object-cover"
                        loading="lazy"
                        decoding="async"
                        width={400}
                        height={240}
                      />
                    </div>
                  ))}
                </div>

                {/* Desktop */}
                <div className="hidden md:flex relative items-center justify-center h-[620px] w-full">
                  <div
                    className="absolute z-30 w-64 rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.25)] animate-float-main scale-[1.08]"
                    style={{
                      transform: "translate(var(--mx,0px), var(--my,0px))",
                    }}
                  >
                    <img
                      src={destRishikeshRafting}
                      alt="Rishikesh river rafting adventure"
                      className="h-full w-full object-cover"
                      loading="eager"
                      width={256}
                      height={340}
                    />
                  </div>
                  <div
                    className="absolute w-64 top-0 left-6 rotate-[-8deg] rounded-2xl overflow-hidden shadow-xl animate-float-1"
                    style={{
                      transform:
                        "translate(calc(var(--mx,0px) * 0.4), calc(var(--my,0px) * 0.4))",
                    }}
                  >
                    <img
                      src={destNainital}
                      alt="Nainital lake view"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                      width={256}
                      height={340}
                    />
                  </div>
                  <div
                    className="absolute w-64 top-10 right-0 rotate-[6deg] rounded-2xl overflow-hidden shadow-xl animate-float-2"
                    style={{
                      transform:
                        "translate(calc(var(--mx,0px) * 0.5), calc(var(--my,0px) * 0.5))",
                    }}
                  >
                    <img
                      src={destMussoorie}
                      alt="Mussoorie Queen of Hills"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                      width={256}
                      height={340}
                    />
                  </div>
                  <div
                    className="absolute w-64 bottom-0 left-0 rotate-[6deg] rounded-2xl overflow-hidden shadow-xl animate-float-3"
                    style={{
                      transform:
                        "translate(calc(var(--mx,0px) * 0.6), calc(var(--my,0px) * 0.6))",
                    }}
                  >
                    <img
                      src={destCorbett}
                      alt="Jim Corbett tiger reserve"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                      width={256}
                      height={340}
                    />
                  </div>
                  <div
                    className="absolute w-64 bottom-10 right-10 rotate-[-6deg] rounded-2xl overflow-hidden shadow-xl animate-float-4"
                    style={{
                      transform:
                        "translate(calc(var(--mx,0px) * 0.7), calc(var(--my,0px) * 0.7))",
                    }}
                  >
                    <img
                      src={destAuli}
                      alt="Auli skiing in winter Uttarakhand"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                      width={256}
                      height={340}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Featured Destination – Rishikesh ── */}
        <section
          aria-labelledby="featured-heading"
          className="mx-auto max-w-7xl px-6 py-16"
          itemScope
          itemType="https://schema.org/TouristDestination"
        >
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl">
              <img
                src={featuredImg}
                alt="Rishikesh – Yoga Capital of the World on the banks of the Ganges"
                loading="lazy"
                decoding="async"
                width={640}
                height={800}
                className="h-[400px] w-full object-cover"
                itemProp="image"
              />
            </div>
            <div
              className="space-y-5"
              itemProp="geo"
              itemScope
              itemType="https://schema.org/GeoCoordinates"
            >
              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>Location</span>
                </div>
                <p className="text-sm text-foreground" itemProp="name">
                  Rishikesh, Uttarakhand
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-border bg-card p-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                    Best Season
                  </div>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    Feb - May, Sep - Nov
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
                    </svg>
                    Top Activities
                  </div>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    Rafting • Yoga • Camping
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                ✨ Most Loved Spiritual &amp; Adventure Destination
              </div>

              <p
                className="text-sm leading-relaxed text-muted-foreground"
                itemProp="description"
              >
                Known as the Yoga Capital of the World, Rishikesh offers
                white-water rafting on the Ganges, ancient ashrams, the iconic
                Lakshman Jhula, and breathtaking Himalayan views.
              </p>

              <div className="flex gap-3 pt-2">
                <a
                  href="https://wa.me/918171339466?text=Hi%2C%20I%20want%20to%20book%20the%20Rishikesh%20trip.%20Please%20share%20available%20dates%20and%20price."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] hover:bg-navy-light"
                  aria-label="Book Rishikesh trip via WhatsApp"
                >
                  Book Now
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Destination Search ── */}
        <section
          aria-labelledby="destinations-heading"
          className="mx-auto max-w-7xl px-6 py-16 text-center"
        >
          <h2
            id="destinations-heading"
            className="text-3xl font-bold text-foreground md:text-4xl"
          >
            Discover <span className="text-foreground">Uttarakhand</span>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Explore sacred temples, scenic hill stations, thrilling treks and
            wildlife sanctuaries
          </p>

          {/* Search */}
          <div
            role="search"
            className="mx-auto mt-6 flex max-w-md items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-primary transition-shadow"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="shrink-0 text-destructive"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search — try 'temple', 'trek', 'lake'..."
              className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
              aria-label="Search Uttarakhand destinations"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
            <div
              className="shrink-0 rounded-full bg-primary p-1.5 text-primary-foreground"
              aria-hidden="true"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
          </div>

          {/* Region Filter */}
          <nav
            aria-label="Filter destinations by region"
            className="mx-auto mt-4 flex max-w-lg flex-wrap items-center justify-center gap-2"
          >
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => setActiveRegion(region)}
                aria-pressed={activeRegion === region}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  activeRegion === region
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                {region}
              </button>
            ))}
          </nav>

          {/* Results */}
          {filteredDestinations.length > 0 ? (
            <ul
              className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 list-none p-0"
              aria-label="Uttarakhand destinations"
            >
              {filteredDestinations.map((dest) => (
                <li key={dest.name}>
                  <Link
                    to="/destinations"
                    className="group relative overflow-hidden rounded-2xl block"
                    aria-label={`Explore ${dest.name} in the ${dest.region} region`}
                    title={`${dest.name} – ${dest.region} Region | Dev Doon Travels`}
                  >
                    <img
                      src={dest.img}
                      alt={dest.alt}
                      loading="lazy"
                      decoding="async"
                      width={512}
                      height={640}
                      className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-4 left-4 text-left">
                      <p className="text-sm font-semibold text-primary-foreground">
                        {dest.name}
                      </p>
                      <p className="text-xs text-primary-foreground/70">
                        {dest.region} Region
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div
              className="mt-10 rounded-2xl border border-border bg-card px-6 py-12"
              role="status"
              aria-live="polite"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="mx-auto text-muted-foreground"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <p className="mt-3 text-sm font-medium text-foreground">
                No destinations found
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Try searching for &quot;temple&quot;, &quot;trek&quot;,
                &quot;lake&quot;, or &quot;wildlife&quot;
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveRegion("All");
                }}
                className="mt-4 rounded-full bg-primary px-5 py-2 text-xs font-medium text-primary-foreground hover:bg-navy-light transition-colors"
              >
                Clear filters
              </button>
            </div>
          )}

          <Link
            to="/destinations"
            className="mt-6 inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
            title="See All Uttarakhand Destinations – Dev Doon Travels"
          >
            See all destinations
          </Link>
        </section>

        {/* ── Travel Packages ── */}
        <section
          aria-labelledby="packages-heading"
          className="mx-auto max-w-7xl px-6 py-16 text-center"
        >
          <h2
            id="packages-heading"
            className="text-3xl font-bold text-foreground md:text-4xl"
          >
            Popular <span className="text-foreground">Travel Packages</span>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Easy and memorable Uttarakhand trips
          </p>

          <ul className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4 list-none p-0">
            {[
              {
                img: destKedarnath,
                alt: "Kedarnath temple pilgrimage in the Himalayas",
                place: "Kedarnath Yatra",
                highlight: "Spiritual Himalayan Journey",
                rating: "4.9",
                badge: "Trending",
              },
              {
                img: destNainital,
                alt: "Nainital lake and boat house",
                place: "Nainital Getaway",
                highlight: "Lakes • Hills • Peaceful Views",
                rating: "4.7",
                badge: "Popular",
              },
              {
                img: destAuli,
                alt: "Auli ski resort with Himalayan peaks",
                place: "Auli Adventure",
                highlight: "Snow Peaks & Cable Car Views",
                rating: "4.8",
                badge: "Best Seller",
              },
              {
                img: destCorbett,
                alt: "Safari jeep in Jim Corbett National Park",
                place: "Corbett Safari",
                highlight: "Wildlife & Jungle Experience",
                rating: "4.6",
                badge: "Adventure",
              },
            ].map((p) => (
              <li key={p.place}>
                <article
                  className="group overflow-hidden rounded-2xl bg-card shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  itemScope
                  itemType="https://schema.org/TouristTrip"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.alt}
                      loading="lazy"
                      decoding="async"
                      width={512}
                      height={640}
                      className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      itemProp="image"
                    />
                    {p.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-primary px-2 py-1 text-[10px] text-white shadow">
                        {p.badge}
                      </span>
                    )}
                    <span
                      className="absolute top-3 right-3 bg-white/90 text-xs px-2 py-1 rounded shadow"
                      aria-label={`Rating: ${p.rating} out of 5`}
                    >
                      ⭐ {p.rating}
                    </span>
                  </div>
                  <div className="space-y-3 p-4 text-left">
                    <div>
                      <h3
                        className="text-base font-semibold text-foreground"
                        itemProp="name"
                      >
                        {p.place}
                      </h3>
                      <p
                        className="mt-1 text-sm text-muted-foreground"
                        itemProp="description"
                      >
                        {p.highlight}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">🌿 Nature</span>
                      <span className="flex items-center gap-1">
                        📍 Uttarakhand
                      </span>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <Link
            to="/booking"
            className="mt-6 inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
            title="View All Uttarakhand Travel Packages – Dev Doon Travels"
          >
            View all packages
          </Link>
        </section>

        {/* ── Blog / Travel Stories ── */}
        <section
          aria-labelledby="blog-heading"
          className="mx-auto max-w-7xl px-6 py-16 text-center"
        >
          <h2
            id="blog-heading"
            className="text-3xl font-bold text-foreground md:text-4xl"
          >
            Travel <span className="text-foreground">Stories</span>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tales from the mountains, valleys and rivers of Uttarakhand
          </p>

          <div className="mt-10 grid items-center gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl">
              <img
                src={blogChopta}
                alt="Chopta meadows – Mini Switzerland of India leading to Tungnath temple trek"
                loading="lazy"
                decoding="async"
                width={800}
                height={640}
                className="h-[350px] w-full object-cover"
              />
            </div>
            <article
              className="text-left"
              itemScope
              itemType="https://schema.org/BlogPosting"
            >
              <h3
                className="text-2xl font-bold text-foreground"
                itemProp="headline"
              >
                Chopta — Mini Switzerland of India
              </h3>
              <p
                className="mt-3 text-sm leading-relaxed text-muted-foreground"
                itemProp="description"
              >
                Nestled at 2,680 meters, Chopta is a pristine hamlet offering
                breathtaking views of the Himalayan peaks including Trishul,
                Nanda Devi and Chaukhamba. The trek to Tungnath — the highest
                Shiva temple in the world — starts from here.
              </p>
              <Link
                to="/blog"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
                aria-label="Read more about Chopta trek and Tungnath temple"
                title="Chopta – Mini Switzerland of India | Dev Doon Travels Blog"
              >
                Read more →
              </Link>
            </article>
          </div>
        </section>

        {/* ── CTA / App Section ── */}
        <section
          aria-labelledby="gateway-heading"
          className="mx-auto max-w-7xl px-6 py-16"
        >
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h2
                id="gateway-heading"
                className="text-3xl font-bold leading-tight text-foreground md:text-4xl"
              >
                Your Gateway to Devbhoomi
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                From the sacred Char Dham Yatra to adventure sports in
                Rishikesh, from the serene lakes of Kumaon to the snowy peaks of
                Garhwal — Uttarakhand offers a journey for every soul. Let us
                guide you through the Land of the Gods.
              </p>
              <Link
                to="/destinations"
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary transition-colors"
                aria-label="Start planning your Uttarakhand journey"
                title="Plan Your Uttarakhand Journey – Dev Doon Travels"
              >
                Start Your Journey →
              </Link>
            </div>
            <div className="flex justify-center">
              <img
                src={phoneMockup}
                alt="Dev Doon Travels – Uttarakhand travel planning app interface"
                loading="lazy"
                decoding="async"
                width={320}
                height={400}
                className="max-h-[400px] object-contain"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
