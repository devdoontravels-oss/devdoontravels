import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import blogChopta from "@/assets/blog-chopta.webp";
import destValleyFlowers from "@/assets/dest-valley-flowers.webp";
import destKedarnath from "@/assets/dest-kedarnath.webp";
import featuredRishikesh from "@/assets/featured-rishikesh.webp";
import destAuli from "@/assets/dest-auli.webp";

export const Route = createFileRoute("/blog")({
  component: BlogPage,
  head: () => ({
    meta: [
      {
        title:
          "Travel Blog | Uttarakhand Travel Guides | Dev Doon Travels",
      },
      {
        name: "description",
        content:
          "Explore Uttarakhand travel blogs, Kedarnath Yatra guides, Rishikesh adventures, Auli skiing experiences, Valley of Flowers trekking tips, and Chopta travel stories with Dev Doon Travels.",
      },
      {
        name: "keywords",
        content:
          "Uttarakhand travel blog, Kedarnath Yatra guide, Rishikesh travel guide, Auli skiing, Valley of Flowers trek, Chopta travel blog, Char Dham Yatra, Uttarakhand tourism",
      },
      {
        name: "author",
        content: "Dev Doon Travels",
      },
      {
        property: "og:title",
        content:
          "Travel Blog | Uttarakhand Travel Guides | Dev Doon Travels",
      },
      {
        property: "og:description",
        content:
          "Discover travel stories, adventure experiences, spiritual journeys, and Uttarakhand travel guides with Dev Doon Travels.",
      },
      {
        property: "og:url",
        content: "https://devdoontravels.com/blog",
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
          "Travel Blog | Uttarakhand Travel Guides | Dev Doon Travels",
      },
      {
        name: "twitter:description",
        content:
          "Explore Uttarakhand travel stories, trekking guides, spiritual destinations, and adventure experiences.",
      },
      {
        name: "twitter:image",
        content: "https://devdoontravels.com/og-image.jpg",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://devdoontravels.com/blog",
      },
    ],
  }),
});

const posts = [
  {
    img: destKedarnath,
    title: "Complete Kedarnath Yatra Guide",
    excerpt:
      "Everything you need for a smooth and safe Kedarnath pilgrimage.",
    full:
      "Starting from Gaurikund, the Kedarnath trek is both scenic and spiritual. Options like pony and helicopter are available. Carry proper gear and prepare for altitude changes. The temple surrounded by snow peaks creates a divine experience.",
  },
  {
    img: featuredRishikesh,
    title: "Rishikesh — Beyond Yoga",
    excerpt:
      "A blend of adventure, spirituality, and hidden experiences.",
    full:
      "Rishikesh offers rafting, waterfalls, cafes, and peaceful ghats. The Ganga Aarti creates a spiritual vibe, while hidden spots give a relaxing experience away from crowds.",
  },
  {
    img: blogChopta,
    title: "Chopta — Serene Meadow of the Himalayas",
    excerpt:
      "A peaceful Himalayan meadow known for stunning snow views and trekking routes.",
    full:
      "Chopta is one of the most untouched destinations in Uttarakhand. The trek to Tungnath and Chandrashila offers breathtaking Himalayan views. In winter, the region turns into a snow paradise perfect for trekking and camping. The calm surroundings and fresh air make it an ideal escape.",
  },
  {
    img: destValleyFlowers,
    title: "Valley of Flowers Guide",
    excerpt:
      "A breathtaking trek filled with rare Himalayan flora.",
    full:
      "This valley is filled with vibrant flowers, waterfalls, and scenic beauty. The trek via Ghangaria offers a surreal experience in nature.",
  },
  {
    img: destAuli,
    title: "Auli — Skiing Paradise of India",
    excerpt:
      "Auli is famous for its snow-covered slopes and stunning Himalayan views.",
    full:
      "Auli is one of the best skiing destinations in India, offering breathtaking views of peaks like Nanda Devi. During winter, it becomes a hub for snow sports, cable car rides, and peaceful mountain stays. The combination of adventure and scenic beauty makes Auli a must-visit destination in Uttarakhand.",
  },
];

function BlogPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleReadMore = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Dev Doon Travels Blog",
            url: "https://devdoontravels.com/blog",
            description:
              "Travel stories, guides, and adventure experiences across Uttarakhand.",
            publisher: {
              "@type": "Organization",
              name: "Dev Doon Travels",
              logo: {
                "@type": "ImageObject",
                url: "https://devdoontravels.com/logo.png",
              },
            },
            blogPost: posts.map((post) => ({
              "@type": "BlogPosting",
              headline: post.title,
              description: post.excerpt,
              author: {
                "@type": "Organization",
                name: "Dev Doon Travels",
              },
              publisher: {
                "@type": "Organization",
                name: "Dev Doon Travels",
              },
            })),
          }),
        }}
      />

      <main
        className="relative mx-auto max-w-7xl px-6 py-20 overflow-hidden"
        role="main"
        aria-label="Travel Blog Page"
      >
        {/* SEO Accessibility Context */}
        <div className="sr-only">
          Uttarakhand travel blog covering Kedarnath Yatra, Rishikesh,
          Chopta, Valley of Flowers, Auli skiing, trekking, spiritual
          journeys, and Himalayan travel experiences.
        </div>

        {/* Header */}
        <header className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            Travel Stories
          </h1>

          <p className="mt-4 text-lg text-muted-foreground">
            Discover the beauty, peace, and adventure of Uttarakhand
          </p>
        </header>

        {/* Blog Posts */}
        <section
          className="mt-20 space-y-20"
          aria-label="Travel Blog Articles"
        >
          {posts.map((post, i) => {
            const isOpen = openIndex === i;

            return (
              <article
                key={post.title}
                className="grid md:grid-cols-2 gap-12 items-center group"
                itemScope
                itemType="https://schema.org/BlogPosting"
              >
                {/* Image */}
                <div
                  className={`overflow-hidden rounded-3xl shadow-2xl ${
                    i % 2 !== 0 ? "md:order-2" : ""
                  }`}
                >
                  <img
                    src={post.img}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="600"
                    itemProp="image"
                    className="h-[340px] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className={i % 2 !== 0 ? "md:order-1" : ""}>
                  <h2
                    className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-primary transition-colors"
                    itemProp="headline"
                  >
                    {post.title}
                  </h2>

                  <p
                    className="text-muted-foreground leading-relaxed"
                    itemProp="description"
                  >
                    {post.excerpt}
                  </p>

                  {/* ✨ Premium Read More Card */}
                  <div
                    className={`transition-all duration-500 ${
                      isOpen
                        ? "opacity-100 translate-y-0 mt-5"
                        : "opacity-0 -translate-y-2 h-0 overflow-hidden"
                    }`}
                  >
                    <div className="relative p-5 rounded-2xl bg-white/60 backdrop-blur-lg shadow-lg border border-white/40">
                      {/* Gradient Accent Line */}
                      <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-gradient-to-b from-primary to-purple-500" />

                      <p
                        className="text-muted-foreground leading-relaxed pl-3"
                        itemProp="articleBody"
                      >
                        {post.full}
                      </p>
                    </div>
                  </div>

                  {/* Button */}
                  <button
                    type="button"
                    aria-label={
                      isOpen
                        ? `Read less about ${post.title}`
                        : `Read more about ${post.title}`
                    }
                    title={
                      isOpen
                        ? `Read less about ${post.title}`
                        : `Read more about ${post.title}`
                    }
                    onClick={() => toggleReadMore(i)}
                    className="mt-6 inline-flex items-center gap-2 text-primary font-medium cursor-pointer group"
                  >
                    {isOpen ? "Read less" : "Read more"}

                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </>
  );
}