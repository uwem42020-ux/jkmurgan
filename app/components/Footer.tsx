import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black text-gray-400">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand / Tagline */}
          <div>
            <h3 className="text-xl font-bold text-white">JK Murgan Estate</h3>
            <p className="mt-2 text-xs text-gray-500">
              (A subsidiary of JK Murgan Creative Hub LTD)
            </p>
            <p className="mt-4 text-sm leading-relaxed">
              Smart estate and real estate solutions in Abuja — built for modern living, security, and convenience.
            </p>
            <div className="mt-5 flex gap-4">
              <a href="#" aria-label="Facebook" className="hover:text-red-500 transition-colors">FB</a>
              <a href="#" aria-label="Instagram" className="hover:text-red-500 transition-colors">IG</a>
              <a href="#" aria-label="Twitter/X" className="hover:text-red-500 transition-colors">X</a>
              <a href="#" aria-label="LinkedIn" className="hover:text-red-500 transition-colors">IN</a>
              <a href="#" aria-label="WhatsApp" className="hover:text-red-500 transition-colors">WA</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/" className="hover:text-red-500 transition-colors">Home</Link></li>
              <li><Link href="/properties" className="hover:text-red-500 transition-colors">Properties</Link></li>
              <li><Link href="#" className="hover:text-red-500 transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-red-500 transition-colors">Our Offices</Link></li>
              <li><Link href="#" className="hover:text-red-500 transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="mailto:info@jkmurgan.com" className="hover:text-red-500 transition-colors">info@jkmurgan.com</a></li>
              <li><a href="https://jkmurgan.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors">jkmurgan.com</a></li>
              <li><a href="tel:08036772195" className="hover:text-red-500 transition-colors">08036772195</a></li>
              <li>Abuja, Nigeria</li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Address</h4>
            <p className="mt-4 text-sm leading-relaxed">
              D Pauli, Odili Cluster,<br />
              River Park Estate,<br />
              Abuja, Nigeria.
            </p>
            <div className="mt-5">
              <Link
                href="/properties"
                className="inline-block rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
              >
                View Properties
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-gray-500">
        © 2026 JK Murgan Estate. All rights reserved.
      </div>
    </footer>
  );
}