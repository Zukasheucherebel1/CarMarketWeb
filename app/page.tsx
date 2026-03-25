"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cars, categories, formatPrice, formatMileage, type Category } from "@/lib/cars";

type SortOption = "price-desc" | "price-asc" | "rating" | "hp" | "year";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("price-desc");
  const [hoveredCar, setHoveredCar] = useState<number | null>(null);

  const filtered = useMemo(() => {
    let result = cars.filter((car) => {
      const matchCategory = activeCategory === "All" || car.category === activeCategory;
      const matchSearch =
        !searchQuery ||
        car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });

    switch (sortBy) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "rating": result.sort((a, b) => b.rating - a.rating); break;
      case "hp": result.sort((a, b) => b.horsepower - a.horsepower); break;
      case "year": result.sort((a, b) => b.year - a.year); break;
    }
    return result;
  }, [activeCategory, searchQuery, sortBy]);

  const featuredCar = cars.reduce((best, car) => car.rating > best.rating ? car : best, cars[0]);
  const topRated = cars.filter(c => c.rating >= 4.8).slice(0, 3);

  return (
    <>
      {/* Hero with featured car */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0d1b2a] via-[#1b2838] to-[#0d1b2a] text-white">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#1a73e8] rounded-full blur-[120px] opacity-20" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-[#ff6b35] rounded-full blur-[150px] opacity-15" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1a73e8] rounded-full blur-[250px] opacity-[0.07]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-gray-300">{cars.length} Premium Vehicles Available</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.1] tracking-tight">
                Find Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#1a73e8] to-[#4dabf7]">Dream Car</span>
              </h1>
              <p className="mt-6 text-lg text-gray-400 leading-relaxed max-w-lg">
                Browse premium vehicles from top brands. Compare specs, book test drives, and drive away in style.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#inventory" className="group inline-flex items-center gap-2 bg-[#1a73e8] text-white font-bold px-8 py-4 rounded-2xl hover:bg-[#1557b0] transition-all shadow-xl shadow-blue-600/25 hover:shadow-blue-600/40 hover:scale-[1.02]">
                  Browse Inventory
                  <svg className="group-hover:translate-x-1 transition-transform" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                </a>
                <a href="#categories" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/20 transition-all">
                  View Categories
                </a>
              </div>

              {/* Stats inline */}
              <div className="mt-12 flex gap-8">
                {[
                  { value: "12+", label: "Cars" },
                  { value: "10", label: "Brands" },
                  { value: "4.8", label: "Rating" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-black">{s.value}</div>
                    <div className="text-xs text-gray-500 font-medium mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Featured car showcase */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
              <Link href={`/cars/${featuredCar.id}`} className="group block">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-black/40">
                  <Image src={featuredCar.image} alt={featuredCar.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 1024px) 100vw, 50vw" priority />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-[#ff6b35] text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-white rounded-full" /> FEATURED
                    </span>
                    <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full">
                      {featuredCar.category}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xs font-bold text-white/60 uppercase tracking-widest">{featuredCar.brand}</p>
                    <h3 className="text-2xl font-black text-white mt-1">{featuredCar.name}</h3>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xl font-black text-white">{formatPrice(featuredCar.price)}</span>
                      <div className="flex items-center gap-3 text-white/70 text-sm">
                        <span>⭐ {featuredCar.rating}</span>
                        <span>{featuredCar.horsepower} HP</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Top rated strip */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-8 overflow-x-auto scrollbar-none">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">Top Rated</span>
            {topRated.map((car) => (
              <Link key={car.id} href={`/cars/${car.id}`} className="flex items-center gap-3 shrink-0 group">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden">
                  <Image src={car.image} alt="" fill className="object-cover" sizes="48px" />
                </div>
                <div>
                  <p className="text-sm font-bold group-hover:text-[#1a73e8] transition-colors">{car.brand} {car.name}</p>
                  <p className="text-xs text-gray-400">⭐ {car.rating} &middot; {formatPrice(car.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-black mb-2">Browse by Category</h2>
          <p className="text-gray-500 mb-10">Find exactly what you&apos;re looking for</p>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {(["Sedan", "SUV", "Truck", "Sports", "Luxury", "Electric"] as const).map((cat, i) => {
            const icons: Record<string, string> = { Sedan: "🚗", SUV: "🚙", Truck: "🛻", Sports: "🏎️", Luxury: "✨", Electric: "⚡" };
            const count = cars.filter((c) => c.category === cat).length;
            const isActive = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => { setActiveCategory(isActive ? "All" : cat); document.getElementById("inventory")?.scrollIntoView({ behavior: "smooth" }); }}
                className={`rounded-2xl p-6 text-center transition-all cursor-pointer group border ${
                  isActive
                    ? "bg-[#1a73e8] text-white border-[#1a73e8] shadow-xl shadow-blue-500/20 scale-[1.02]"
                    : "bg-white border-gray-100 hover:shadow-xl hover:-translate-y-1"
                }`}
              >
                <div className="text-3xl mb-3">{icons[cat]}</div>
                <div className={`font-bold text-sm transition-colors ${isActive ? "text-white" : "group-hover:text-[#1a73e8]"}`}>{cat}</div>
                <div className={`text-xs mt-1 ${isActive ? "text-white/70" : "text-gray-400"}`}>{count} cars</div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Inventory */}
      <section id="inventory" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10">
              <div>
                <h2 className="text-3xl font-black mb-2">Our Inventory</h2>
                <p className="text-gray-500">Handpicked premium vehicles for you</p>
              </div>
              <p className="text-sm text-gray-400 font-medium mt-2 sm:mt-0">{filtered.length} vehicles found</p>
            </div>
          </motion.div>

          {/* Filters */}
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                <input
                  type="text"
                  placeholder="Search by name or brand..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#f5f6f8] border border-transparent text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#1a73e8] focus:border-transparent transition-all"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-5 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                      activeCategory === cat
                        ? "bg-[#1a73e8] text-white shadow-lg shadow-blue-500/20"
                        : "bg-[#f5f6f8] text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            {/* Sort */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-1">Sort:</span>
              {([
                { key: "price-desc" as SortOption, label: "Expensive" },
                { key: "price-asc" as SortOption, label: "Cheapest" },
                { key: "rating" as SortOption, label: "Top Rated" },
                { key: "hp" as SortOption, label: "Power" },
                { key: "year" as SortOption, label: "Newest" },
              ]).map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setSortBy(key)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    sortBy === key
                      ? "bg-[#0d1b2a] text-white"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((car, i) => (
                <motion.div
                  key={car.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                  onMouseEnter={() => setHoveredCar(car.id)}
                  onMouseLeave={() => setHoveredCar(null)}
                >
                  <Link href={`/cars/${car.id}`} className="group block">
                    <div className="bg-[#f5f6f8] rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 border border-gray-100/80">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={car.image}
                          alt={`${car.brand} ${car.name}`}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute top-4 left-4 flex gap-2">
                          <span className="bg-white/90 backdrop-blur-sm text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">{car.category}</span>
                        </div>
                        <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/40 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
                          ⭐ {car.rating}
                        </div>
                        {/* Quick info overlay on hover */}
                        <div className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent transition-all duration-300 ${hoveredCar === car.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}>
                          <div className="flex gap-3 text-white text-xs font-medium">
                            <span>{formatMileage(car.mileage)}</span>
                            <span>&middot;</span>
                            <span>{car.color}</span>
                            <span>&middot;</span>
                            <span>{car.location.split(",")[0]}</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="text-xs font-bold text-[#1a73e8] uppercase tracking-wider">{car.brand}</p>
                            <h3 className="text-lg font-extrabold mt-0.5 group-hover:text-[#1a73e8] transition-colors">{car.name}</h3>
                          </div>
                          <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-lg">{car.year}</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
                          <span className="flex items-center gap-1 bg-gray-100 px-2.5 py-1 rounded-lg">⚡ {car.horsepower} HP</span>
                          <span className="flex items-center gap-1 bg-gray-100 px-2.5 py-1 rounded-lg">⛽ {car.fuelType}</span>
                          <span className="flex items-center gap-1 bg-gray-100 px-2.5 py-1 rounded-lg">⚙️ {car.transmission}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xl font-black">{formatPrice(car.price)}</span>
                          <span className="text-[#1a73e8] text-sm font-bold group-hover:translate-x-1.5 transition-transform duration-300 flex items-center gap-1">
                            Details
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2">No cars found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
              <button onClick={() => { setActiveCategory("All"); setSearchQuery(""); }} className="bg-[#1a73e8] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#1557b0] cursor-pointer transition-colors">
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-black mb-2 text-center">What Our Customers Say</h2>
          <p className="text-gray-500 text-center mb-12">Real stories from happy car owners</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Alex M.", role: "Tesla Model S Owner", text: "Found my dream Tesla in minutes. The comparison tool helped me decide between models instantly.", rating: 5 },
            { name: "Sarah K.", role: "BMW M4 Owner", text: "Incredible selection and the test drive booking was seamless. Drove away in my M4 within a week!", rating: 5 },
            { name: "James R.", role: "Porsche 911 Owner", text: "The detailed specs and high-quality photos made it easy to find exactly what I was looking for.", rating: 5 },
          ].map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-yellow-400">⭐</span>
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#1a73e8] to-[#4dabf7] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: "🛡️", label: "Verified Sellers", desc: "Every dealer is verified" },
              { icon: "🔍", label: "Vehicle Inspection", desc: "150-point check" },
              { icon: "💰", label: "Best Price", desc: "Market-competitive pricing" },
              { icon: "🚗", label: "Free Test Drive", desc: "Book online in seconds" },
            ].map((b) => (
              <div key={b.label} className="flex flex-col items-center">
                <span className="text-3xl mb-3">{b.icon}</span>
                <p className="font-bold text-sm">{b.label}</p>
                <p className="text-xs text-gray-400 mt-1">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-br from-[#0d1b2a] to-[#1b2838] rounded-3xl p-10 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#1a73e8] rounded-full blur-[200px] opacity-20" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#ff6b35] rounded-full blur-[150px] opacity-10" />
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative z-10 max-w-xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6">
              <span className="text-sm font-medium text-gray-300">Join 10,000+ happy customers</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4">Ready to Find Your Dream Car?</h2>
            <p className="text-gray-400 mb-8">Start browsing our curated collection of premium vehicles today.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#inventory" className="group inline-flex items-center gap-2 bg-[#1a73e8] text-white font-bold px-8 py-4 rounded-2xl hover:bg-[#1557b0] transition-all shadow-xl shadow-blue-600/30">
                Start Browsing
                <svg className="group-hover:translate-x-1 transition-transform" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
              </a>
              <a href="mailto:sales@carmarket.com" className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/20 transition-all">
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
