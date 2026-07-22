import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function ArticleCard({ article }) {
  const navigate = useNavigate();

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      onClick={() => navigate(`/articles/${article.slug}`)}
      className="
        relative
        overflow-hidden
        rounded-3xl
        bg-white/10
        backdrop-blur-xl
        border
        border-white/20
        shadow-2xl
        shadow-black/10
        cursor-pointer
        group
        transition-all
        duration-500
        hover:border-white/40
        hover:shadow-black/20
      "
    >
      {/* Glass Highlight */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none z-10" />

      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500"></div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-20 bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-2 rounded-full text-sm font-semibold">
          {article.category}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 p-6 bg-white/5 backdrop-blur-md">
        {/* Meta */}
        <div className="flex items-center justify-between text-sm text-white/80 mb-4">
          <span className="flex items-center gap-2">
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                clipRule="evenodd"
              />
            </svg>
            {article.author}
          </span>

          <span>{article.readTime}</span>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-heading font-bold text-secondary group-hover:text-accent transition-colors duration-300 line-clamp-2">
          {article.title}
        </h3>

        {/* Excerpt */}
        <p className="mt-4 text-neutral-text leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-5 mt-5 border-t border-white/20">
          <time className="text-sm text-neutral-subtext">
            {new Date(article.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>

          <button className="flex items-center gap-2 font-semibold text-secondary group-hover:text-accent transition-colors">
            Read More

            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-primary via-accent to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </motion.article>
  );
}