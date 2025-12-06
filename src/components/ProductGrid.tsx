import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  seller: string;
  rating: number;
  location: string;
  condition: string;
}

const ProductGrid: React.FC = () => {
  const products: Product[] = [
    {
      id: 1,
      title: 'Collection vintage rare années 80',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
      seller: 'MarieDupont',
      rating: 4.8,
      location: 'Paris',
      condition: 'Excellent état',
    },
    {
      id: 2,
      title: 'Équipement professionnel spécialisé',
      price: 249.99,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      seller: 'ProTech',
      rating: 4.9,
      location: 'Lyon',
      condition: 'Neuf',
    },
    {
      id: 3,
      title: 'Accessoire unique et authentique',
      price: 45.50,
      image: 'https://images.unsplash.com/photo-1445205170230-053b73816037?w=800&h=600&fit=crop',
      seller: 'CollectorShop',
      rating: 4.7,
      location: 'Marseille',
      condition: 'Très bon état',
    },
    {
      id: 4,
      title: 'Produit de niche premium',
      price: 179.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop',
      seller: 'PremiumStore',
      rating: 5.0,
      location: 'Toulouse',
      condition: 'Neuf',
    },
    {
      id: 5,
      title: 'Collection limitée édition spéciale',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e4?w=800&h=600&fit=crop',
      seller: 'LimitedEd',
      rating: 4.6,
      location: 'Bordeaux',
      condition: 'Excellent état',
    },
    {
      id: 6,
      title: 'Article rare et recherché',
      price: 299.99,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
      seller: 'RareFind',
      rating: 4.9,
      location: 'Nice',
      condition: 'Neuf',
    },
    {
      id: 7,
      title: 'Produit authentique vintage',
      price: 75.00,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      seller: 'VintageCo',
      rating: 4.5,
      location: 'Nantes',
      condition: 'Bon état',
    },
    {
      id: 8,
      title: 'Équipement professionnel haut de gamme',
      price: 399.99,
      image: 'https://images.unsplash.com/photo-1445205170230-053b73816037?w=800&h=600&fit=crop',
      seller: 'ProEquipment',
      rating: 4.8,
      location: 'Strasbourg',
      condition: 'Neuf',
    },
  ];

  return (
    <section id="decouvrir" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Produits populaires
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez une sélection de produits de qualité dans notre marketplace
          </p>
        </motion.div>

        <div className="mb-8 flex flex-wrap justify-center gap-2 sm:gap-4 px-4">
          {['Tous', 'Neuf', 'Excellent état', 'Très bon état', 'Bon état'].map(
            (filter, index) => (
              <motion.button
                key={filter}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 sm:px-6 py-2 text-sm sm:text-base rounded-full font-medium transition-all ${
                  index === 0
                    ? 'bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter}
              </motion.button>
            )
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all"
          >
            Voir tous les produits
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;
