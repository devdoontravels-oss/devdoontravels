import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Uttarakhand Tourism" },
      {
        name: "description",
        content:
          "Get in touch with Uttarakhand Tourism for travel inquiries and support.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");
  const [isLoading, setIsLoading] = useState(false);
  const [messageLength, setMessageLength] = useState(0);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "+91 ",
    interest: "",
    message: "",
  });

  const handleInputChange = (field: string, value: string) => {
    if (field === "phone") {
      let numeric = value.replace(/\D/g, "");
      if (numeric.startsWith("91")) numeric = numeric.slice(2);
      if (numeric.length > 10) numeric = numeric.slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: `+91 ${numeric}` }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
  };

  const isFormValid = () => {
    return (
      formData.fullName.trim() &&
      formData.email.trim() &&
      formData.phone.trim() !== "+91" &&
      formData.interest.trim() &&
      formData.message.trim()
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormValid()) {
      setFormStatus("error");
      return;
    }

    setIsLoading(true);
    setFormStatus("idle");

    setTimeout(() => {
      console.log(formData);
      setFormStatus("success");
      setFormData({
        fullName: "",
        email: "",
        phone: "+91 ",
        interest: "",
        message: "",
      });
      setMessageLength(0);
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-20 relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
      </div>

      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
          Get in Touch
        </h1>
        <p className="mt-4 text-muted-foreground text-sm md:text-base">
          Planning your Uttarakhand journey? Let’s make it seamless and memorable.
        </p>
      </div>

      {/* GRID */}
      <div className="mt-16 grid lg:grid-cols-2 gap-12 items-stretch">

        {/* LEFT SIDE */}
        <div className="space-y-6 h-full flex flex-col justify-between">

          {[
            {
              title: "Head Office",
              content: "Uttarakhand Tourism Development Board \nDehradun, Uttarakhand",
            },
            {
              title: "Phone Support",
              content: "📞 +91 8171339466",
            },
            {
              title: "Email",
              content: "info@uttarakhandtourism.gov.in",
            },
            {
              title: "Working Hours",
              content:
                "Mon - Fri: 9:00 AM - 6:00 PM \nSat: 10:00 AM - 4:00 PM \nSunday: Closed",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border bg-card p-6 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 hover:scale-[1.02] group"
            >
              <h3 className="text-lg font-semibold group-hover:text-primary transition">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground whitespace-pre-line">
                {item.content}
              </p>
            </div>
          ))}

          {/* CTA */}
          <div className="rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/10 border border-primary/30 p-6 shadow-md hover:shadow-xl transition-all duration-500 hover:scale-[1.02]">
            <h3 className="text-lg font-semibold">Need Quick Help?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              For urgent queries, connect instantly with our support team.
            </p>
            <a
              href="tel:8171339466"
              className="relative mt-4 inline-block rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground overflow-hidden group"
            >
              <span className="relative z-10">📞 Call Now</span>
              <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 blur-xl transition" />
            </a>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="rounded-3xl border bg-card/80 backdrop-blur-xl p-10 shadow-xl flex flex-col h-full hover:shadow-2xl transition-all duration-500">

          <div className="mb-6">
            <h2 className="text-2xl font-semibold">Send a Message</h2>
            <p className="text-sm text-muted-foreground mt-1">
              We’ll respond within 24 hours.
            </p>
          </div>

          <form className="space-y-6 flex flex-col flex-1 justify-between h-full" onSubmit={handleSubmit}>

            <div className="space-y-4">

              {/* INPUT FIELD TEMPLATE */}
              {[
                { label: "Full Name", field: "fullName", placeholder: "John Doe" },
                { label: "Email", field: "email", placeholder: "your@email.com", type: "email" },
                { label: "Phone Number", field: "phone", placeholder: "+91 9876543210" },
              ].map((input, i) => (
                <div key={i} className="relative">
                  <input
                    type={input.type || "text"}
                    placeholder=" "
                    value={(formData as any)[input.field]}
                    onChange={(e) => handleInputChange(input.field, e.target.value)}
                    className="peer w-full bg-gray-50 border border-gray-200 rounded-xl px-4 pt-5 pb-2 text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all duration-300"
                  />
                  <label className="absolute left-4 top-2 text-xs text-muted-foreground transition-all 
                  peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm 
                  peer-focus:top-2 peer-focus:text-xs">
                    {input.label}
                  </label>
                </div>
              ))}

              {/* SELECT */}
              <div>
                <label className="text-sm font-medium mb-1 block">Interested In</label>
                <select
                  value={formData.interest}
                  onChange={(e) => handleInputChange("interest", e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition"
                >
                  <option value="">Select Tour</option>
                  <option>Char Dham Yatra</option>
                  <option>Hill Station Tour</option>
                  <option>Adventure & Trekking</option>
                  <option>Wildlife Safari</option>
                </select>
              </div>

              {/* TEXTAREA */}
              <div>
                <label className="text-sm font-medium mb-1 block">Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell us about your travel plans..."
                  value={formData.message}
                  onChange={(e) => {
                    handleInputChange("message", e.target.value);
                    setMessageLength(e.target.value.length);
                  }}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {messageLength}/500 characters
                </p>
              </div>

            </div>

            {/* SUBMIT */}
            <div>
              <div className="h-5">
                {formStatus === "success" && (
                  <p className="text-green-600 text-sm animate-pulse">
                    Message sent successfully!
                  </p>
                )}
                {formStatus === "error" && (
                  <p className="text-red-600 text-sm">
                    Please fill all fields correctly.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="relative w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground overflow-hidden group"
              >
                <span className="relative z-10">
                  {isLoading ? "Sending..." : "Send Message"}
                </span>
                <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 blur-xl transition" />
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}