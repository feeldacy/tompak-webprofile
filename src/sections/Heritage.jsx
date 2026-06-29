import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Heritage() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="heritage" className="py-20 px-6 scroll-mt-20">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-secondary mb-4">
            Digital Heritage
          </h2>
          <div className="w-32 h-1 bg-accent mx-auto"></div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden shadow-2xl shadow-black/5">
              <img
                src="https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80"
                alt="The Sacred Stone Monument"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>

          {/* Story Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 md:p-10 shadow-2xl shadow-black/5"
          >
            <h3 className="text-3xl md:text-4xl font-heading font-semibold text-secondary mb-6">
              The Sacred Stone
            </h3>

            <blockquote className="border-l-4 border-accent pl-6 py-2 italic text-lg md:text-xl text-neutral-subtext mb-6">
              "A monument that has witnessed generations, standing as a
              testament to our enduring spirit."
            </blockquote>

            <div className="space-y-4 text-lg leading-relaxed text-neutral-text">
              <p>
                The Sacred Stone stands at the heart of Tompak Village, a
                weathered monument that has watched over our community for
                centuries. Carved from a single piece of granite by our
                ancestors, this remarkable structure bears intricate symbols
                that tell the story of our people's journey and values.
              </p>

              <p>
                According to village elders, the stone was erected in the early
                18th century to commemorate a great gathering of neighboring
                communities. The symbols etched into its surface represent
                unity, prosperity, and the harmonious relationship between
                humanity and nature.
              </p>

              <p className="text-secondary font-medium">
                Every year, on the summer solstice, villagers gather around the
                stone to celebrate our heritage with traditional music, dance,
                and storytelling—a tradition that continues to strengthen our
                community bonds.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
