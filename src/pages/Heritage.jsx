import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Heritage() {
  const [contentRef, contentInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-neutral-bg min-h-screen pt-24 pb-20">
      <motion.div
        ref={contentRef}
        initial="hidden"
        animate={contentInView ? "visible" : "hidden"}
        variants={fadeUpVariants}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6"
      >
        {/* Page Title */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-secondary mb-6">
            Digital Heritage
          </h1>
          <div className="w-32 h-1 bg-accent mx-auto"></div>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <div className="border-4 border-accent rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/800/1000?random=monument"
                alt="The Sacred Stone Monument"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative accent corner */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-l-4 border-t-4 border-accent rounded-tl-2xl"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-4 border-b-4 border-accent rounded-br-2xl"></div>
          </motion.div>

          {/* Story Section */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-heading font-semibold text-secondary">
              The Sacred Stone
            </h2>

            <blockquote className="border-l-4 border-accent pl-6 py-2 italic text-xl text-neutral-subtext">
              "A monument that has witnessed generations, standing as a
              testament to our enduring spirit."
            </blockquote>

            <div className="space-y-6 text-xl leading-relaxed text-neutral-text">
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

              <p>
                Today, the Sacred Stone serves not only as a historical landmark
                but as a gathering place for important village ceremonies and
                celebrations. It reminds us of our roots and inspires us to
                preserve our cultural heritage for future generations while
                embracing progress and innovation.
              </p>

              <p className="text-secondary font-medium">
                Every year, on the summer solstice, villagers gather around the
                stone to celebrate our heritage with traditional music, dance,
                and storytelling—a tradition that continues to strengthen our
                community bonds.
              </p>
            </div>
          </div>
        </div>

        {/* Additional Heritage Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={contentInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 bg-white rounded-2xl p-10 shadow-lg border-t-4 border-accent"
        >
          <h3 className="text-3xl font-heading font-semibold text-secondary mb-6 text-center">
            Cultural Significance
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-heading font-bold text-accent mb-3">
                300+
              </div>
              <p className="text-lg text-neutral-text">Years of History</p>
            </div>
            <div>
              <div className="text-5xl font-heading font-bold text-accent mb-3">
                12
              </div>
              <p className="text-lg text-neutral-text">Ancient Symbols</p>
            </div>
            <div>
              <div className="text-5xl font-heading font-bold text-accent mb-3">
                1000+
              </div>
              <p className="text-lg text-neutral-text">Annual Visitors</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
