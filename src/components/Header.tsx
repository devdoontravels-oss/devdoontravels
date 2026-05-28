import { Link } from "@tanstack/react-router";
import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {
      name: "Home",
      path: "/",
      title: "Dev Doon Travels Home",
      description: "Best travel agency in Uttarakhand",
    },
    {
      name: "Destinations",
      path: "/destinations",
      title: "Explore Uttarakhand Destinations",
      description: "Explore spiritual and hill destinations",
    },
    {
      name: "Our Cars",
      path: "/flights",
      title: "Travel Cars and Taxi Services",
      description: "Taxi and travel transportation services",
    },
    {
      name: "Packages",
      path: "/booking",
      title: "Book Uttarakhand Tour Packages",
      description: "Affordable Uttarakhand tour packages",
    },
    {
      name: "Blog",
      path: "/blog",
      title: "Travel Blog and Uttarakhand Guides",
      description: "Travel tips and Uttarakhand guides",
    },
    {
      name: "Contact",
      path: "/contact",
      title: "Contact Dev Doon Travels",
      description: "Get in touch with travel experts",
    },
  ];

  return (
    <>
      {/* Advanced SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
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
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://devdoontravels.com/#website",
              url: "https://devdoontravels.com",
              name: "Dev Doon Travels",
              description:
                "Dev Doon Travels offers Uttarakhand tour packages, Char Dham Yatra, taxi services, adventure trips, and spiritual journeys.",
              publisher: {
                "@id": "https://devdoontravels.com/#organization",
              },
              inLanguage: "en-IN",
            },
            {
              "@context": "https://schema.org",
              "@type": "SiteNavigationElement",
              name: navItems.map((item) => item.name),
              description: navItems.map((item) => item.description),
              url: navItems.map(
                (item) => `https://devdoontravels.com${item.path}`
              ),
            },
            {
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              "@id": "https://devdoontravels.com/#travelagency",
              name: "Dev Doon Travels",
              url: "https://devdoontravels.com",
              telephone: "+918171339466",
              email: "devdoontravels@gmail.com",
              areaServed: "Uttarakhand",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Dehradun",
                addressRegion: "Uttarakhand",
                addressCountry: "IN",
              },
            },
          ]),
        }}
      />

      <header
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/20 bg-white/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
        role="banner"
        aria-label="Main Header"
        itemScope
        itemType="https://schema.org/WPHeader"
      >
        {/* SEO Accessibility Context */}
        <div className="sr-only">
          Dev Doon Travels official navigation for Uttarakhand tour packages,
          Char Dham Yatra, taxi booking services, spiritual destinations,
          travel blogs, and customized travel experiences in India.
        </div>

        {/* Hidden SEO Microdata */}
        <meta itemProp="headline" content="Dev Doon Travels Header" />
        <meta
          itemProp="description"
          content="Navigation menu for Uttarakhand travel packages and tourism services."
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          {/* Logo */}
          <Link
            to="/"
            prefetch="intent"
            aria-label="Dev Doon Travels Home"
            title="Dev Doon Travels - Best Uttarakhand Travel Agency"
            className="bg-gradient-to-r from-primary to-indigo-500 bg-clip-text text-2xl font-bold tracking-wide text-transparent transition-transform duration-300 hover:scale-105"
          >
            <span itemProp="name" className="select-none">
              Dev Doon Travels
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-16 md:flex"
            aria-label="Primary Navigation"
            itemScope
            itemType="https://schema.org/SiteNavigationElement"
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                prefetch="intent"
                title={item.title}
                aria-label={item.title}
                activeOptions={{ exact: item.path === "/" }}
                className="group relative text-[17px] font-medium tracking-wide text-gray-700 transition-all duration-300 hover:text-primary"
                activeProps={{
                  className:
                    "group relative text-[17px] font-semibold tracking-wide text-primary",
                }}
              >
                <span itemProp="name">{item.name}</span>

                <meta
                  itemProp="url"
                  content={`https://devdoontravels.com${item.path}`}
                />

                {/* Underline */}
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full group-data-[status=active]:w-full" />
              </Link>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label={
              mobileOpen
                ? "Close Navigation Menu"
                : "Open Navigation Menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            title={mobileOpen ? "Close Menu" : "Open Menu"}
            className="text-gray-800 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-navigation"
          className={`md:hidden transition-all duration-300 ${
            mobileOpen
              ? "max-h-[500px] opacity-100"
              : "max-h-0 overflow-hidden opacity-0"
          }`}
        >
          <div className="border-t bg-white/90 px-6 py-6 shadow-lg backdrop-blur-xl">
            <nav
              className="flex flex-col gap-5"
              aria-label="Mobile Navigation"
              itemScope
              itemType="https://schema.org/SiteNavigationElement"
            >
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  prefetch="intent"
                  title={item.title}
                  aria-label={item.title}
                  activeOptions={{ exact: item.path === "/" }}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-gray-700 transition hover:text-primary"
                  activeProps={{
                    className:
                      "text-base font-semibold text-primary underline underline-offset-4",
                  }}
                >
                  <span itemProp="name">{item.name}</span>

                  <meta
                    itemProp="url"
                    content={`https://devdoontravels.com${item.path}`}
                  />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}