import Link from "next/link";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { GOOGLE_MAPS_LISTING_URL } from "@/lib/gbp";

export const metadata: Metadata = {
  title: "Contact Florida Impact Windows & Doors | Call, Email, or Visit Us",
  description:
    "Contact Florida Impact Windows & Doors for impact windows and doors in Miami-Dade, Broward, and Palm Beach counties. Call (754) 600-4876, email info@floridaimpactwindowsdoors.com, or visit the Hollywood office. Free estimates available.",
  alternates: { canonical: "https://floridaimpactwindowsdoors.com/contact/" },
};

const contactMethods = [
  {
    title: "Call Us",
    detail: "(754) 600-4876",
    description: "Speak directly with our team. Available Monday through Saturday.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
    ),
    href: "tel:+17546004876",
  },
  {
    title: "Email Us",
    detail: "info@floridaimpactwindowsdoors.com",
    description: "Send us a message and we will respond within 24 hours.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
    ),
    href: "mailto:info@floridaimpactwindowsdoors.com",
  },
  {
    title: "Visit Our Office",
    detail: "3001 N 29th Ave Suite C",
    description: "Hollywood, FL 33020. The office for this referral service.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
    ),
    href: GOOGLE_MAPS_LISTING_URL,
  },
];

const hours = [
  { day: "Monday", time: "8:00 AM - 6:00 PM" },
  { day: "Tuesday", time: "8:00 AM - 6:00 PM" },
  { day: "Wednesday", time: "8:00 AM - 6:00 PM" },
  { day: "Thursday", time: "8:00 AM - 6:00 PM" },
  { day: "Friday", time: "8:00 AM - 6:00 PM" },
  { day: "Saturday", time: "9:00 AM - 3:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-ocean-950 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0 mesh-gradient" />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-palm-400 rounded-full animate-pulse" />
              <span className="text-sm text-palm-300 font-medium">Get In Touch</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white leading-tight mb-6">
              Contact <span className="gradient-text">Florida Impact Windows & Doors</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
              Have questions about impact windows or doors? Ready to schedule your free estimate? We are here to help. Reach out by phone, email, or visit the office in Hollywood. We connect homeowners in Miami-Dade, Broward, and Palm Beach counties with licensed contractors.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 -mt-20 relative z-20">
            {contactMethods.map((method) => (
              <a
                key={method.title}
                href={method.href}
                {...(method.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:border-palm-200 hover:shadow-xl transition-all group text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-palm-50 to-ocean-50 flex items-center justify-center text-palm-600 mb-4 group-hover:from-palm-100 group-hover:to-ocean-100 transition-colors">
                  {method.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1 font-display">{method.title}</h3>
                <p className="text-palm-600 font-semibold mb-2">{method.detail}</p>
                <p className="text-sm text-gray-500">{method.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="text-3xl font-bold font-display text-gray-900 mb-2">Send Us a Message</h2>
              <p className="text-gray-600 mb-8">Fill out the form below and a member of our team will get back to you within 24 hours.</p>

              <ContactForm />
            </div>

            {/* Sidebar Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Address */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 font-display">Office</h3>
                <div className="space-y-4 text-gray-600">
                  <p className="font-medium">Florida Impact Windows & Doors</p>
                  <p>3001 N 29th Ave Suite C<br />Hollywood, FL 33020</p>
                  <p>
                    <a
                      href={GOOGLE_MAPS_LISTING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-palm-600 hover:text-palm-700 font-medium"
                    >
                      Open our Google Business Profile
                    </a>
                  </p>
                  <p>
                    <span className="font-medium text-gray-900">Phone:</span>{" "}
                    <a href="tel:+17546004876" className="text-palm-600 hover:text-palm-700">(754) 600-4876</a>
                  </p>
                  <p>
                    <span className="font-medium text-gray-900">Email:</span>{" "}
                    <a href="mailto:info@floridaimpactwindowsdoors.com" className="text-palm-600 hover:text-palm-700">info@floridaimpactwindowsdoors.com</a>
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 font-display">Business Hours</h3>
                <div className="space-y-3">
                  {hours.map((h) => (
                    <div key={h.day} className="flex justify-between text-sm">
                      <span className="text-gray-600 font-medium">{h.day}</span>
                      <span className={h.time === "Closed" ? "text-red-500 font-medium" : "text-gray-900"}>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-gradient-to-br from-palm-50 to-ocean-50 rounded-2xl p-8 border border-palm-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 font-display">Quick Links</h3>
                <div className="space-y-3">
                  <Link href="/get-estimate/" className="flex items-center gap-2 text-palm-600 font-medium hover:text-palm-700 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    Request Free Estimate
                  </Link>
                  <Link href="/financing/" className="flex items-center gap-2 text-palm-600 font-medium hover:text-palm-700 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    Financing Options
                  </Link>
                  <Link href="/our-process/" className="flex items-center gap-2 text-palm-600 font-medium hover:text-palm-700 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    How Installation Works
                  </Link>
                  <Link href="/reviews/" className="flex items-center gap-2 text-palm-600 font-medium hover:text-palm-700 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    Customer Reviews
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold font-display text-gray-900 mb-6 text-center">Find Our Office</h2>
          <div className="w-full h-96 bg-gray-200 rounded-2xl flex items-center justify-center border border-gray-300">
            <div className="text-center">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <p className="text-gray-500 font-medium">Find us on Google Maps</p>
              <p className="text-sm text-gray-400 mb-4">3001 N 29th Ave Suite C, Hollywood, FL 33020</p>
              <a
                href={GOOGLE_MAPS_LISTING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-palm-600 font-semibold hover:text-palm-700"
              >
                Open our Google Business Profile
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
