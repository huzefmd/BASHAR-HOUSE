import { motion } from "framer-motion";
import { useRef } from "react";
import AnimatedText from "@/components/AnimatedText";
import { Card, CardContent } from "@/components/ui/card";
import ParallaxSection from "@/components/ParallaxSection";
import ScrollReveal from "@/components/ScrollReveal";
import heroImage from "@/assets/About/629c0c80-4b25-4f55-8947-79a375cb16ec.jpg";
import { MapPin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedinIn, FaWhatsapp, FaYoutube, FaInstagram, } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";


import contactImg1 from "@/assets/contact/wall-1.jpg";
import contactImg2 from "@/assets/contact/wall-2.jpg";
import contactImg3 from "@/assets/contact/wall-3.jpg";
import contactImg4 from "@/assets/contact/workstation-1.png";
import contactImg5 from "@/assets/contact/workstation-2.png";
import contactImg6 from "@/assets/contact/main-picture.png";

const WHATSAPP_URL = "https://wa.me/918147844020";
const FACEBOOK_URL = "https://www.facebook.com/share/1LeQvmeQbX/";
const INSTAGRAM_URL = "https://www.instagram.com/bashararthouz?utm_source=qr&igsh=enVyMzZ0Y250aG40";
const X_URL = "#";
const YOUTUBE_URL = "#";
const LINKEDIN_URL = "#";

const Contact = () => {
  const ref = useRef(null);

  return (
    <div ref={ref} className="w-full bg-black text-white">
      {/* Hero Section */}
      <ParallaxSection
        className="min-h-screen flex items-center justify-center"
        image={heroImage}
      >
        {/* Floating Particles */}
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
        <div className="container mx-auto px-6 text-center">
          <ScrollReveal direction="up" delay={0.2}>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 font-playfair">
              Contact Us
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.4}>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Lets Get in Touch. We would love to hear from you!
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.6}>
            <Button
              onClick={() => (window.location.href = "tel:+918147844020")}
              size="lg"
              className="bg-white text-charcoal hover:bg-white/90 px-8 py-4 text-lg">
              <Phone className="ml-2 h-5 w-5" />
              Call for Booking
            </Button>
          </ScrollReveal>
        </div>
      </ParallaxSection>


      {/* Section 1 - What makes us a Mixture of all Three */}
      <section className="py-20 px-6 md:px-20 bg-black">
        <div className="max-w-5xl mx-auto">
          <Card className="bg-neutral-900 border border-neutral-700 rounded-2xl shadow-lg">
            <CardContent className="p-10 space-y-6 text-gray-200">
              <AnimatedText
                className="text-3xl font-bold text-gold"
                text="What makes us a Mixture of all Three" />
              <p>
                At Artistic Workspace Cafe, we seamlessly blend the boundaries
                between art studio, art cafe, and art gallery, creating a vibrant
                and dynamic atmosphere that fosters creativity, collaboration,
                and community. By providing a comprehensive space that meets the
                needs of artists, art enthusiasts, and the local community, we aim
                to inspire and nurture the artistic spirit in everyone who visits
                us.
              </p>
              <p>
                At Bashar Art Houz, we proudly showcase a captivating gallery that
                embraces the world of art and creativity. Our gallery space serves
                as a platform for both emerging and established artists to exhibit
                their works and engage with art enthusiasts.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Gallery Grid Section */}
      <section className="py-20 px-6 md:px-20 bg-neutral-900">
        <div className="max-w-6xl mx-auto">
       
          <div className="flex justify-center mb-10 gap-6 flex-wrap">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-neutral-800 px-6 py-3 text-gold hover:border-gold/60 hover:bg-neutral-700 transition-colors shadow-sm hover:shadow-md"
            >
              < FaWhatsapp className="h-4 w-4" />
              <span className="text-sm font-sans tracking-wider">WhatsApp</span>
            </a>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-neutral-800 px-6 py-3 text-gold hover:border-gold/60 hover:bg-neutral-700 transition-colors shadow-sm hover:shadow-md"
            >

              < FaFacebookSquare className="h-4 w-4" />
              <span className="text-sm font-sans tracking-wider">Facebook</span>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-neutral-800 px-6 py-3 text-gold hover:border-gold/60 hover:bg-neutral-700 transition-colors shadow-sm hover:shadow-md"
            >
              < FaInstagram className="h-4 w-4" />
              <span className="text-sm font-sans tracking-wider">Instagram</span>
            </a>

            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-neutral-800 px-6 py-3 text-gold hover:border-gold/60 hover:bg-neutral-700 transition-colors shadow-sm hover:shadow-md"
            >
              <FaXTwitter className="h-4 w-4" />
              <span className="text-sm font-sans tracking-wider">Twitter</span>
            </a>

            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-neutral-800 px-6 py-3 text-gold hover:border-gold/60 hover:bg-neutral-700 transition-colors shadow-sm hover:shadow-md"
            >
              <FaYoutube className="h-4 w-4" />
              <span className="text-sm font-sans tracking-wider">YouTube</span>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-neutral-800 px-6 py-3 text-gold hover:border-gold/60 hover:bg-neutral-700 transition-colors shadow-sm hover:shadow-md"
            >
              <FaLinkedinIn className="h-4 w-4" />
              <span className="text-sm font-sans tracking-wider">LinkedIn</span>
            </a>
          </div>

          <h2 className="text-3xl font-bold text-gold mb-6 text-center">
            Gallery Showcase
          </h2>


          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {[
              { src: contactImg1, alt: "Wall artwork 1" },
              { src: contactImg2, alt: "Wall artwork 2" },
              { src: contactImg3, alt: "Wall artwork 3" },
              { src: contactImg4, alt: "Workstation artwork 1" },
              { src: contactImg5, alt: "Workstation artwork 2" },
              { src: contactImg6, alt: "Main artwork" },
            ].map((image, i) => (
              <Card
                key={i}
                className="overflow-hidden bg-neutral-800 border border-neutral-700 rounded-2xl"
              >
                <CardContent className="p-0">
                  <div className="relative w-full aspect-[4/3] bg-neutral-700">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="absolute inset-0 w-full h-full object-contain"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Banner */}
      <section className="py-16 bg-neutral-900 text-center">
        <ScrollReveal direction="up">
          <p className="text-lg text-gray-300 mb-2">
            Entry by reservations only
          </p>
          <p className="text-lg text-gray-300 mb-6">
            Book your time slot
          </p>
          <Button
            size="lg"
            className="bg-[#a5755f] hover:bg-[#8c5f4d] text-white px-8 py-4 text-lg"
            onClick={() => (window.location.href = "tel:+918147844020")}
          >
            <Phone className="mr-2 h-5 w-5" /> Call for Booking
          </Button>
        </ScrollReveal>
      </section>

      {/* Contact Info + Map Section */}
      <section className="py-20 px-6 md:px-20 bg-black">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Contact Info */}
          <div className="space-y-10">
            <ScrollReveal direction="left">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-neutral-800 rounded-full">
                  <MapPin className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-1">Location</h3>
                  <p className="text-gray-400">HBR Bangalore</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.2}>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-neutral-800 rounded-full">
                  <Mail className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-1">Email</h3>
                  <p className="text-gray-400">bashararthouz@gmail.com</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.4}>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-neutral-800 rounded-full">
                  <Phone className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-1">Call</h3>
                  <p className="text-gray-400">+91 81478 44020</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Map */}
          <ScrollReveal direction="right">
            <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-lg border border-neutral-800">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.726762302356!2d77.6229!3d13.0289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17470b64e5e9%3A0xabcdef!2sHBR%20Layout!5e0!3m2!1sen!2sin!4v1695739200000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Contact;
