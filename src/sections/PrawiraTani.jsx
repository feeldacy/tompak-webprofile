import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import prawiraImage from "../assets/prawira.jpg"; // Ganti dengan foto kelompok

export default function PrawiraTani() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="prawira-tani" className="py-20 px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-secondary">
            About Prawira Tani
          </h2>

          <div className="w-28 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
        </motion.div>

        {/* Main Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src={prawiraImage}
                alt="Prawira Tani"
                className="rounded-2xl shadow-xl object-cover w-full h-[500px]"
              />
            </motion.div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-secondary font-semibold mb-4">
                Community Profile
              </span>

              <h3 className="text-4xl font-heading font-bold text-secondary mb-4">
                Growing Together for Sustainable Agriculture
              </h3>

              <p className="text-lg text-neutral-text leading-relaxed mb-8">
                Prawira Tani is a farmer community in Tompak Village committed to
                empowering local farmers through collaboration, sustainable
                agricultural practices, and innovation. By preserving traditional
                farming wisdom while embracing modern techniques, the community
                strives to improve productivity and strengthen the local economy.
              </p>

              {/* Vision */}
              <div className="mb-8">
                <h4 className="text-2xl font-semibold text-secondary flex items-center gap-2 mb-3">
                  🌱 Vision
                </h4>

                <p className="text-neutral-text leading-relaxed">
                  To become an independent, innovative, and sustainable farming
                  community that enhances food security and improves the welfare
                  of local farmers.
                </p>
              </div>

              {/* Mission */}
              <div>
                <h4 className="text-2xl font-semibold text-secondary flex items-center gap-2 mb-4">
                  🎯 Mission
                </h4>

                <ul className="space-y-3">
                  {[
                    "Empower local farmers through education and collaboration.",
                    "Promote environmentally friendly farming practices.",
                    "Adopt agricultural innovation and digital technology.",
                    "Strengthen community partnerships and knowledge sharing.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-neutral-text"
                    >
                      <span className="text-primary text-lg">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Quick Facts */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-14">

            {[
              {
                number: "120+",
                label: "Members",
              },
              {
                number: "15+",
                label: "Programs",
              },
              {
                number: "2022",
                label: "Established",
              },
              {
                number: "35 Ha",
                label: "Area Managed",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center"
              >
                <h3 className="text-4xl font-bold text-secondary">
                  {item.number}
                </h3>

                <p className="mt-2 text-neutral-subtext">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}