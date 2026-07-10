import { useState } from "react";
import { motion } from "framer-motion";
import { articles } from "../data/articles";
import ArticleCard from "../components/ArticleCard";

export default function ArticlesPage() {
  const categories = ["All", ...new Set(articles.map((a) => a.category))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#F0FBF7] to-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-secondary mb-6">
            Stories from Tompak
          </h1>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-24 h-1 bg-primary rounded-full"></div>
            <div className="w-4 h-4 bg-accent rounded-full"></div>
            <div className="w-24 h-1 bg-primary rounded-full"></div>
          </div>
          <p className="text-xl md:text-2xl text-neutral-subtext max-w-3xl mx-auto">
            Explore our village through the stories of our people, traditions,
            and innovations
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold text-lg transition-all duration-300 min-h-12 ${
                selectedCategory === category
                  ? "bg-secondary text-white shadow-lg scale-105"
                  : "bg-white text-secondary border-2 border-primary/30 hover:border-primary hover:scale-105"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Articles Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <ArticleCard article={article} />
            </motion.div>
          ))}
        </motion.div>

        {/* No results message */}
        {filteredArticles.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-2xl text-neutral-subtext">
              No articles found in this category.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
