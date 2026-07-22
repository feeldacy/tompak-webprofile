import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "../components/CountUp";

export default function About() {
  const [aboutRef, aboutInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section id="about" className="py-20 px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        {/* About Content */}
        <motion.div
          ref={aboutRef}
          initial={{ opacity: 0, y: 30 }}
          animate={aboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold text-secondary mb-8 text-center">
            Our Story
          </h2>
          <p className="text-xl md:text-2xl leading-relaxed text-neutral-text text-center max-w-4xl mx-auto">
            Tompak Village has been a beacon of tradition and community for over
            a century. Surrounded by lush landscapes and rich cultural heritage,
            our village thrives on sustainable practices, warm hospitality, and
            a deep connection to the land. From ancient monuments to innovative
            agricultural methods, we proudly bridge the past and the future.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={statsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-3xl md:text-4xl font-heading font-semibold text-secondary mb-12 text-center">
            At a Glance
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Total Villagers */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-10 shadow-2xl shadow-black/5 text-center"
            >
              <div className="text-6xl md:text-7xl font-heading font-bold text-secondary mb-4">
                {statsInView && <CountUp end={1234} />}
              </div>
              <p className="text-xl md:text-2xl text-neutral-subtext font-medium">
                Total Villagers
              </p>
            </motion.div>

            {/* Year Established */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-10 shadow-2xl shadow-black/5 text-center"
            >
              <div className="text-6xl md:text-7xl font-heading font-bold text-secondary mb-4">
                {statsInView && <CountUp end={1920} />}
              </div>
              <p className="text-xl md:text-2xl text-neutral-subtext font-medium">
                Year Established
              </p>
            </motion.div>

            {/* Total Area */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-10 shadow-2xl shadow-black/5 text-center"
            >
              <div className="text-6xl md:text-7xl font-heading font-bold text-secondary mb-4">
                {statsInView && <CountUp end={45} suffix=" km²" />}
              </div>
              <p className="text-xl md:text-2xl text-neutral-subtext font-medium">
                Total Area
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
