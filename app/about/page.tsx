'use client';

export default function About() {
  return (
    <main className="min-h-screen py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20 animate-fade-in-up">
          <div className="md:w-1/3 text-center">
            <div className="text-9xl animate-bounce-slow">🍰</div>
          </div>
          <div className="md:w-2/3">
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Nos Délices Camerounais
            </h1>
            <p className="text-lg text-gray-600">
              Une passion camerounaise pour la pâtisserie artisanale authentique.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-3xl p-8 md:p-12 mb-12 animate-fade-in-down">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Notre Histoire 📖</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Bienvenue dans l&apos;univers de nos délices camerounais ! Fondée à Yaoundé, notre pâtisserie artisanale allie traditions camerounaises et techniques modernes. Depuis nos débuts, nous avons perfectionné l&apos;art de créer des pâtisseries exquises en utilisant les meilleurs fruits et ingrédients du Cameroun.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Aujourd&apos;hui, nous sommes fiers de servir la région de Yaoundé, Douala et toutes les grandes villes avec nos créations authentiques. Chaque gâteau, chaque crêpe est préparé avec l&apos;amour pour la cuisine camerounaise et le respect de nos traditions culinaires.
          </p>
        </div>

        {/* Values Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 gradient-text">Nos Valeurs ✨</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🌍',
                title: 'Camerounais & Fier',
                description: 'Nous célébrons les saveurs authentiques du Cameroun dans chaque création.',
              },
              {
                icon: '💖',
                title: 'Passion & Tradition',
                description: 'Chaque produit est préparé avec amour et respect pour nos traditions culinaires.',
              },
              {
                icon: '🎯',
                title: 'Innovation Locale',
                description: 'Nous fusionnons tradition et modernité pour créer des saveurs uniques.',
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.2}s` }}
              >
                <div className="text-6xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Specialities Section */}
        <div className="bg-gradient-to-r from-pink-100 to-orange-100 rounded-3xl p-8 md:p-12 mb-12 animate-fade-in-left">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Nos Spécialités Camerounaises 🌟</h2>
          <ul className="space-y-4 text-lg text-gray-700">
            <li className="flex items-center gap-3">
              <span className="text-2xl">🥐</span> <span>Crêpes camerounaises aux fruits tropicaux frais (banane, papaye, mangue)</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-2xl">🎂</span> <span>Gâteaux personnalisés pour vos occasions spéciales camerounaises</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-2xl">🍪</span> <span>Beignets traditionnels camerounais avec saveurs locales</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-2xl">🍯</span> <span>Desserts enrichis de miel et épices camerounaises authentiques</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-2xl">🥜</span> <span>Pâtisseries avec arachides et amandes caramélisées</span>
            </li>
          </ul>
        </div>

        {/* Contact CTA */}
        <div className="text-center bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-3xl p-12 animate-bounce-slow">
          <h2 className="text-3xl font-bold mb-4">Prêt à Goûter l&apos;Essence du Cameroun ? 🎉</h2>
          <p className="text-lg mb-8">Découvrez nos pâtisseries camerounaises authentiques et commandez maintenant !</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/services"
              className="bg-white hover:bg-gray-100 text-pink-600 font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              Voir nos Produits
            </a>
            <a
              href="/contact"
              className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 border-2 border-white"
            >
              Nous Contacter
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}