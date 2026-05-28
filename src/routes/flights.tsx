import { createFileRoute } from "@tanstack/react-router";
import sedanImg from "@/assets/sedan.webp";
import suvImg from "@/assets/suv.webp";
import tempoImg from "@/assets/tempo-traveller.webp";

export const Route = createFileRoute("/flights")({
  head: () => ({
    meta: [
      {
        title:
          "Taxi Services in Uttarakhand | Sedan, SUV & Tempo Traveller",
      },
      {
        name: "description",
        content:
          "Book safe and reliable taxi services in Uttarakhand with sedans, SUVs, and tempo travellers. Comfortable rides for Char Dham Yatra, hill stations, family trips, and group tours.",
      },
      {
        name: "keywords",
        content:
          "Uttarakhand taxi service, sedan booking, SUV rental Uttarakhand, tempo traveller booking, Char Dham taxi, Dehradun taxi service, Innova booking, hill station travel",
      },
      {
        name: "author",
        content: "Dev Doon Travels",
      },
      {
        property: "og:title",
        content:
          "Taxi Services in Uttarakhand | Dev Doon Travels",
      },
      {
        property: "og:description",
        content:
          "Explore budget sedans, premium SUVs, and tempo travellers for Uttarakhand travel with verified drivers and safe journeys.",
      },
      {
        property: "og:url",
        content: "https://devdoontravels.com/flights",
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
          "Taxi Services in Uttarakhand | Dev Doon Travels",
      },
      {
        name: "twitter:description",
        content:
          "Book comfortable sedans, SUVs, and tempo travellers for Uttarakhand tours and travel.",
      },
      {
        name: "twitter:image",
        content: "https://devdoontravels.com/og-image.jpg",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://devdoontravels.com/flights",
      },
    ],
  }),
  component: FleetPage,
});

const whatsappNumber = "918171339466";

function FleetPage() {
  return (
    <>
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CarRental",
            name: "Dev Doon Travels Taxi Services",
            url: "https://devdoontravels.com/flights",
            telephone: "+918171339466",
            areaServed: "Uttarakhand",
            provider: {
              "@type": "TravelAgency",
              name: "Dev Doon Travels",
              url: "https://devdoontravels.com",
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Taxi Fleet",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Car",
                    name: "Sedan (Dzire / Etios)",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Car",
                    name: "SUV (Innova / Ertiga)",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "BusOrCoach",
                    name: "Tempo Traveller",
                  },
                },
              ],
            },
          }),
        }}
      />

      <main
        className="relative mx-auto max-w-7xl px-6 py-16 overflow-hidden"
        role="main"
        aria-label="Taxi Services and Fleet"
      >
        {/* SEO Accessibility Context */}
        <div className="sr-only">
          Book Uttarakhand taxi services including sedans, SUVs,
          Innova, Ertiga, Dzire, Etios, and tempo travellers for
          Char Dham Yatra, hill station trips, family travel,
          and group tours.
        </div>

        {/* 🔥 BACKGROUND GLOW */}
        {/* Background */}
        <div className="absolute inset-0 -z-10 bg-background"></div>

        {/* HERO */}
        <header className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            Choose Your Perfect Ride
          </h1>

          <p className="mt-3 text-muted-foreground">
            From budget sedans to luxury SUVs — we have the right vehicle for
            every journey
          </p>
        </header>

        {/* FLEET GRID */}
        <section
          className="mt-14 grid gap-8 md:grid-cols-3"
          aria-label="Available Taxi Fleet"
        >
          {/* CARD COMPONENT */}
          {[
            {
              img: sedanImg,
              title: "Sedan (Dzire / Etios)",
              desc: "Ideal for small families & budget travel",
              price: "₹11/km",
              features: [
                "👥 4 Passengers",
                "🧳 2 Bags",
                "❄️ AC Included",
              ],
              msg: "Hi, I want to book a Sedan (Dzire/Etios).",
            },
            {
              img: suvImg,
              title: "SUV (Innova / Ertiga)",
              desc: "Perfect for group travel & hill journeys",
              price: "₹16/km",
              features: [
                "👥 6-7 Passengers",
                "🧳 4 Bags",
                "⛰️ Hill Ready",
              ],
              msg: "Hi, I want to book an SUV (Innova/Ertiga).",
            },
            {
              img: tempoImg,
              title: "Tempo Traveller",
              desc: "Best for large groups & tours",
              price: "₹22/km",
              features: [
                "👥 9-12 Passengers",
                "🧳 Ample Luggage",
                "🎵 Music System",
              ],
              msg: "Hi, I want to book a Tempo Traveller.",
            },
          ].map((car, i) => (
            <article
              key={i}
              itemScope
              itemType="https://schema.org/Car"
              className="group relative rounded-2xl overflow-hidden border bg-white/5 backdrop-blur-xl shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)] hover:border-primary/40"
            >
              {/* ✨ SHINE EFFECT */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/20"></div>
              </div>

              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <img
                  src={car.img}
                  alt={car.title}
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="600"
                  itemProp="image"
                  className="h-52 w-full object-cover transform-gpu transition duration-700 group-hover:scale-110"
                  style={{
                    filter:
                      "contrast(1.15) saturate(1.2) brightness(1.05) sharpness(1.2)",
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              </div>

              {/* CONTENT */}
              <div className="p-6 relative z-10">
                <h2
                  className="text-xl font-semibold"
                  itemProp="name"
                >
                  {car.title}
                </h2>

                <p
                  className="text-sm text-muted-foreground mt-1"
                  itemProp="description"
                >
                  {car.desc}
                </p>

                <div className="mt-4 text-sm space-y-1">
                  {car.features.map((f, idx) => (
                    <p key={idx}>{f}</p>
                  ))}
                </div>

                <div className="mt-5 flex justify-between items-center">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <span>🛡️</span>
                      <span>Safe Travel</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <span>⭐</span>
                      <span>Trusted Drivers</span>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                      `${car.msg}\nPickup:\nDrop:\nDate:\nPassengers:\nPlease share availability.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Book ${car.title}`}
                    title={`Book ${car.title}`}
                    itemProp="url"
                    className="rounded-lg bg-primary px-4 py-2 text-primary-foreground text-sm font-medium shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* TRUST SECTION */}
        <section
          className="mt-20 grid gap-6 md:grid-cols-4 text-center"
          aria-label="Travel Trust Indicators"
        >
          {[
            ["500+", "Happy Customers"],
            ["4.8⭐", "Average Rating"],
            ["24/7", "Support"],
            ["100%", "Safe & Sanitized"],
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-xl bg-white/5 backdrop-blur-lg shadow-lg transition duration-300 hover:scale-110 hover:bg-white/10"
            >
              <p className="text-3xl font-bold text-primary">
                {item[0]}
              </p>

              <p className="text-xs text-muted-foreground">
                {item[1]}
              </p>
            </div>
          ))}
        </section>

        {/* CTA */}
        <section className="mt-20 text-center">
          <h2 className="text-2xl font-bold">
            Need Help Choosing a Vehicle?
          </h2>

          <p className="text-muted-foreground mt-2">
            Contact us and we’ll suggest the best ride for your trip
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              "Hi, I need help choosing a vehicle.",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            className="mt-6 inline-block rounded-xl bg-primary px-8 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] hover:bg-navy-light"
          >
            Chat on WhatsApp
          </a>
        </section>
      </main>
    </>
  );
}