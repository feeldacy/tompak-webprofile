import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Gallery() {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    { id: 1, url: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=800&q=80", alt: "Village landscape", category: "Landscape" },
    { id: 2, url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80", alt: "Community gathering", category: "Community" },
    { id: 3, url: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&q=80", alt: "Traditional crafts", category: "Culture" },
    { id: 4, url: "https://images.unsplash.com/photo-1502085671122-2d218cd434e6?w=800&q=80", alt: "Village architecture", category: "Architecture" },
    { id: 5, url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80", alt: "Natural beauty", category: "Nature" },
    { id: 6, url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", alt: "Scenic views", category: "Landscape" },
    { id: 7, url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80", alt: "Forest paths", category: "Nature" },
    { id: 8, url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80", alt: "Sunset over village", category: "Landscape" },
    { id: 9, url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80", alt: "Morning mist", category: "Nature" },
    { id: 10, url: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&q=80", alt: "Mountain views", category: "Landscape" },
    { id: 11, url: "https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=800&q=80", alt: "Traditional ceremony", category: "Culture" },
    { id: 12, url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80", alt: "Village festivities", category: "Community" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#F0FBF7] to-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => navigate('/')}
          className="mb-8 flex items-center gap-2 text-secondary hover:text-accent transition-colors text-lg font-medium"
        >
          <span>←</span> Back to Home
        </motion.button>

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-secondary mb-6">
            Photo Gallery
          </h1>
          <p className="text-xl md:text-2xl text-neutral-subtext max-w-3xl mx-auto">
            A visual journey through the beauty and spirit of Tompak Village
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedImage(image)}
              className="relative overflow-hidden rounded-2xl shadow-2xl shadow-black/10 bg-white/10 backdrop-blur-md border border-white/20 cursor-pointer group"
            >
              <img
                src={image.url}
                alt={image.alt}
                loading="lazy"
                className="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-accent text-sm font-medium mb-1">{image.category}</span>
                <p className="text-white text-lg font-medium">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-pointer"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-5xl w-full cursor-default"
              >
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute -top-12 right-0 text-white text-4xl hover:text-accent transition-colors"
                >
                  ×
                </button>
                <img
                  src={selectedImage.url}
                  alt={selectedImage.alt}
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                <div className="mt-6 text-center">
                  <span className="text-accent text-lg font-medium">{selectedImage.category}</span>
                  <p className="text-white text-xl mt-2">{selectedImage.alt}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
