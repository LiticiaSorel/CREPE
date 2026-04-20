'use client';

import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <span className="text-2xl md:text-3xl font-bold text-white drop-shadow-md">
              🍰 Nos Délices Camerounais
            </span>
          </Link>
          
          <div className="hidden md:flex gap-8 items-center">
            <Link href="/services" className="text-white font-semibold hover:text-yellow-100 transition-colors duration-300">
              Produits
            </Link>
            <Link href="/about" className="text-white font-semibold hover:text-yellow-100 transition-colors duration-300">
              À Propos
            </Link>
            <Link href="/contact" className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-2 rounded-full transition-colors duration-300 shadow-md">
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <input type="checkbox" id="mobile-menu-toggle" className="hidden peer" />
            <label htmlFor="mobile-menu-toggle" className="text-white cursor-pointer text-2xl">
              ☰
            </label>
            <div className="hidden peer-checked:flex peer-checked:flex-col peer-checked:absolute peer-checked:top-16 peer-checked:left-0 peer-checked:right-0 peer-checked:bg-orange-500 peer-checked:shadow-lg peer-checked:gap-4 peer-checked:p-4">
              <Link href="/services" className="text-white font-semibold hover:text-yellow-100">
                Produits
              </Link>
              <Link href="/about" className="text-white font-semibold hover:text-yellow-100">
                À Propos
              </Link>
              <Link href="/contact" className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-2 rounded-full text-center">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}