import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import emailjs from "@emailjs/browser";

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
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );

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

      if (numeric.startsWith("91")) {
        numeric = numeric.slice(2);
      }

      if (numeric.length > 10) {
        numeric = numeric.slice(0, 10);
      }

      setFormData((prev) => ({
        ...prev,
        phone: `+91 ${numeric}`,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormValid()) {
      setFormStatus("error");
      return;
    }

    setIsLoading(true);
    setFormStatus("idle");

    try {
      // CONTACT US EMAIL
      await emailjs.send(
        "service_o6ce1r5",
        "template_rmqy6ps",
        {
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          interest: formData.interest,
          message: formData.message,
          time: new Date().toLocaleString(),
        },
        "LK-XuezruSconvzzm",
      );

      // AUTO REPLY EMAIL
      await emailjs.send(
        "service_o6ce1r5",
        "template_3q4ffns",
        {
          name: formData.fullName,
          email: formData.email,
          interest: formData.interest,
          message: formData.message,
        },
        "LK-XuezruSconvzzm",
      );

      setFormStatus("success");

      setFormData({
        fullName: "",
        email: "",
        phone: "+91 ",
        interest: "",
        message: "",
      });

      setMessageLength(0);
    } catch (error) {
      console.error("EmailJS Error:", error);

      setFormStatus("error");
    }

    setIsLoading(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 relative overflow-hidden">
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
      </div>

      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
          {" "}
          Get in Touch{" "}
        </h1>

        <p className="mt-5 text-muted-foreground text-sm sm:text-base leading-7">
          Planning your Uttarakhand journey? Let’s make it seamless, memorable,
          and unforgettable.
        </p>
      </div>

      {/* GRID */}
      <div className="mt-16 grid lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
        {/* LEFT SIDE */}
        <div className="space-y-6 h-full flex flex-col justify-between">
          {[
            {
              icon: "🏢",
              title: "Head Office",
              content:
               "Dev Doon Travels\nDehradun, Uttarakhand",
            },
            {
              icon: "📞",
              title: "Phone Support",
              content: "+91 8171339466",
            },
            {
              icon: "📧",
              title: "Email",
              content: "devdoontravels@gmail.com",
            },
            {
              icon: "⏰",
              title: "Working Hours",
              content: "Monday – Sunday\n9:00 AM – 7:00 PM IST",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-3xl border bg-card/80 backdrop-blur-xl p-6 sm:p-7 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:scale-[1.01] group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-xl shrink-0">
                  {item.icon}
                </div>

                <div>
                  <h3 className="text-lg font-semibold group-hover:text-primary transition">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted-foreground whitespace-pre-line">
                    {item.content}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* CTA */}
          <div className="rounded-3xl bg-gradient-to-br from-primary/20 to-purple-500/10 border border-primary/30 p-7 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center text-xl shadow-lg">
                ⚡
              </div>

              <div>
                <h3 className="text-lg font-semibold">Need Quick Help?</h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  Connect instantly with tourism support.
                </p>
              </div>
            </div>

            <a
              href="tel:8171339466"
              className="mt-6 inline-flex items-center justify-center w-full rounded-2xl bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
            >
              📞 Call Tourism Support
            </a>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="rounded-[32px] border bg-card/80 backdrop-blur-xl p-6 sm:p-10 shadow-2xl flex flex-col h-full hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-semibold">
              ✨ Travel Enquiry Form
            </div>

            <h2 className="mt-5 text-3xl font-bold">Send a Message</h2>

            <p className="text-sm text-muted-foreground mt-3 leading-7">
              Fill out the form below and our travel experts will contact you
              within 24 hours.
            </p>
          </div>

          <form
            className="space-y-6 flex flex-col flex-1 justify-between h-full"
            onSubmit={handleSubmit}
          >
            <div className="space-y-5">
              {/* INPUTS */}
              {[
                {
                  label: "Full Name",
                  field: "fullName",
                  placeholder: "John Doe",
                },
                {
                  label: "Email Address",
                  field: "email",
                  placeholder: "your@email.com",
                  type: "email",
                },
                {
                  label: "Phone Number",
                  field: "phone",
                  placeholder: "+91 9876543210",
                },
              ].map((input, i) => (
                <div key={i} className="relative group">
                  <input
                    type={input.type || "text"}
                    placeholder=" "
                    value={(formData as any)[input.field]}
                    onChange={(e) =>
                      handleInputChange(input.field, e.target.value)
                    }
                    className="
                      peer
                      w-full
                      bg-gray-50/80
                      border
                      border-gray-200
                      rounded-2xl
                      px-5
                      pt-6
                      pb-3
                      text-sm
                      outline-none
                      transition-all
                      duration-300
                      focus:ring-4
                      focus:ring-primary/15
                      focus:border-primary
                      hover:border-primary/50
                    "
                  />

                  <label
                    className="
                      absolute
                      left-5
                      top-3
                      text-xs
                      text-muted-foreground
                      transition-all
                      peer-placeholder-shown:top-5
                      peer-placeholder-shown:text-sm
                      peer-focus:top-3
                      peer-focus:text-xs
                    "
                  >
                    {input.label}
                  </label>
                </div>
              ))}

              {/* SELECT */}
              <div>
                <label className="text-sm font-semibold mb-2 block">
                  Interested In
                </label>

                <select
                  value={formData.interest}
                  onChange={(e) =>
                    handleInputChange("interest", e.target.value)
                  }
                  className="
                    w-full
                    bg-gray-50/80
                    border
                    border-gray-200
                    rounded-2xl
                    px-5
                    py-4
                    text-sm
                    outline-none
                    transition-all
                    duration-300
                    focus:ring-4
                    focus:ring-primary/15
                    focus:border-primary
                    hover:border-primary/50
                    cursor-pointer
                  "
                >
                  <option value="">Select Tour Category</option>

                  <option>Char Dham Yatra</option>

                  <option>Hill Station Tour</option>

                  <option>Adventure & Trekking</option>

                  <option>Wildlife Safari</option>
                </select>
              </div>

              {/* TEXTAREA */}
              <div>
                <label className="text-sm font-semibold mb-2 block">
                  Message
                </label>

                <textarea
                  rows={6}
                  maxLength={500}
                  placeholder="Tell us about your travel plans, destinations, group size, preferred dates, or any special requirements..."
                  value={formData.message}
                  onChange={(e) => {
                    handleInputChange("message", e.target.value);
                    setMessageLength(e.target.value.length);
                  }}
                  className="
                    w-full
                    bg-gray-50/80
                    border
                    border-gray-200
                    rounded-2xl
                    px-5
                    py-4
                    text-sm
                    resize-none
                    outline-none
                    transition-all
                    duration-300
                    focus:ring-4
                    focus:ring-primary/15
                    focus:border-primary
                    hover:border-primary/50
                  "
                />

                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-muted-foreground">
                    Share your travel requirements in detail
                  </p>

                  <p className="text-xs font-medium text-muted-foreground">
                    {messageLength}/500
                  </p>
                </div>
              </div>
            </div>

            {/* SUBMIT */}
            <div className="pt-2">
              <div className="h-6 mb-3">
                {formStatus === "success" && (
                  <p className="text-green-600 text-sm font-medium animate-pulse">
                    ✅ Message sent successfully!
                  </p>
                )}

                {formStatus === "error" && (
                  <p className="text-red-600 text-sm font-medium">
                    ❌ Failed to send message. Please check all fields.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="
                  relative
                  w-full
                  rounded-2xl
                  bg-primary
                  py-4
                  text-sm
                  font-semibold
                  text-primary-foreground
                  overflow-hidden
                  transition-all
                  duration-300
                  hover:scale-[1.01]
                  hover:shadow-2xl
                  active:scale-[0.99]
                  disabled:opacity-70
                  disabled:cursor-not-allowed
                "
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>⏳ Sending Message...</>
                  ) : (
                    <>✈️ Send Travel Enquiry</>
                  )}
                </span>

                <span className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 blur-xl transition" />
              </button>

              <p className="text-center text-xs text-muted-foreground mt-4 leading-6">
                Information shared through this form remains private and secure.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
