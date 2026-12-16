"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { getPropertyById } from "../data";

function PropertyDetailContent() {
  const params = useParams();
  const id = Number(params.id);
  const property = getPropertyById(id);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!property) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white px-6 text-center">
        <h1 className="text-3xl font-bold mb-4">Property Not Found</h1>
        <p className="text-gray-400 mb-8">The property you are looking for does not exist.</p>
        <Link href="/properties" className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700">
          Back to Properties
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 z-50 flex w-full items-center justify-between px-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "bg-white py-3 shadow-[0_2px_20px_rgba(0,0,0,0.08)]" : "bg-transparent py-5"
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
      </header>

      {/* Content */}
      <section className="mx-auto max-w-6xl px-6 pt-32 pb-20">
        <Link href="/properties" className="inline-flex items-center text-sm text-gray-400 hover:text-red-500 transition-colors mb-6">
          ← Back to Properties
        </Link>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <div className="relative h-80 md:h-[450px] w-full">
            <Image
              src={property.image}
              alt={property.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow-md">
              Smart Home
            </span>
            <span className="absolute right-4 top-4 rounded-full bg-black/70 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white">
              {property.sqm}
            </span>
          </div>

          <div className="p-6 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <h1 className="text-2xl md:text-4xl font-bold text-white">{property.title}</h1>
                <p className="mt-2 text-gray-400">{property.location}</p>
              </div>
              <p className="text-3xl md:text-4xl font-bold text-red-500">{property.price}</p>
            </div>

            <div className="grid grid-cols-3 gap-4 py-6 border-b border-white/10 text-center">
              <div className="rounded-xl bg-white/5 p-4 border border-white/10">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Bedrooms</p>
                <p className="mt-1 text-xl font-bold text-white">{property.beds}</p>
              </div>
              <div className="rounded-xl bg-white/5 p-4 border border-white/10">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Bathrooms</p>
                <p className="mt-1 text-xl font-bold text-white">{property.baths}</p>
              </div>
              <div className="rounded-xl bg-white/5 p-4 border border-white/10">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Area</p>
                <p className="mt-1 text-xl font-bold text-white">{property.sqm}</p>
              </div>
            </div>

            <div className="py-6 border-b border-white/10">
              <h2 className="text-lg font-semibold mb-3">Description</h2>
              <p className="text-gray-300 leading-relaxed">{property.description}</p>
            </div>

            <div className="py-6 border-b border-white/10">
              <h2 className="text-lg font-semibold mb-3">Smart Home Features</h2>
              <div className="flex flex-wrap gap-2">
                {property.features.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-md bg-red-600/20 border border-red-500/30 px-3 py-1.5 text-sm font-medium text-red-400"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#"
                className="flex-1 rounded-xl bg-red-600 py-3.5 text-center font-semibold text-white shadow-lg shadow-red-600/30 transition-all duration-300 hover:bg-red-700 active:scale-[0.98]"
              >
                Book Inspection
              </a>
              <a
                href="#"
                className="flex-1 rounded-xl border border-white/20 py-3.5 text-center font-semibold text-white transition-all duration-300 hover:bg-white/10"
              >
                Contact Agent
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        © 2026 JK Murgan Real Estate. All rights reserved.
      </footer>
    </main>
  );
}

export default function PropertyDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-black text-white">
          Loading property...
        </div>
      }
    >
      <PropertyDetailContent />
    </Suspense>
  );
}