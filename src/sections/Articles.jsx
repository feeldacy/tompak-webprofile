import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { articles } from "../data/articles";
import ArticleCard from "../components/ArticleCard";

export default function Articles() {
  const navigate = useNavigate();
  // Show only first 3 articles on the home page preview
  const featuredArticles = articles.slice(0, 3);

  return (
    <section
      id="articles"
      className="py-20 px-6 scroll-mt-20 relative overflow-hidden"
    >
      {/* Decorative mint background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/15 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-secondary font-semibold text-lg tracking-widest uppercase">
              Stories from Tompak
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-secondary mb-6">
            Articles &amp; Stories
          </h2>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-16 h-1 bg-primary rounded-full"></div>
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
          </div>
          <p className="text-xl md:text-2xl text-neutral-subtext max-w-3xl mx-auto">
            Discover the stories, traditions, and innovations that shape our
            village
          </p>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {/* View All Articles Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
        <button
        onClick={() => navigate("/articles")}
        className="bg-secondary text-black px-10 py-4 rounded-full text-lg font-semibold hover:bg-secondary/90 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl min-h-12 inline-flex items-center gap-3"
        >
        View All Articles
        <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
        >
            <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
        </svg>
        </button>
        </motion.div>
      </div>
    </section>
  );
}
