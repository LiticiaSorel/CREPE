'use client';

import ProductCard from './components/ProductCard';
import { products } from './data/products';

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-400 via-yellow-300 to-orange-400 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-6xl animate-bounce-slow">🍰</div>
          <div className="absolute bottom-20 right-20 text-6xl animate-bounce-slow" style={{ animationDelay: '0.5s' }}>
            🧁
          </div>
          <div className="absolute top-40 right-10 text-5xl animate-bounce-slow" style={{ animationDelay: '1s' }}>
            🍪
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
                Bienvenue chez Nos Délices Camerounais 🍰
              </h1>
              <p className="text-lg md:text-xl mb-8 drop-shadow-md">
                Découvrez nos créations artisanales camerounaises préparées avec passion et des ingrédients authentiques du Cameroun.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/services"
                  className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg text-center"
                >
                  Voir les Produits
                </a>
                <a
                  href="/contact"
                  className="bg-white hover:bg-gray-100 text-orange-600 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg text-center"
                >
                  Nous Contacter
                </a>
              </div>
            </div>

            <div className="animate-fade-in-right hidden md:block">
              <div className="relative text-center">
                <div className="animate-pulse-scale text-9xl drop-shadow-2xl">
                  🍰
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 gradient-text">
              Nos Meilleurs Produits
            </h2>
            <p className="text-gray-600 text-lg">
              Découvrez notre sélection de produits vedettes préparés à Yaoundé et Douala
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product) => (
              <div key={product.id} className="animate-fade-in-up" style={{ animationDelay: `${product.id * 0.1}s` }}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="/services"
              className="inline-block bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
            >
              Voir Tous Les Produits ✨
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange-100 to-pink-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 gradient-text">
            Pourquoi Nous Choisir ?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '✨',
                title: 'Ingrédients Locaux',
                description: 'Produits du Cameroun sélectionnés avec soin et recettes authentiques',
              },
              {
                icon: '👨‍🍳',
                title: 'Artisanal Camerounais',
                description: 'Fabriqué artisanalement avec passion, dévouement et tradition',
              },
              {
                icon: '🚚',
                title: 'Livraison Rapide',
                description: 'Commandez aujourd&apos;hui, recevez demain frais et délicieux partout au Cameroun',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.2}s` }}
              >
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-pink-500 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Prêt à Savourer ? 🍴</h2>
          <p className="text-lg md:text-xl mb-8">
            Faites votre commande maintenant et savourez nos délicieuses créations camerounaises authentiques.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white hover:bg-gray-100 text-pink-600 font-bold py-4 px-12 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg text-lg"
          >
            Commander Maintenant ✉️
          </a>
        </div>
      </section>
    </main>
  );
}