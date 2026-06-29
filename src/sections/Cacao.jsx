import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Cacao() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="cacao" className="py-20 px-6 scroll-mt-20 bg-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-secondary mb-6">
            Cacao Zero Waste Initiative
          </h2>
          <p className="text-xl md:text-2xl text-neutral-subtext max-w-3xl mx-auto">
            Transforming cocoa waste into sustainable opportunities for our
            community
          </p>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16 rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1511381939415-e44015466834?w=1200&q=80"
            alt="Cacao Processing"
            loading="lazy"
            className="w-full h-80 md:h-96 object-cover"
          />
        </motion.div>

        {/* Problem & Solution Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Problem Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 md:p-10 shadow-2xl shadow-black/5"
          >
            <h3 className="text-2xl md:text-3xl font-heading font-semibold text-secondary mb-6">
              The Challenge
            </h3>
            <p className="text-lg leading-relaxed text-neutral-text mb-4">
              Cocoa farming has been a cornerstone of our village economy for
              generations. However, traditional processing methods generated
              significant waste—discarded pods, husks, and pulp that accumulated
              in our fields and contributed to environmental degradation.
            </p>
            <p className="text-lg leading-relaxed text-neutral-text">
              With over 500 tons of cocoa processed annually, we faced mounting
              challenges: waste disposal costs, soil contamination risks, and
              missed opportunities to create value from byproducts.
            </p>
          </motion.div>

          {/* Solution Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 md:p-10 shadow-2xl shadow-black/5"
          >
            <h3 className="text-2xl md:text-3xl font-heading font-semibold text-secondary mb-6">
              Our Solution
            </h3>
            <p className="text-lg leading-relaxed text-neutral-text mb-4">
              In 2020, we launched the Cacao Zero Waste Initiative, a
              community-driven program that transforms every part of the cocoa
              plant into valuable products. Nothing goes to waste.
            </p>
            <ul className="space-y-3 text-lg text-neutral-text">
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">✓</span>
                <span>Cocoa husks become organic fertilizer and mulch</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">✓</span>
                <span>Pulp is processed into natural beverages and preserves</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">✓</span>
                <span>Pods are repurposed as sustainable packaging material</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Impact Highlight Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#A8E6CF]/20 to-[#3B8B6E]/20 backdrop-blur-md border border-[#A8E6CF]/30 rounded-2xl p-8 md:p-12 shadow-2xl shadow-black/5 text-center"
        >
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-4">
            Environmental Impact
          </h3>
          <p className="text-xl md:text-2xl text-neutral-text mb-6">
            Since launching our initiative, we've successfully diverted
          </p>
          <div className="text-5xl md:text-6xl font-heading font-bold text-accent mb-2">
            95%
          </div>
          <p className="text-xl md:text-2xl text-neutral-subtext">
            of cocoa waste from landfills, while creating 40 new jobs and
            generating additional income for over 100 farming families.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
