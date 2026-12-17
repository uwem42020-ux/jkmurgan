"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Footer from "../components/Footer";

export default function AboutPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
          <Link href="/about" className="text-red-600 transition-colors">About Us</Link>
          <Link href="/properties" className="hover:text-red-600 transition-colors">Properties</Link>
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
          <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-red-500">About Us</Link>
          <Link href="/properties" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500">Properties</Link>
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

      {/* Page Hero */}
      <section className="bg-gradient-to-b from-black via-black to-red-950 px-6 pb-16 pt-36 text-center">
        <h1 className="mb-3 text-4xl font-bold md:text-5xl">
          About <span className="text-red-500">JK Murgan Estate</span>
        </h1>
        <p className="mx-auto max-w-2xl text-gray-300">
          A subsidiary of JK Murgan Creative Hub LTD — delivering smart, secure, and modern real estate solutions across Abuja and Nigeria.
        </p>
      </section>

      {/* About Company + About Image */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <Image
              src="/images/about.png"
              alt="About JK Murgan Estate"
              width={1200}
              height={900}
              className="h-auto w-full object-cover"
            />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-red-500">
              Who We Are
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Building <span className="text-red-500">Smart Homes</span> for Modern Nigeria
            </h2>
            <p className="mt-5 leading-relaxed text-gray-300">
              JK Murgan Estate is a modern real estate company focused on smart homes, residential developments, and property solutions in Abuja and beyond. We combine contemporary architecture with intelligent living — smart security, solar readiness, automated controls, and energy-efficient designs.
            </p>
            <p className="mt-4 leading-relaxed text-gray-300">
              As a subsidiary of JK Murgan Creative Hub LTD, we bring creativity, innovation, and trust to every project we deliver.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Our Vision</p>
                <p className="mt-1 text-sm font-medium text-white">To be Nigeria&apos;s leading smart estate developer.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Our Mission</p>
                <p className="mt-1 text-sm font-medium text-white">Deliver modern, secure, and smart homes for every Nigerian family.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-red-500">
            Why Choose Us
          </span>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            Smart Estate, <span className="text-red-500">Smarter Living</span>
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          {[
            { title: "Smart Security", desc: "CCTV-ready, smart locks, and motion sensors built in." },
            { title: "Solar Ready", desc: "Pre-wired for solar power and inverter backup." },
            { title: "Prime Locations", desc: "Properties across Lugbe, Kyami, Kuje, Gwarinpa, and more." },
            { title: "Trusted Developer", desc: "Backed by JK Murgan Creative Hub LTD." },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-red-500/50 hover:bg-white/[0.08]"
            >
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Meet the Founder / CEO */}
      <section className="border-t border-white/10 bg-gradient-to-b from-black via-black to-red-950/40 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-red-500">
                Meet the Founder
              </span>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Joke <span className="text-red-500">Murgan</span>
              </h2>
              <p className="mt-3 text-sm font-medium text-gray-300">
                Wife • Lawyer • Serialpreneur • Fashion Designer
              </p>
              <p className="mt-5 leading-relaxed text-gray-300">
                Joke Murgan is a wife, lawyer, serial entrepreneur, and fashion designer with a passion for building businesses that elevate everyday life. She is the Founder of <strong>JK Murgan Perfumes</strong>, co-founder of <strong>Lashna Food</strong>, and leads the vision behind <strong>JK Murgan Creative Hub LTD</strong> and <strong>JK Murgan Estate</strong>.
              </p>
              <p className="mt-4 leading-relaxed text-gray-300">
                Her mission is simple: blend style, law, business, and technology to create smart, secure, and beautifully designed homes and products for modern Nigerians.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-md bg-white/10 px-3 py-1 text-xs text-gray-300">Lawyer</span>
                <span className="rounded-md bg-white/10 px-3 py-1 text-xs text-gray-300">Serialpreneur</span>
                <span className="rounded-md bg-white/10 px-3 py-1 text-xs text-gray-300">Fashion Designer</span>
                <span className="rounded-md bg-white/10 px-3 py-1 text-xs text-gray-300">Founder @jkmurgan_perfumes</span>
                <span className="rounded-md bg-white/10 px-3 py-1 text-xs text-gray-300">Lashna Food</span>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://www.instagram.com/jokemurgan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
                >
                  Follow on Instagram
                </a>
                <a
                  href="https://wa.me/2348036772195"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="order-1 md:order-2 flex justify-center">
              <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <Image
                  src="/images/ceo.png"
                  alt="Joke Murgan - Founder, JK Murgan Estate"
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}