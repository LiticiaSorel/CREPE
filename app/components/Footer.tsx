'use client';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">🍰 Nos Délices Camerounais</h3>
            <p className="text-gray-300">
              Découvrez nos délicieuses créations camerounaises artisanales, faites avec amour et des ingrédients authentiques du Cameroun.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Liens Rapides</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/services" className="hover:text-orange-400 transition">Produits</a></li>
              <li><a href="/about" className="hover:text-orange-400 transition">À Propos</a></li>
              <li><a href="/contact" className="hover:text-orange-400 transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Nous Contacter</h4>
            <p className="text-gray-300 mb-2">📧 contact@nosdelices.cm</p>
            <p className="text-gray-300 mb-2">📞 +237 6 75 45 67 89</p>
            <p className="text-gray-300">📍 Yaoundé & Douala, Cameroun</p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Nos Délices Camerounais. Tous droits réservés. 🍰✨</p>
        </div>
      </div>
    </footer>
  );
}