import { Link } from "@tanstack/react-router";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Advanced SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              "@id": "https://devdoontravels.com/#travelagency",
              name: "Dev Doon Travels",
              legalName: "Dev Doon Travels",
              url: "https://devdoontravels.com",
              logo: "https://devdoontravels.com/logo.png",
              image: "https://devdoontravels.com/og-image.jpg",
              description:
                "Dev Doon Travels provides Uttarakhand tour packages, Char Dham Yatra, adventure trips, spiritual journeys, hill station tours, and customized travel experiences from Dehradun.",
              slogan: "Explore Uttarakhand With Comfort & Trust",
              telephone: "+918171339466",
              email: "devdoontravels@gmail.com",
              priceRange: "₹₹",
              currenciesAccepted: "INR",
              paymentAccepted: "Cash, UPI, Credit Card",
              areaServed: [
                {
                  "@type": "State",
                  name: "Uttarakhand",
                },
                {
                  "@type": "Country",
                  name: "India",
                },
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "Dehradun",
                addressLocality: "Dehradun",
                addressRegion: "Uttarakhand",
                postalCode: "248001",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "30.3165",
                longitude: "78.0322",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+918171339466",
                contactType: "customer support",
                availableLanguage: ["English", "Hindi"],
                areaServed: "IN",
              },
              sameAs: [
                "https://instagram.com/devdoontravels",
                "https://facebook.com/devdoontravels",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Travel Packages",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "TouristTrip",
                      name: "Char Dham Yatra",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "TouristTrip",
                      name: "Kedarnath Tour Package",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "TouristTrip",
                      name: "Rishikesh Adventure Tour",
                    },
                  },
                ],
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://devdoontravels.com/#website",
              url: "https://devdoontravels.com",
              name: "Dev Doon Travels",
              description:
                "Official website of Dev Doon Travels for Uttarakhand travel packages and spiritual tours.",
              publisher: {
                "@id": "https://devdoontravels.com/#travelagency",
              },
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://devdoontravels.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://devdoontravels.com/#organization",
              name: "Dev Doon Travels",
              url: "https://devdoontravels.com",
              logo: "https://devdoontravels.com/logo.png",
              sameAs: [
                "https://instagram.com/devdoontravels",
                "https://facebook.com/devdoontravels",
              ],
            },
          ]),
        }}
      />

      <footer
        className="relative bg-gradient-to-b from-[#0b0f1a] to-[#05070d] text-white"
        role="contentinfo"
        aria-label="Dev Doon Travels Footer"
      >
        {/* SEO Accessibility Text */}
        <div className="sr-only">
          Dev Doon Travels is a travel agency in Dehradun offering
          Uttarakhand tour packages, Char Dham Yatra, Kedarnath tours,
          Badrinath trips, Rishikesh adventure tours, and customized
          travel experiences.
        </div>

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,102,255,0.15),transparent_60%)] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6 py-14">
          {/* Top Section */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {/* Brand */}
            <section
              aria-labelledby="footer-brand-heading"
              itemScope
              itemType="https://schema.org/TravelAgency"
            >
              <h2
                id="footer-brand-heading"
                className="text-2xl font-semibold tracking-wide text-white"
                itemProp="name"
              >
                Dev Doon Travels
              </h2>

              <meta
                itemProp="url"
                content="https://devdoontravels.com"
              />

              <meta
                itemProp="description"
                content="Premium Uttarakhand travel packages and spiritual journeys."
              />

              <div className="mt-2 mb-4 h-[2px] w-10 bg-gradient-to-r from-blue-500 to-transparent" />

              <p
                className="text-sm leading-relaxed text-white/85"
                itemProp="description"
              >
                Discover breathtaking landscapes, spiritual destinations,
                Char Dham Yatra, Kedarnath tours, adventure escapes, and
                unforgettable travel experiences across Uttarakhand.
              </p>

              {/* Contact */}
              <address className="mt-6 space-y-3 text-sm text-white/90 not-italic">
                <p
                  className="flex gap-2"
                  itemProp="address"
                  itemScope
                  itemType="https://schema.org/PostalAddress"
                >
                  <span aria-hidden="true">📍</span>
                  <span itemProp="addressLocality">Dehradun</span>,
                  <span itemProp="addressRegion"> Uttarakhand</span>
                </p>

                <a
                  href="tel:+918171339466"
                  itemProp="telephone"
                  aria-label="Call Dev Doon Travels travel support"
                  title="Call Dev Doon Travels"
                  className="flex gap-2 transition hover:text-blue-300"
                >
                  <span aria-hidden="true">📞</span>
                  <span>+91 8171339466</span>
                </a>

                <a
                  href="mailto:devdoontravels@gmail.com"
                  itemProp="email"
                  aria-label="Email Dev Doon Travels"
                  title="Email Dev Doon Travels"
                  className="flex gap-2 transition hover:text-blue-300"
                >
                  <span aria-hidden="true">✉️</span>
                  <span>devdoontravels@gmail.com</span>
                </a>
              </address>
            </section>

            {/* Navigation */}
            <nav aria-label="Footer Navigation">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/80">
                Explore
              </h2>

              <ul className="space-y-3 text-sm text-white/85">
                {[
                  {
                    name: "Home",
                    path: "/",
                    title: "Best Uttarakhand Travel Agency Home",
                  },
                  {
                    name: "Destinations",
                    path: "/destinations",
                    title: "Explore Uttarakhand Destinations",
                  },
                  {
                    name: "Packages",
                    path: "/booking",
                    title: "Affordable Tour Packages Uttarakhand",
                  },
                  {
                    name: "Contact",
                    path: "/contact",
                    title: "Contact Dev Doon Travels",
                  },
                ].map((item, i) => (
                  <li key={i}>
                    <Link
                      to={item.path}
                      title={item.title}
                      aria-label={item.title}
                      prefetch="intent"
                      className="relative transition hover:text-white group"
                    >
                      {item.name}

                      <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-blue-400 transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* CTA */}
            <section aria-labelledby="journey-heading">
              <h2
                id="journey-heading"
                className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/80"
              >
                Start Journey
              </h2>

              <p className="mb-6 text-sm text-white/85">
                Book customized Uttarakhand tours, spiritual journeys,
                adventure trips, and scenic hill station vacations with expert
                travel planning.
              </p>

              <Link
                to="/booking"
                title="Book Uttarakhand Travel Packages"
                aria-label="Explore and book Uttarakhand travel packages"
                prefetch="intent"
                className="inline-block rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-105 hover:shadow-blue-500/40"
              >
                Explore Packages →
              </Link>
            </section>
          </div>

          {/* Divider */}
          <div className="my-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* Bottom */}
          <div className="my-8 flex flex-col items-center justify-between gap-4 md:flex-row">
            {/* Internal Links */}
            <nav
              aria-label="Popular Travel Links"
              className="flex gap-6 text-sm text-white/80"
            >
              <Link
                to="/destinations"
                title="Top Uttarakhand Destinations"
                aria-label="Top Uttarakhand Destinations"
                prefetch="intent"
                className="transition hover:text-white"
              >
                Destinations
              </Link>

              <Link
                to="/booking"
                title="Book Travel Packages"
                aria-label="Book Travel Packages"
                prefetch="intent"
                className="transition hover:text-white"
              >
                Packages
              </Link>

              <Link
                to="/contact"
                title="Contact Travel Experts"
                aria-label="Contact Travel Experts"
                prefetch="intent"
                className="transition hover:text-white"
              >
                Contact
              </Link>
            </nav>

            {/* Copyright */}
            <p className="text-xs text-white/60">
              © {currentYear} Dev Doon Travels. All rights reserved.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-white/80">Follow Us</span>

              <div className="flex gap-3">
                <a
                  href="https://instagram.com/devdoontravels"
                  target="_blank"
                  rel="noopener noreferrer external nofollow"
                  aria-label="Visit Dev Doon Travels Instagram profile"
                  title="Instagram - Dev Doon Travels"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all duration-300 hover:scale-110 hover:border-blue-500 hover:bg-blue-500"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5C19.426 22 22 19.426 22 16.25v-8.5C22 4.574 19.426 2 16.25 2h-8.5zm0 2h8.5C18.56 4 20 5.44 20 7.75v8.5c0 2.31-1.44 3.75-3.75 3.75h-8.5C5.44 20 4 18.56 4 16.25v-8.5C4 5.44 5.44 4 7.75 4zm8.75 1.5a.75.75 0 100 1.5.75.75 0 000-1.5zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
                  </svg>
                </a>

                <a
                  href="https://facebook.com/devdoontravels"
                  target="_blank"
                  rel="noopener noreferrer external nofollow"
                  aria-label="Visit Dev Doon Travels Facebook page"
                  title="Facebook - Dev Doon Travels"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all duration-300 hover:scale-110 hover:border-blue-500 hover:bg-blue-500"
                >
                  <svg
                    width="18"
                    height="18"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}