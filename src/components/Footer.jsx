import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FaFacebook />, url: "#", label: "Facebook" },
    { icon: <FaInstagram />, url: "https://www.instagram.com/tompak_official/", label: "Instagram" },
    { icon: <FaTwitter />, url: "#", label: "Twitter" },
    { icon: <FaYoutube />, url: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-gradient-to-b from-white via-[#F0FBF7] to-[#E8F5F0] py-12 mt-auto border-t border-white/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Social Media Icons */}
        <div className="flex justify-center gap-4 mb-8">
          {socialLinks.map((social, index) => (
            <motion.a
              key={index}
              href={social.url}
              aria-label={social.label}
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-3 text-secondary hover:text-accent hover:shadow-lg hover:shadow-[#A8E6CF]/50 transition-all duration-300 text-2xl"
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

        {/* Credits */}
        <div className="text-center">
          <p className="text-lg text-neutral-text mb-2">
            © {currentYear} Dusun Tompak. Hak cipta dilindungi.
          </p>
          <p className="text-base text-neutral-subtext">
            Dibuat dan disusun oleh <span className="font-semibold text-secondary">TIM KKN-PPM UGM 2026 PERIODE 2 - KICAUAN MENOREH</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
