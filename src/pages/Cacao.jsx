import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Cacao() {
  const [headerRef, headerInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const [contentRef, contentInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-neutral-bg min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Header */}
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          variants={fadeUpVariants}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-secondary mb-6">
            Cacao Zero Waste Initiative
          </h1>
          <p className="text-xl md:text-2xl text-neutral-subtext max-w-3xl mx-auto">
            Transforming cocoa waste into sustainable opportunities for our
            community
          </p>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={
            headerInView
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.95 }
          }
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20 rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src="https://picsum.photos/1200/500?random=cacao"
            alt="Cacao Processing"
            loading="lazy"
            className="w-full h-96 object-cover"
          />
        </motion.div>

        {/* Problem Section */}
        <motion.section
          ref={contentRef}
          initial="hidden"
          animate={contentInView ? "visible" : "hidden"}
          variants={fadeUpVariants}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="bg-white rounded-2xl p-10 md:p-12 shadow-lg">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-secondary mb-6">
              The Challenge
            </h2>
            <p className="text-xl leading-relaxed text-neutral-text mb-6">
              Cocoa farming has been a cornerstone of our village economy for
              generations. However, traditional processing methods generated
              significant waste—discarded pods, husks, and pulp that accumulated
              in our fields and contributed to environmental degradation.
            </p>
            <p className="text-xl leading-relaxed text-neutral-text">
              With over 500 tons of cocoa processed annually, we faced mounting
              challenges: waste disposal costs, soil contamination risks, and
              missed opportunities to create value from byproducts.
            </p>
          </div>
        </motion.section>

        {/* Solution Section */}
        <motion.section
          initial="hidden"
          animate={contentInView ? "visible" : "hidden"}
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="bg-white rounded-2xl p-10 md:p-12 shadow-lg">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-secondary mb-6">
              Our Solution
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-secondary">
                  1
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-semibold text-secondary mb-2">
                    Composting & Organic Fertilizer
                  </h3>
                  <p className="text-lg text-neutral-text leading-relaxed">
                    Cocoa pods and husks are processed into nutrient-rich
                    compost, reducing chemical fertilizer dependency by 60% and
                    improving soil health across village farmlands.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-secondary">
                  2
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-semibold text-secondary mb-2">
                    Biogas Production
                  </h3>
                  <p className="text-lg text-neutral-text leading-relaxed">
                    Organic waste undergoes anaerobic digestion to produce
                    biogas, providing clean cooking fuel for 150 households and
                    reducing reliance on firewood.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-secondary">
                  3
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-semibold text-secondary mb-2">
                    Value-Added Products
                  </h3>
                  <p className="text-lg text-neutral-text leading-relaxed">
                    Cocoa pulp is transformed into natural juices and jams,
                    creating new income streams for local entrepreneurs and
                    diversifying our economy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Did You Know Box */}
        <motion.section
          ref={statsRef}
          initial="hidden"
          animate={statsInView ? "visible" : "hidden"}
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <div className="bg-primary/40 border-l-8 border-secondary rounded-2xl p-10 md:p-12 shadow-lg">
            <h3 className="text-3xl font-heading font-bold text-secondary mb-6 flex items-center gap-3">
              <span className="text-4xl">💡</span> Did You Know?
            </h3>
            <p className="text-xl md:text-2xl leading-relaxed text-neutral-text font-medium">
              For every ton of cocoa beans produced, approximately 10 tons of
              waste is generated. Through our Zero Waste Initiative, we've
              diverted over
              <span className="text-secondary font-bold"> 4,500 tons </span>
              of waste from landfills in the past three years, reducing our
              carbon footprint by an estimated
              <span className="text-secondary font-bold">
                {" "}
                850 tons of CO₂{" "}
              </span>
              annually.
            </p>
          </div>
        </motion.section>

        {/* Impact Stats */}
        <motion.section
          initial="hidden"
          animate={statsInView ? "visible" : "hidden"}
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-4xl font-heading font-semibold text-secondary mb-12 text-center">
            Our Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center border-t-4 border-primary">
              <div className="text-5xl font-heading font-bold text-secondary mb-3">
                90%
              </div>
              <p className="text-lg text-neutral-text">Waste Reduction</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center border-t-4 border-primary">
              <div className="text-5xl font-heading font-bold text-secondary mb-3">
                200+
              </div>
              <p className="text-lg text-neutral-text">Jobs Created</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center border-t-4 border-primary">
              <div className="text-5xl font-heading font-bold text-secondary mb-3">
                ₱2M
              </div>
              <p className="text-lg text-neutral-text">Annual Revenue</p>
            </div>
          </div>
        </motion.section>

        {/* Image Grid */}
        <motion.section
          initial="hidden"
          animate={statsInView ? "visible" : "hidden"}
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20"
        >
          <h3 className="text-3xl font-heading font-semibold text-secondary mb-8 text-center">
            From Waste to Worth
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[5, 6, 7, 8].map((num) => (
              <motion.div
                key={num}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="rounded-xl overflow-hidden shadow-lg"
              >
                <img
                  src={`https://picsum.photos/600/400?random=${num}`}
                  alt={`Cacao processing ${num}`}
                  loading="lazy"
                  className="w-full h-64 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
