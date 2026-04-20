'use client';

export default function Contact() {
  const contactMethods = [
    {
      icon: '📧',
      name: 'Email',
      description: 'Pour les commandes et demandes',
      contact: 'contact@nosdelices.cm',
      href: 'mailto:contact@nosdelices.cm',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: '📱',
      name: 'Téléphone',
      description: 'Appelez-nous directement',
      contact: '+237 6 75 45 67 89',
      href: 'tel:+237675456789',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: '💬',
      name: 'WhatsApp',
      description: 'Messagerie instantanée',
      contact: '+237 6 75 45 67 89',
      href: 'https://wa.me/237675456789',
      color: 'from-green-400 to-green-600',
    },
    {
      icon: '📍',
      name: 'Visite Nous',
      description: 'Venez déguster nos produits',
      contact: 'Yaoundé & Douala',
      href: '#',
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <main className="min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-down">
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
            Contactez-nous 💌
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Nous sommes heureux de vous aider. Choisissez le moyen de communication qui vous convient le mieux pour commander nos délices camerounais.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {contactMethods.map((method, idx) => (
            <a
              key={idx}
              href={method.href}
              className={`group bg-gradient-to-br ${method.color} rounded-2xl p-8 text-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 active:scale-95 animate-fade-in-up cursor-pointer`}
              style={{ animationDelay: `${idx * 0.1}s` }}
              target={method.name === 'WhatsApp' ? '_blank' : undefined}
              rel={method.name === 'WhatsApp' ? 'noopener noreferrer' : undefined}
            >
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {method.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2">{method.name}</h3>
              <p className="text-sm opacity-90 mb-4">{method.description}</p>
              <p className="text-lg font-semibold">{method.contact}</p>
            </a>
          ))}
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-16 animate-fade-in-up">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Envoyez-nous un Message ✍️</h2>
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Nom Complet</label>
              <input
                type="text"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors duration-300"
                placeholder="Votre nom"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors duration-300"
                placeholder="Votre email"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Sujet</label>
              <input
                type="text"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors duration-300"
                placeholder="Sujet de votre message (ex: Commande, Demande spéciale)"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Message</label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors duration-300 resize-none"
                placeholder="Votre message..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-bold py-4 rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg text-lg"
            >
              Envoyer le Message 🚀
            </button>
          </form>
        </div>

        {/* Location Section */}
        <div className="bg-gradient-to-r from-orange-100 to-pink-100 rounded-3xl p-8 md:p-12 text-center animate-bounce-slow">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">📍 Nos Adresses Camerounaises</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-xl font-bold text-orange-600 mb-3">📍 Yaoundé</h3>
              <p className="text-gray-700 mb-2">
                Centre-Ville, Avenue Kennedy<br />
                Yaoundé, Cameroun
              </p>
              <p className="text-gray-600 text-sm">
                Lun-Ven: 8h-18h | Sam: 10h-17h | Dim: Fermé
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-xl font-bold text-pink-600 mb-3">📍 Douala</h3>
              <p className="text-gray-700 mb-2">
                Bonanjo, Boulevard de la Liberté<br />
                Douala, Cameroun
              </p>
              <p className="text-gray-600 text-sm">
                Lun-Ven: 8h-19h | Sam: 10h-18h | Dim: Fermé
              </p>
            </div>
          </div>
          <button className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg">
            Nous Trouver sur Google Maps 🗺️
          </button>
        </div>
      </div>
    </main>
  )
}