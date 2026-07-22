import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaUsers, FaSeedling, FaPaintBrush, FaBook, FaMusic, FaHandsHelping, FaMountain, FaTheaterMasks } from "react-icons/fa";

export default function ActivitiesPage() {
  const navigate = useNavigate();

  const detailedActivities = [
    {
      icon: <FaUsers className="text-6xl" />,
      title: "Community Gatherings",
      description: "Our village comes together every month for community meetings and cultural celebrations. These gatherings foster unity, allow us to make collective decisions, and celebrate milestones together.",
      schedule: "First Saturday of every month",
      location: "Village Square"
    },
    {
      icon: <FaSeedling className="text-6xl" />,
      title: "Sustainable Farming Workshops",
      description: "Learn cutting-edge organic farming techniques, composting methods, and zero-waste agricultural practices. Our experts share knowledge on crop rotation, natural pest control, and soil health.",
      schedule: "Every Tuesday & Thursday",
      location: "Community Farm"
    },
    {
      icon: <FaPaintBrush className="text-6xl" />,
      title: "Traditional Crafts",
      description: "Preserve our heritage by learning ancestral crafting techniques including pottery, weaving, wood carving, and natural dyeing. Master artisans guide participants through each step.",
      schedule: "Weekends",
      location: "Heritage Center"
    },
    {
      icon: <FaBook className="text-6xl" />,
      title: "Heritage Education",
      description: "Young villagers participate in programs designed to teach our history, traditional stories, customs, and values. Interactive sessions ensure our culture lives on for generations.",
      schedule: "Monday to Friday afternoons",
      location: "Village Library"
    },
    {
      icon: <FaMusic className="text-6xl" />,
      title: "Traditional Music & Dance",
      description: "Experience the rhythms and melodies of our ancestors. Learn traditional instruments, folk songs, and ceremonial dances that have been part of our culture for centuries.",
      schedule: "Wednesday evenings",
      location: "Cultural Hall"
    },
    {
      icon: <FaHandsHelping className="text-6xl" />,
      title: "Volunteer Programs",
      description: "Give back to the community through various volunteer opportunities including environmental cleanup, helping elderly residents, maintaining public spaces, and supporting local initiatives.",
      schedule: "Flexible timing",
      location: "Various locations"
    },
    {
      icon: <FaMountain className="text-6xl" />,
      title: "Nature Walks & Hiking",
      description: "Explore the stunning natural landscapes surrounding our village. Guided tours teach about local flora, fauna, and the importance of environmental conservation.",
      schedule: "Sunday mornings",
      location: "Village trails"
    },
    {
      icon: <FaTheaterMasks className="text-6xl" />,
      title: "Cultural Performances",
      description: "Enjoy theatrical performances, storytelling sessions, and cultural showcases that bring our history to life. Community members of all ages participate in these enriching events.",
      schedule: "Monthly",
      location: "Open-air Theater"
    }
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
            Community Activities
          </h1>
          <p className="text-xl md:text-2xl text-neutral-subtext max-w-3xl mx-auto">
            Discover all the ways you can engage with our vibrant community
          </p>
        </motion.div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {detailedActivities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl shadow-black/5"
            >
              <div className="flex items-start gap-6">
                <div className="text-accent flex-shrink-0">
                  {activity.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-heading font-semibold text-secondary mb-4">
                    {activity.title}
                  </h3>
                  <p className="text-lg text-neutral-text leading-relaxed mb-4">
                    {activity.description}
                  </p>
                  <div className="space-y-2 text-base text-neutral-subtext">
                    <p><strong>Schedule:</strong> {activity.schedule}</p>
                    <p><strong>Location:</strong> {activity.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 bg-gradient-to-br from-[#A8E6CF]/20 to-[#3B8B6E]/20 backdrop-blur-md border border-[#A8E6CF]/30 rounded-2xl p-12 shadow-2xl shadow-black/5 text-center"
        >
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-4">
            Join Us!
          </h3>
          <p className="text-xl text-neutral-text mb-6 max-w-2xl mx-auto">
            All activities are open to villagers and visitors. Come be part of our thriving community.
          </p>
          <p className="text-lg text-neutral-subtext">
            For more information, visit the Village Office or contact our community coordinator.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
