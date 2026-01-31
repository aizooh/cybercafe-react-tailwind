import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionTitle from '../components/Shared/SectionTitle';

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Sample gallery images - replace with actual Mamicar images
  const galleryImages = [
    { id: 1, category: 'designs', alt: 'Logo Design Sample', src: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&auto=format&fit=crop' },
    { id: 2, category: 'designs', alt: 'Business Card Design', src: 'https://images.unsplash.com/photo-1635776062043-223faf322554?w=800&auto=format&fit=crop' },
    { id: 3, category: 'designs', alt: 'Poster Design', src: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop' },
    { id: 4, category: 'printing', alt: 'Printed Materials', src: 'https://images.unsplash.com/photo-1586232702178-f044c5f4d4b7?w=800&auto=format&fit=crop' },
    { id: 5, category: 'printing', alt: 'Branded Items', src: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&auto=format&fit=crop' },
    { id: 6, category: 'workspace', alt: 'Our Office Space', src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop' },
    { id: 7, category: 'workspace', alt: 'Design Workspace', src: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&auto=format&fit=crop' },
    { id: 8, category: 'designs', alt: 'Social Media Graphics', src: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&auto=format&fit=crop' },
    { id: 9, category: 'printing', alt: 'Print Shop', src: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&auto=format&fit=crop' },
  ];

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'designs', name: 'Graphic Designs' },
    { id: 'printing', name: 'Printing & Branding' },
    { id: 'workspace', name: 'Our Workspace' }
  ];

  const [activeCategory, setActiveCategory] = useState('all');

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    let newIndex;
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % filteredImages.length;
    } else {
      newIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    }
    setCurrentIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Our Gallery"
          subtitle="Quality in every Design, Every Print - See our work"
        />

        {/* Info Section */}
        <div className="max-w-3xl mx-auto text-center mb-12 bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-700 text-lg">
            Explore our portfolio of graphic designs, printed materials, and branded items. 
            From logos and posters to business cards and social media content - we design it all!
          </p>
          <p className="text-cafe-red font-semibold mt-4">
            Design. Print. Brand.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all shadow-md ${
                activeCategory === category.id
                  ? 'bg-cafe-red text-white scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 hover:scale-105'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="relative overflow-hidden rounded-lg shadow-md group cursor-pointer border-2 border-transparent hover:border-cafe-red"
              onClick={() => openLightbox(image, index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white font-semibold text-lg">
                  {image.alt}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No images found in this category.</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="max-w-3xl mx-auto text-center mt-16 bg-gradient-to-r from-cafe-red to-red-800 text-white p-8 rounded-lg">
          <h3 className="text-2xl font-bold mb-4">Like What You See?</h3>
          <p className="mb-6">
            Let's bring your creative vision to life! Contact us today for your graphic design, 
            printing, and branding needs.
          </p>
          <a 
            href="/contact" 
            className="inline-block bg-white text-cafe-red px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
          >
            Get Started
          </a>
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-cafe-red transition-colors"
            >
              <X size={32} />
            </button>

            <button
              onClick={() => navigateImage('prev')}
              className="absolute left-4 text-white hover:text-cafe-red transition-colors"
            >
              <ChevronLeft size={40} />
            </button>

            <button
              onClick={() => navigateImage('next')}
              className="absolute right-4 text-white hover:text-cafe-red transition-colors"
            >
              <ChevronRight size={40} />
            </button>

            <div className="max-w-4xl max-h-[80vh]">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 px-4 py-2 rounded-lg">
              <p className="text-white font-semibold">{selectedImage.alt}</p>
              <p className="text-gray-300 text-sm text-center">
                {currentIndex + 1} / {filteredImages.length}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryPage;