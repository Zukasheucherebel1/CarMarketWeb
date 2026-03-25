"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cars, formatPrice, formatMileage } from "@/lib/cars";

export default function CarDetail() {
  const { id } = useParams();
  const car = cars.find((c) => c.id === Number(id));
  const [activeImage, setActiveImage] = useState(0);
  const [showContact, setShowContact] = useState(false);
  const [showBooking, setShowBooking] = useState(false);

  if (!car) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">🚗</div>
        <h1 className="text-2xl font-black">Car not found</h1>
        <Link href="/" className="bg-[#1a73e8] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#1557b0] transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  const related = cars.filter((c) => c.id !== car.id && (c.category === car.category || c.brand === car.brand)).slice(0, 4);

  const specs = [
    { label: "Brand", value: car.brand },
    { label: "Model", value: car.name },
    { label: "Year", value: String(car.year) },
    { label: "Mileage", value: formatMileage(car.mileage) },
    { label: "Horsepower", value: `${car.horsepower} HP` },
    { label: "Fuel Type", value: car.fuelType },
    { label: "Transmission", value: car.transmission },
    { label: "Color", value: car.color },
    { label: "Location", value: car.location },
  ];

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-[#1a73e8] transition-colors">Home</Link>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
          <Link href="/#inventory" className="hover:text-[#1a73e8] transition-colors">Inventory</Link>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
          <span className="text-[#0d1b2a] font-semibold">{car.brand} {car.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Gallery - 3 columns */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="lg:col-span-3">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-gray-100 shadow-lg">
              <AnimatePresence mode="wait">
                <motion.div key={activeImage} initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="absolute inset-0">
                  <Image src={car.gallery[activeImage]} alt={`${car.brand} ${car.name}`} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 60vw" priority />
                </motion.div>
              </AnimatePresence>
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-white/90 backdrop-blur-sm text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">{car.category}</span>
                <span className="bg-black/40 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">⭐ {car.rating}</span>
              </div>
              {/* Gallery nav arrows */}
              {car.gallery.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage((prev) => (prev - 1 + car.gallery.length) % car.gallery.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors cursor-pointer"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 18-6-6 6-6" /></svg>
                  </button>
                  <button
                    onClick={() => setActiveImage((prev) => (prev + 1) % car.gallery.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors cursor-pointer"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6" /></svg>
                  </button>
                </>
              )}
              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {car.gallery.map((_, i) => (
                  <button key={i} onClick={() => setActiveImage(i)} className={`h-2 rounded-full transition-all cursor-pointer ${i === activeImage ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/70"}`} />
                ))}
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              {car.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative aspect-[4/3] flex-1 rounded-xl overflow-hidden cursor-pointer transition-all ${
                    i === activeImage ? "ring-2 ring-[#1a73e8] ring-offset-2 opacity-100" : "opacity-50 hover:opacity-80"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="120px" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Details - 2 columns */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="lg:col-span-2">
            <div className="sticky top-24">
              <p className="text-sm font-bold text-[#1a73e8] uppercase tracking-wider">{car.brand}</p>
              <h1 className="text-3xl md:text-4xl font-black mt-1">{car.name}</h1>
              <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                <span className="flex items-center gap-1">📍 {car.location}</span>
                <span className="flex items-center gap-1">📅 {car.year}</span>
              </div>

              <div className="mt-6 bg-gradient-to-r from-[#0d1b2a] to-[#1b2838] rounded-2xl p-6">
                <p className="text-xs text-gray-400 font-medium mb-1">Price</p>
                <span className="text-3xl font-black text-white">{formatPrice(car.price)}</span>
                <p className="text-xs text-gray-500 mt-2">Taxes and fees not included</p>
              </div>

              <p className="mt-6 text-gray-600 leading-relaxed text-sm">{car.description}</p>

              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                {[
                  { icon: "⚡", label: "Horsepower", value: `${car.horsepower} HP` },
                  { icon: "🛣️", label: "Mileage", value: formatMileage(car.mileage) },
                  { icon: "⛽", label: "Fuel", value: car.fuelType },
                  { icon: "⚙️", label: "Transmission", value: car.transmission },
                ].map((s) => (
                  <div key={s.label} className="bg-[#f5f6f8] rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{s.icon}</span>
                      <span className="text-xs text-gray-400 font-medium">{s.label}</span>
                    </div>
                    <span className="text-sm font-black">{s.value}</span>
                  </div>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex flex-col gap-3 mt-8">
                <button
                  onClick={() => setShowBooking(true)}
                  className="bg-[#1a73e8] text-white font-bold py-4 rounded-2xl hover:bg-[#1557b0] transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
                >
                  🚗 Book Test Drive
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setShowContact(true)}
                    className="bg-[#0d1b2a] text-white font-bold py-3.5 rounded-2xl hover:bg-[#1b2838] transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    📞 Contact
                  </button>
                  <button
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: `${car.brand} ${car.name}`,
                          text: `Check out this ${car.year} ${car.brand} ${car.name} for ${formatPrice(car.price)}!`,
                          url: window.location.href,
                        }).catch(() => {});
                      } else {
                        navigator.clipboard.writeText(window.location.href);
                        alert("Link copied!");
                      }
                    }}
                    className="bg-gray-100 text-gray-700 font-bold py-3.5 rounded-2xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    🔗 Share
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Specs */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16">
          <h2 className="text-2xl font-black mb-6">Full Specifications</h2>
          <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {specs.map((spec, i) => (
                <div key={spec.label} className={`flex justify-between items-center px-6 py-4 ${
                  i < specs.length - 1 ? "border-b border-gray-50" : ""
                } ${i % 2 === 0 && i < specs.length - 1 ? "md:border-r" : ""}`}>
                  <span className="text-sm text-gray-400 font-medium">{spec.label}</span>
                  <span className="text-sm font-bold">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16">
          <h2 className="text-2xl font-black mb-6">Key Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {car.features.map((feature, i) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-3 bg-white rounded-2xl p-4 border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all"
              >
                <div className="w-9 h-9 bg-[#1a73e8]/10 rounded-xl flex items-center justify-center text-[#1a73e8] shrink-0 font-bold text-sm">
                  ✓
                </div>
                <span className="text-sm font-semibold">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Related */}
        {related.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16 mb-10">
            <h2 className="text-2xl font-black mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((r, i) => (
                <motion.div key={r.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                  <Link href={`/cars/${r.id}`} className="group block">
                    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1 duration-300">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image src={r.image} alt={`${r.brand} ${r.name}`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 640px) 100vw, 25vw" />
                      </div>
                      <div className="p-4">
                        <p className="text-xs font-bold text-[#1a73e8] uppercase">{r.brand}</p>
                        <p className="text-sm font-bold mt-0.5 truncate group-hover:text-[#1a73e8] transition-colors">{r.name}</p>
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-sm font-black">{formatPrice(r.price)}</p>
                          <span className="text-xs text-gray-400">⭐ {r.rating}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Contact Modal */}
      <AnimatePresence>
        {showContact && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center" onClick={() => setShowContact(false)}>
            <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-t-3xl sm:rounded-3xl p-8 w-full sm:max-w-md">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black">Contact Seller</h3>
                <button onClick={() => setShowContact(false)} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 cursor-pointer text-gray-500 text-lg">&times;</button>
              </div>
              <div className="flex flex-col gap-3">
                {[
                  { icon: "📞", label: "Phone Call", desc: "Call dealer directly", href: "tel:+15551234567", bg: "bg-blue-50 hover:bg-blue-100" },
                  { icon: "💬", label: "WhatsApp", desc: "Message on WhatsApp", href: `https://wa.me/15551234567?text=${encodeURIComponent(`Hi, I'm interested in the ${car.year} ${car.brand} ${car.name}`)}`, bg: "bg-green-50 hover:bg-green-100" },
                  { icon: "📧", label: "Email", desc: "Send an inquiry", href: `mailto:sales@carmarket.com?subject=${encodeURIComponent(`Inquiry: ${car.year} ${car.brand} ${car.name}`)}`, bg: "bg-orange-50 hover:bg-orange-100" },
                ].map((opt) => (
                  <a key={opt.label} href={opt.href} target={opt.href.startsWith("https") ? "_blank" : undefined} className={`flex items-center gap-4 rounded-2xl p-4 transition-colors ${opt.bg}`}>
                    <span className="text-2xl">{opt.icon}</span>
                    <div>
                      <span className="font-bold text-sm block">{opt.label}</span>
                      <span className="text-xs text-gray-400">{opt.desc}</span>
                    </div>
                  </a>
                ))}
                <button onClick={() => { setShowContact(false); alert("Chat feature coming soon!"); }} className="flex items-center gap-4 bg-red-50 hover:bg-red-100 rounded-2xl p-4 transition-colors cursor-pointer text-left">
                  <span className="text-2xl">💭</span>
                  <div>
                    <span className="font-bold text-sm block">In-App Chat</span>
                    <span className="text-xs text-gray-400">Coming soon</span>
                  </div>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBooking && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center" onClick={() => setShowBooking(false)}>
            <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-t-3xl sm:rounded-3xl p-8 w-full sm:max-w-md">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black">Book Test Drive</h3>
                <button onClick={() => setShowBooking(false)} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 cursor-pointer text-gray-500 text-lg">&times;</button>
              </div>
              <div className="flex items-center gap-4 bg-[#f5f6f8] rounded-2xl p-4 mb-6">
                <div className="relative w-20 h-14 rounded-xl overflow-hidden shrink-0">
                  <Image src={car.image} alt="" fill className="object-cover" sizes="80px" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#1a73e8] uppercase">{car.brand}</p>
                  <p className="font-bold">{car.name}</p>
                  <p className="text-sm font-black">{formatPrice(car.price)}</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => { setShowBooking(false); alert(`Test drive scheduled for the ${car.year} ${car.brand} ${car.name}! We'll contact you shortly.`); }}
                  className="bg-[#1a73e8] text-white font-bold py-4 rounded-2xl hover:bg-[#1557b0] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  🚗 Schedule Test Drive
                </button>
                <button
                  onClick={() => { setShowBooking(false); alert(`Reservation confirmed for the ${car.year} ${car.brand} ${car.name}!`); }}
                  className="bg-[#4caf50] text-white font-bold py-4 rounded-2xl hover:bg-[#388e3c] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  ✅ Reserve This Car
                </button>
                <button
                  onClick={() => { setShowBooking(false); setShowContact(true); }}
                  className="border-2 border-[#1a73e8] text-[#1a73e8] font-bold py-4 rounded-2xl hover:bg-blue-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  💬 Contact Seller Instead
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
