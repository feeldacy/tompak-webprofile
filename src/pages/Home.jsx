import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "../components/CountUp";

export default function Home() {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const [aboutRef, aboutInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const [galleryRef, galleryInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-neutral-bg min-h-screen">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        initial="hidden"
        animate={heroInView ? "visible" : "hidden"}
        variants={fadeUpVariants}
        transition={{ duration: 0.6 }}
        className="relative pt-32 pb-20 px-6 bg-gradient-to-b from-white to-primary/30"
      >
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-secondary mb-6">
            Selamat datang di Tompak!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
          </h1>
          <p className="text-xl md:text-2xl text-neutral-subtext max-w-3xl mx-auto leading-relaxed">
            A timeless sanctuary where heritage meets innovation, nestled in the
            heart of nature
          </p>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        ref={aboutRef}
        initial="hidden"
        animate={aboutInView ? "visible" : "hidden"}
        variants={fadeUpVariants}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="py-20 px-6"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-secondary mb-8 text-center">
            Our Story
          </h2>
          <p className="text-xl leading-relaxed text-neutral-text text-center max-w-3xl mx-auto">
            Tompak Village has been a beacon of tradition and community for over
            a century. Surrounded by lush landscapes and rich cultural heritage,
            our village thrives on sustainable practices, warm hospitality, and
            a deep connection to the land. From ancient monuments to innovative
            agricultural methods, we proudly bridge the past and the future.
          </p>
        </div>
      </motion.section>

      {/* Gallery Section */}
      <motion.section
        ref={galleryRef}
        initial="hidden"
        animate={galleryInView ? "visible" : "hidden"}
        variants={fadeUpVariants}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="py-20 px-6 bg-white/50"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-secondary mb-12 text-center">
            Glimpses of Our Village
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
              >
                <img
                  src={`https://picsum.photos/800/600?random=${index}`}
                  alt={`Village view ${index}`}
                  loading="lazy"
                  className="w-full h-80 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        ref={statsRef}
        initial="hidden"
        animate={statsInView ? "visible" : "hidden"}
        variants={fadeUpVariants}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="py-20 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-secondary mb-16 text-center">
            At a Glance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Total Villagers */}
            <div className="bg-white backdrop-blur-md rounded-2xl p-10 shadow-lg text-center border border-primary/20">
              <div className="text-6xl md:text-7xl font-heading font-bold text-secondary mb-4">
                <CountUp end={1234} />
              </div>
              <p className="text-xl md:text-2xl text-neutral-subtext font-medium">
                Total Villagers
              </p>
            </div>

            {/* Year Established */}
            <div className="bg-white backdrop-blur-md rounded-2xl p-10 shadow-lg text-center border border-primary/20">
              <div className="text-6xl md:text-7xl font-heading font-bold text-secondary mb-4">
                <CountUp end={1920} />
              </div>
              <p className="text-xl md:text-2xl text-neutral-subtext font-medium">
                Year Established
              </p>
            </div>

            {/* Total Area */}
            <div className="bg-white backdrop-blur-md rounded-2xl p-10 shadow-lg text-center border border-primary/20">
              <div className="text-6xl md:text-7xl font-heading font-bold text-secondary mb-4">
                <CountUp end={45} suffix=" km²" />
              </div>
              <p className="text-xl md:text-2xl text-neutral-subtext font-medium">
                Total Area
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
