import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaUsers, FaSeedling, FaPaintBrush, FaBook } from "react-icons/fa";

export default function Activities() {
  const navigate = useNavigate();

  const activities = [
    {
      icon: <FaUsers className="text-5xl" />,
      title: "Community Gatherings",
      description: "Regular village meetings and cultural celebrations that bring our community together in harmony."
    },
    {
      icon: <FaSeedling className="text-5xl" />,
      title: "Sustainable Farming",
      description: "Workshops on organic farming techniques and zero-waste agricultural practices."
    },
    {
      icon: <FaPaintBrush className="text-5xl" />,
      title: "Traditional Crafts",
      description: "Hands-on sessions teaching ancestral crafting methods passed down through generations."
    },
    {
      icon: <FaBook className="text-5xl" />,
      title: "Heritage Education",
      description: "Programs for young villagers to learn about our history, traditions, and cultural values."
    }
  ];

  return (
    <section id="activities" className="py-20 px-6 scroll-mt-20 bg-white/5">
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
            Community Activities
          </h2>
          <p className="text-xl md:text-2xl text-neutral-subtext max-w-3xl mx-auto">
            Join us in vibrant activities that celebrate our culture and strengthen community bonds
          </p>
        </motion.div>

        {/* Activity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl shadow-black/5 text-center"
            >
              <div className="text-accent mb-6 flex justify-center">
                {activity.icon}
              </div>
              <h3 className="text-2xl font-heading font-semibold text-secondary mb-4">
                {activity.title}
              </h3>
              <p className="text-lg text-neutral-text leading-relaxed">
                {activity.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <button
            onClick={() => navigate('/activities')}
            className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-secondary px-8 py-4 rounded-full text-lg font-medium hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-2xl min-h-[48px] min-w-[160px]"
          >
            View All Activities
          </button>
        </motion.div>
      </div>
    </section>
  );
}
