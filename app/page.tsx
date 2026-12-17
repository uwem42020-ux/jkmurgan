"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { allProperties } from "./properties/data";
import Footer from "./components/Footer";

const banners = [
  "/images/banner-1.png",
  "/images/banner-2.png",
  "/images/banner-3.png",
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const featured = allProperties.slice(0, 3);

  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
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
          <Link href="/" className="relative group hover:text-red-600 transition-colors">
            Home
            <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="/about" className="relative group hover:text-red-600 transition-colors">
            About Us
            <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="/properties" className="relative group hover:text-red-600 transition-colors">
            Properties
            <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="#" className="relative group hover:text-red-600 transition-colors">
            Our Offices
            <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="#" className="relative group hover:text-red-600 transition-colors">
            Blog
            <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full" />
          </Link>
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
          <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">About Us</Link>
          <Link href="/properties" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">Properties</Link>
          <Link href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">Our Offices</Link>
          <Link href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">Blog</Link>
          <hr className="border-white/10 my-1" />
          <Link href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">Login</Link>
          <Link href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">Register</Link>
          <Link
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 rounded-xl bg-red-600 px-5 py-3 text-center font-semibold text-white shadow-lg shadow-red-600/30 hover:bg-red-700"
          >
            Earn with us
          </Link>
        </div>
      </div>

      {/* Hero Banner Slider */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden">
        {banners.map((banner, index) => (
          <div
            key={banner}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentBanner === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={banner}
              alt={`Banner ${index + 1}`}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
          </div>
        ))}

        <div className="relative z-10 flex h-full flex-col justify-center px-6 md:px-16 lg:px-24">
          <span className="mb-4 inline-block w-fit rounded-full border border-red-500/40 bg-red-600/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-red-400 backdrop-blur-sm">
            Smart Estate Living
          </span>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Find Your <span className="text-red-500">Smart Home</span> with JK Murgan Estate
          </h1>
          <p className="mt-6 max-w-xl text-lg text-gray-300">
            Modern smart homes, duplexes, and flats across Abuja — secure, convenient, and built for the future.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/properties"
              className="rounded-xl bg-red-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-red-600/30 transition-all duration-300 hover:bg-red-700 active:scale-95"
            >
              View Properties
            </Link>
            <Link
              href="/about"
              className="rounded-xl border border-white/30 bg-white/5 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10"
            >
              Learn About Us
            </Link>
          </div>
        </div>

        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBanner(index)}
              aria-label={`Go to banner ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-500 ${
                currentBanner === index ? "w-8 bg-red-500" : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Smart Stats Strip */}
      <section className="border-y border-white/10 bg-gradient-to-r from-red-950/40 via-black to-red-950/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {[
            { value: "16+", label: "Smart Properties" },
            { value: "4", label: "Prime Locations" },
            { value: "100%", label: "Smart Ready" },
            { value: "24/7", label: "Support & Security" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-red-500 md:text-4xl">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About / Square Design Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative">
            <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <Image
                src="/images/square.png"
                alt="JK Murgan Estate Smart Living"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-red-500">
              About JK Murgan Estate
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Building <span className="text-red-500">Smart</span> Homes for Modern Nigeria
            </h2>
            <p className="mt-5 leading-relaxed text-gray-300">
              We specialize in modern smart homes and real estate solutions across Abuja — integrating smart security, solar pre-wiring, automated controls, and energy-efficient designs into every property we deliver.
            </p>
            <p className="mt-4 text-xs text-gray-500">
              (A subsidiary of JK Murgan Creative Hub LTD)
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/properties"
                className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-700"
              >
                Browse Properties
              </Link>
              <Link
                href="/about"
                className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
              >
                More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:border-red-500/40">
            <span className="text-xs font-semibold uppercase tracking-widest text-red-500">Our Vision</span>
            <h3 className="mt-3 text-2xl font-bold text-white">
              To Be Nigeria&apos;s Leading <span className="text-red-500">Smart Estate</span> Developer
            </h3>
            <p className="mt-4 leading-relaxed text-gray-300">
              We envision a Nigeria where every family lives in a secure, connected, and energy-efficient home — powered by smart technology and built with integrity.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:border-red-500/40">
            <span className="text-xs font-semibold uppercase tracking-widest text-red-500">Our Mission</span>
            <h3 className="mt-3 text-2xl font-bold text-white">
              Deliver <span className="text-red-500">Modern, Secure</span> & Smart Homes
            </h3>
            <p className="mt-4 leading-relaxed text-gray-300">
              To provide quality, smart-ready properties across Abuja and beyond — combining innovation, affordability, and trusted legal backing for every client.
            </p>
          </div>
        </div>
      </section>

      {/* Drone View Section (Faded Background) */}
      <section className="relative overflow-hidden px-6 py-28">
        <div className="absolute inset-0">
          <Image
            src="/droneview.png"
            alt="Drone view of JK Murgan Estate"
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-red-500">
              Masterplanned Estates
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Experience Living From a <span className="text-red-500">Higher Perspective</span>
            </h2>
            <p className="mt-5 leading-relaxed text-gray-300">
              Our estates are thoughtfully masterplanned with wide access roads, green spaces, smart infrastructure, and secure perimeters — designed for modern families who value space, safety, and style.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/properties"
                className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-700"
              >
                Explore Estates
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Office Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-red-500">
              Our Office
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Visit Us in <span className="text-red-500">Abuja</span>
            </h2>
            <p className="mt-5 leading-relaxed text-gray-300">
              Our team is available to guide you through every step of your property journey — from inspection to documentation and smart-home setup.
            </p>
            <div className="mt-6 space-y-3 text-sm text-gray-300">
              <p><span className="font-semibold text-white">Address:</span> D Pauli, Odili Cluster, River Park Estate, Abuja, Nigeria</p>
              <p><span className="font-semibold text-white">Phone:</span> <a href="tel:08036772195" className="hover:text-red-500">08036772195</a></p>
              <p><span className="font-semibold text-white">Email:</span> <a href="mailto:info@jkmurgan.com" className="hover:text-red-500">info@jkmurgan.com</a></p>
              <p><span className="font-semibold text-white">Website:</span> <a href="https://jkmurgan.com" className="hover:text-red-500">jkmurgan.com</a></p>
            </div>
            <div className="mt-8">
              <a
                href="https://wa.me/2348036772195"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-700"
              >
                Book an Inspection
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <Image
              src="/office.png"
              alt="JK Murgan Estate Office in Abuja"
              width={1200}
              height={800}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section id="featured" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-red-500">
              Featured
            </span>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              Smart <span className="text-red-500">Properties</span>
            </h2>
          </div>
          <Link
            href="/properties"
            className="inline-block rounded-lg border border-red-600/60 px-6 py-2.5 text-sm font-semibold text-red-500 transition-colors hover:bg-red-600 hover:text-white"
          >
            View All Properties
          </Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((prop) => (
            <Link
              key={prop.id}
              href={`/properties/${prop.id}`}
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
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white">{prop.title}</h3>
                <p className="mt-1 text-sm text-gray-400">{prop.location}</p>
                <p className="mt-3 text-2xl font-bold text-red-500">{prop.price}</p>
                <span className="mt-4 block w-full rounded-lg border border-red-600/60 py-2.5 text-center text-sm font-semibold text-red-500 transition-all duration-300 group-hover:bg-red-600 group-hover:text-white">
                  View Property
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}