'use client';

import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Services() {
  return (
    <main className="min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-down">
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
            Nos Produits Camerounais ✨
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Découvrez notre collection complète de produits artisanaux du Cameroun. Du sucré au savoureux, des saveurs classiques à l&apos;original, trouvez votre délice camerounais parfait.
          </p>
        </div>

        {/* Filter Section */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap animate-fade-in-up">
          {['Tous', 'Crêpes', 'Gâteaux', 'Tartes', 'Pâtisseries'].map((filter) => (
            <button
              key={filter}
              className="px-6 py-2 rounded-full font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                background: filter === 'Tous' ? 'linear-gradient(135deg, #F97316 0%, #EC4899 100%)' : '#fff',
                color: filter === 'Tous' ? '#fff' : '#000',
                border: filter === 'Tous' ? 'none' : '2px solid #F97316',
              }}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-orange-100 to-pink-100 rounded-3xl p-12 text-center animate-bounce-slow">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            Vous n&apos;avez pas trouvé ce que vous cherchiez ? 🤔
          </h2>
          <p className="text-gray-600 mb-6 text-lg">
            Contactez-nous pour des commandes spéciales ou des créations personnalisées camerounaises !
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-bold py-4 px-10 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
          >
            Demander Une Création Spéciale →
          </a>
        </div>
      </div>
    </main>
  )
}