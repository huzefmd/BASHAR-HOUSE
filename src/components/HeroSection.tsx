import React from "react";
import heroBackground from "@/assets/home/home-main.png";
import logoImage from "@/assets/logo-cropped.png";
import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";

import AnimatedText from "@/components/AnimatedText";

interface HeroSectionProps {
  onMenuClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onMenuClick }) => {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-background/30" />

        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gold/30 rounded-full"
            style={{
              left: `${20 + i * 10}%`,
              top: `${30 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Top Navigation */}
      <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 z-20 flex items-center justify-between">
        {/* Menu */}
        <button
          onClick={onMenuClick}
          className="cursor-pointer touch-manipulation"
          aria-label="Open Menu"
        >
          {/* <AnimatedText
            text="MENU"
            className="text-base sm:text-lg md:text-xl font-light tracking-[0.25em] text-white hover:text-gold transition-colors duration-300"
            delay={0.2}
          /> */}
        </button>

        {/* Social Icons */}
        <div className="flex items-center gap-3 sm:gap-4 md:gap-6 text-white">
          <a
            href="https://www.instagram.com/bashararthouz?utm_source=qr&igsh=enVyMzZ0Y250aG40"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-1"
          >
            <FaInstagram className="text-lg sm:text-xl md:text-2xl hover:text-gold transition-colors duration-300" />
          </a>

          <a
            href="https://wa.me/918147844020"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="p-1"
          >
            <FaWhatsapp className="text-lg sm:text-xl md:text-2xl hover:text-gold transition-colors duration-300" />
          </a>

          {/* Hidden on mobile */}
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="hidden sm:block p-1"
          >
            <FaXTwitter className="text-xl md:text-2xl hover:text-gold transition-colors duration-300" />
          </a>

          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden sm:block p-1"
          >
            <FaLinkedinIn className="text-xl md:text-2xl hover:text-gold transition-colors duration-300" />
          </a>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-5 sm:px-6 max-w-4xl mx-auto">
        {/* Logo */}
        <div className="mb-6 sm:mb-8 animate-fade-in-up">
          <img
            src={logoImage}
            alt="Bashar Art Houz Logo"
            className="
              mx-auto
              w-[220px]
              sm:w-[320px]
              md:w-[450px]
              lg:w-[600px]
              h-auto
            "
          />
        </div>

        {/* Description */}
        <p
          className="
            text-sm
            sm:text-base
            md:text-lg
            lg:text-xl
            text-white
            font-light
            tracking-wide
            max-w-2xl
            mx-auto
            leading-relaxed
            animate-fade-in-up
          "
          style={{ animationDelay: "400ms" }}
        >
          An innovative space where you can escape, explore and unleash your
          creativity. Whether you're an artist, writer, entrepreneur, or simply
          someone looking for a dose of inspiration, this new Houz is designed
          to nurture your imagination and spark new ideas.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;