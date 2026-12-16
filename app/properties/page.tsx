"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { allProperties } from "./data";

export default function PropertiesPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filter, setFilter] = useState<"All" | "Bungalow" | "Duplex" | "Flat">("All");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredProperties =
    filter === "All"
      ? allProperties
      : allProperties.filter((p) => p.category === filter);

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 z-50 flex w-full items-center justify-between px-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "bg-white py-3 shadow-[0_2px_20px_rgba(0,0,0,0.08)]"
            : "bg-transparent py-5"
        }`}
      >
        <Link href="/" className="flex items-center shrink-0">
          <div
            className={`relative transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled ? "h-10 w-[145px]" : "h-12 w-[174px]"
            }`}
          >
            <Image
              src={scrolled ? "/logoblack.png" : "/logowhite.png"}
              alt="JK Murgan Estate"
              fill
              sizes="200px"
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        <nav
          className={`hidden items-center gap-7 text-sm font-medium lg:flex transition-colors duration-500 ${
            scrolled ? "text-black" : "text-white"
          }`}
        >
          <Link href="/" className="hover:text-red-600 transition-colors">Home</Link>
          <Link href="#" className="hover:text-red-600 transition-colors">About Us</Link>
          <Link href="/properties" className="text-red-600 transition-colors">Properties</Link>
          <Link href="#" className="hover:text-red-600 transition-colors">Our Offices</Link>
          <Link href="#" className="hover:text-red-600 transition-colors">Blog</Link>
          <Link href="#" className="hover:text-red-600 transition-colors">Login</Link>
          <Link href="#" className="hover:text-red-600 transition-colors">Register</Link>
          <Link
            href="#"
            className="rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white shadow-md shadow-red-600/20 transition-all duration-300 hover:bg-red-700 active:scale-95"
          >
            Earn with us
          </Link>
        </nav>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
          className={`flex lg:hidden h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 active:scale-95 ${
            scrolled
              ? "bg-black text-white shadow-sm"
              : "bg-white/10 text-white backdrop-blur-md border border-white/15"
          }`}
        >
          <div className="flex flex-col items-center justify-center gap-1.5 w-5">
            <span className={`block h-0.5 w-full bg-current rounded-full transition-all duration-300 ${mobileMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-full bg-current rounded-full transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-full bg-current rounded-full transition-all duration-300 ${mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-black border-l border-white/10 p-6 pt-24 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-5 text-lg font-medium text-white">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">Home</Link>
          <Link href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">About Us</Link>
          <Link href="/properties" onClick={() => setMobileMenuOpen(false)} className="text-red-500">Properties</Link>
          <Link href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">Our Offices</Link>
          <Link href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">Blog</Link>
          <hr className="border-white/10 my-1" />
          <Link href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">Login</Link>
          <Link href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">Register</Link>
          <Link href="#" onClick={() => setMobileMenuOpen(false)} className="mt-2 rounded-xl bg-red-600 px-5 py-3 text-center font-semibold text-white shadow-lg shadow-red-600/30 hover:bg-red-700">
            Earn with us
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-b from-black via-black to-red-950 px-6 pb-16 pt-36 text-center">
        <h1 className="mb-3 text-4xl font-bold md:text-5xl">
          Our <span className="text-red-500">Properties</span>
        </h1>
        <p className="mx-auto max-w-xl text-gray-300">
          Explore smart homes, duplexes, bungalows, and flats across Abuja and Nigeria.
        </p>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-7xl px-6 pt-10">
        <div className="flex flex-wrap justify-center gap-3">
          {(["All", "Bungalow", "Duplex", "Flat"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                filter === cat
                  ? "bg-red-600 text-white shadow-md shadow-red-600/30"
                  : "bg-white/5 text-gray-300 border border-white/10 hover:border-red-500/50 hover:text-white"
              }`}
            >
              {cat === "All" ? "All Properties" : cat + "s"}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map((prop) => (
            <Link
              href={`/properties/${prop.id}`}
              key={prop.id}
              className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all duration-300 hover:border-red-500/50 hover:bg-white/[0.08] hover:-translate-y-1"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={prop.image}
                  alt={prop.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow-md">
                  Smart Home
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-black/70 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white">
                  {prop.sqm}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white">{prop.title}</h3>
                <p className="mt-1 text-sm text-gray-400">{prop.location}</p>
                <p className="mt-3 text-2xl font-bold text-red-500">{prop.price}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {prop.features.map((feature) => (
                    <span key={feature} className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-gray-300">
                      {feature}
                    </span>
                  ))}
                </div>
                <span className="mt-5 block w-full rounded-lg border border-red-600/60 py-2.5 text-center text-sm font-semibold text-red-500 transition-all duration-300 group-hover:bg-red-600 group-hover:text-white">
                  View Details
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        © 2026 JK Murgan Real Estate. All rights reserved.
      </footer>
    </main>
  );
}