import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Documentation() {
  const navigate = useNavigate();

  const images = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=600&q=80",
      alt: "Village landscape",
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80",
      alt: "Community gathering",
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&q=80",
      alt: "Traditional crafts",
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1502085671122-2d218cd434e6?w=600&q=80",
      alt: "Village architecture",
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80",
      alt: "Natural beauty",
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
      alt: "Scenic views",
    },
  ];

  return (
    <section id="documentation" className="py-20 px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-secondary mb-6">
            Visual Documentation
          </h2>
          <p className="text-xl md:text-2xl text-neutral-subtext max-w-3xl mx-auto">
            Capturing the essence of Tompak Village through moments in time
          </p>
        </motion.div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className="relative overflow-hidden rounded-2xl shadow-2xl shadow-black/10 bg-white/10 backdrop-blur-md border border-white/20"
            >
              <img
                src={image.url}
                alt={image.alt}
                loading="lazy"
                className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white text-lg font-medium">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Gallery Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <button
            onClick={() => navigate("/gallery")}
            className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-secondary px-8 py-4 rounded-full text-lg font-medium hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-2xl min-h-[48px] min-w-[160px]"
          >
            View Full Gallery
          </button>
        </motion.div>
      </div>
    </section>
  );
}
