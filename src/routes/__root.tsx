import { Outlet, Link, createRootRoute } from "@tanstack/react-router";
import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page not found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootComponent() {
  const [showWhatsapp, setShowWhatsapp] = useState(true);

  return (
    <>
      <Header />

      <main className="pt-[72px]">
        <Outlet />
      </main>

      <Footer />

      {/* Floating WhatsApp */}
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
        {/* Toggle */}
        <button
          onClick={() => setShowWhatsapp(!showWhatsapp)}
          className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/70 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.12)] transition-all duration-500 hover:scale-110"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-60" />

          <span
            className={`relative z-10 text-sm text-foreground transition-all duration-500 ${
              showWhatsapp ? "rotate-180 scale-110" : ""
            }`}
          >
            ✦
          </span>
        </button>

        {/* WhatsApp Card */}
        <a
          href={`https://wa.me/918171339466?text=${encodeURIComponent(
            "Hello, I would like to know more about your Uttarakhand travel packages.",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className={`group relative flex items-center gap-3 overflow-hidden rounded-full border border-white/20 bg-white/75 px-3 py-2 backdrop-blur-2xl shadow-[0_12px_50px_rgba(0,0,0,0.16)] transition-all duration-500 hover:scale-[1.04] ${
            showWhatsapp
              ? "translate-x-0 opacity-100"
              : "pointer-events-none translate-x-10 opacity-0"
          }`}
        >
          {/* Glow */}
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 via-emerald-400/10 to-green-300/10 blur-2xl" />
          </div>

          {/* WhatsApp Icon */}
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] shadow-[0_8px_25px_rgba(37,211,102,0.45)]">
            <div className="absolute inset-0 rounded-full animate-ping bg-[#25D366]/30" />

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              className="relative z-10 h-4 w-4 fill-white"
            >
              <path d="M19.11 17.21c-.29-.14-1.69-.83-1.95-.92-.26-.1-.45-.14-.64.14-.19.29-.74.92-.91 1.11-.17.19-.33.22-.62.07-.29-.14-1.2-.44-2.29-1.41-.84-.75-1.41-1.68-1.58-1.97-.17-.29-.02-.45.13-.6.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.54-.88-2.11-.23-.56-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-.1 2.44 0 1.43 1.02 2.82 1.16 3.01.14.19 2 3.06 4.84 4.29.68.29 1.21.47 1.63.6.68.22 1.3.19 1.79.12.55-.08 1.69-.69 1.93-1.35.24-.66.24-1.22.17-1.34-.07-.12-.26-.19-.55-.33zM16.03 3C8.85 3 3 8.74 3 15.82c0 2.5.73 4.93 2.1 7L3 29l6.37-2.04a13.1 13.1 0 006.66 1.82h.01C23.2 28.78 29 23.04 29 15.96 29 8.88 23.2 3 16.03 3zm0 23.56h-.01c-2.12 0-4.2-.57-6.02-1.66l-.43-.25-3.78 1.21 1.23-3.68-.28-.45a10.45 10.45 0 01-1.6-5.56c0-5.77 4.75-10.47 10.59-10.47 2.83 0 5.48 1.08 7.48 3.04a10.33 10.33 0 013.1 7.43c0 5.77-4.75 10.47-10.58 10.47z" />
            </svg>
          </div>

          {/* Text */}
          <div className="relative z-10 flex flex-col leading-tight">
            <span className="text-[11px] font-semibold text-foreground">
              Plan Your Trip
            </span>

            <span className="text-[10px] text-muted-foreground">
              Start chatting
            </span>
          </div>
        </a>
      </div>
    </>
  );
}