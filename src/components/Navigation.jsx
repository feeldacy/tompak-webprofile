import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();

  const navLinks = [
    { to: "home", label: "Home" },
    { to: "heritage", label: "Heritage" },
    { to: "cacao", label: "Cacao" },
    { to: "activities", label: "Activities" },
    { to: "articles", label: "Articles" },
    { to: "documentation", label: "Documentation" },
  ];

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    if (location.pathname !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  // Detect active section on scroll
  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: [0.3], rootMargin: "-100px 0px -50% 0px" },
    );

    const sections = [
      "home",
      "about",
      "heritage",
      "cacao",
      "activities",
      "articles",
      "documentation",
    ];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const isActive = (sectionId) => {
    if (location.pathname !== "/") return false;
    return (
      activeSection === sectionId ||
      (sectionId === "home" && activeSection === "about")
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <button
            onClick={() => scrollToSection("home")}
            className="text-2xl font-heading font-bold text-secondary hover:text-accent transition-colors"
          >
            Tompak Profile
          </button>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.to}>
                <button
                  onClick={() => scrollToSection(link.to)}
                  className={`relative text-lg font-medium transition-colors cursor-pointer py-2 ${
                    isActive(link.to)
                      ? "text-secondary"
                      : "text-neutral-subtext hover:text-secondary"
                  }`}
                >
                  {link.label}
                  {isActive(link.to) && (
                    <motion.div
                      layoutId="underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 cursor-pointer p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`w-7 h-0.5 bg-secondary transition-transform ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}
            ></span>
            <span
              className={`w-7 h-0.5 bg-secondary transition-opacity ${isMenuOpen ? "opacity-0" : ""}`}
            ></span>
            <span
              className={`w-7 h-0.5 bg-secondary transition-transform ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            ></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <li key={link.to}>
                <button
                  onClick={() => scrollToSection(link.to)}
                  className={`block w-full text-left text-xl font-medium py-3 px-4 rounded-lg cursor-pointer transition-colors ${
                    isActive(link.to)
                      ? "bg-white/20 text-secondary"
                      : "text-neutral-subtext hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </nav>
    </header>
  );
}
