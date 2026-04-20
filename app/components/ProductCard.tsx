'use client';

export interface ProductCardProps {
  id: number;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
}

export default function ProductCard({
  name,
  category,
  price,
  description,
  image,
}: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
      {/* Image container */}
      <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-br from-yellow-100 to-orange-100">
        <div
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 bg-cover bg-center"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute top-4 right-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {price}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 md:p-6">
        <div className="text-xs md:text-sm text-orange-600 font-semibold uppercase tracking-wider mb-2">
          {category}
        </div>
        <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">
          {name}
        </h3>
        <p className="text-gray-600 text-sm md:text-base mb-4 line-clamp-2">
          {description}
        </p>

        <button className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold py-3 rounded-lg hover:from-orange-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 active:scale-95">
          Ajouter au Panier
        </button>
      </div>
    </div>
  );
}