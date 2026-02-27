"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { ShoppingCart, Star, Twitter, Facebook, Instagram, Copyright } from "lucide-react";
import { useCartStore } from "../../lib/cartStore";
import CartSidebar from "../../components/CartSidebar";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

function GadgetModel() {
  const { scene } = useGLTF("/models/iphone_15_pro_max.glb");
  return <primitive object={scene} scale={1.4} position={[0, -0.5, 0]} dispose={null} />;
}

const products = [
  { id: 1, name: "iPhone 15 Pro Max", price: 1199, image: "/images/iphone15.jpg" },
  { id: 2, name: "Galaxy Watch Ultra", price: 649, image: "/images/galaxy_watch.jpg" },
  { id: 3, name: "AirPods Pro 2", price: 249, image: "/images/airpods2pro.jpg" },
  { id: 4, name: "MacBook Air M3", price: 1099, image: "/images/Macbookair.jpg" },
  { id: 5, name: "Google Pixel 6", price: 999, image: "/images/Gpixel.jpg" },
  { id: 6, name: "Sony WH-1000XM5", price: 399, image: "/images/sony.jpg" },
  { id: 7, name: "DJI Mini 4 Pro Drone", price: 759, image: "/images/drone.jpeg" },
  { id: 8, name: "Logitech MX Master 3S Mouse", price: 99, image: "/images/mouse.jpg" },
];

// Fake testimonials data
const testimonials = [
  {
    name: "Sarah Johnson",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    role: "Tech Enthusiast",
    rating: 5,
    text: "Fast shipping, premium packaging, and the gadgets look even better in person. Will definitely shop here again!",
  },
  {
    name: "Michael Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    role: "Software Engineer",
    rating: 5,
    text: "Best place for the latest tech without the crazy markups. The AirPods Pro 2 arrived in perfect condition.",
  },
  {
    name: "Emily Rodriguez",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    role: "Content Creator",
    rating: 5,
    text: "The DJI Mini 4 Pro is incredible quality and the customer support was super helpful. Highly recommend!",
  },
  {
    name: "David Kim",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    role: "Gadget Reviewer",
    rating: 5,
    text: "Genuine products at great prices. The MacBook Air M3 feels brand new — love the fast delivery too.",
  },
  {
    name: "Lisa Thompson",
    avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150",
    role: "Freelance Designer",
    rating: 5,
    text: "Logitech MX Master 3S is perfect for long editing sessions. Packaging was eco-friendly too!",
  },
];

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Safe cart values
  const cartItems = useCartStore((state) => state?.items ?? []);
  const totalItems = cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0);

  const addItem = useCartStore((state) => state.addItem);

  const [flying, setFlying] = useState<{ id: number; image: string; startX: number; startY: number } | null>(null);

  const cartButtonRef = useRef<HTMLButtonElement>(null);

  const handleAddToCart = (product: typeof products[0], e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;

    setFlying({ id: product.id, image: product.image, startX, startY });

    setTimeout(() => {
      addItem(product);
      setFlying(null);
    }, 900);
  };

  // Embla with Autoplay
  const autoplay = useMemo(() => Autoplay({ delay: 4000, stopOnInteraction: true }), []);
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      dragFree: true,
      containScroll: "trimSnaps",
    },
    [autoplay]
  );

  // Navbar hide on scroll down
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 100) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  // Smooth scroll function
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Mouse glow effect state
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const rect = document.querySelector("#hero")?.getBoundingClientRect();
      if (!rect) return;

      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Countdown timer (24 hours example)
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="min-h-screen bg-white text-gray-900 relative font-inter flex flex-col">
      {/* Pill Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="fixed top-4 left-[calc(50%+1.5rem)] md:left-1/2 -translate-x-1/2 md:-translate-x-1/2 z-50 bg-white/80 backdrop-blur-lg border border-purple-200/50 shadow-xl rounded-full px-5 py-2.5 md:px-8 md:py-4 flex items-center gap-4 md:gap-10 text-sm md:text-base"
      >
        <button onClick={() => scrollToSection("hero")} className="text-gray-800 hover:text-purple-600 font-medium transition-colors">
          Home
        </button>
        <button onClick={() => scrollToSection("products")} className="text-gray-800 hover:text-purple-600 font-medium transition-colors">
          Gadgets
        </button>
        <button onClick={() => scrollToSection("testimonials")} className="text-gray-800 hover:text-purple-600 font-medium transition-colors">
          Testimonials
        </button>
        <button onClick={() => scrollToSection("contact")} className="text-gray-800 hover:text-purple-600 font-medium transition-colors">
          Contact Us
        </button>
      </motion.nav>

      {/* Cart Icon */}
      <button
        ref={cartButtonRef}
        onClick={() => setIsCartOpen(true)}
        className="fixed top-4 left-4 md:top-6 md:left-6 z-50 flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-2 md:px-4 md:py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
      >
        <ShoppingCart size={18} className="text-gray-800 md:size-6" />
        {totalItems > 0 && (
          <span className="bg-purple-600 text-white text-xs font-bold rounded-full w-5 h-5 md:w-6 md:h-6 flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </button>

      {/* Flying animation */}
      <AnimatePresence>
        {flying && (
          <motion.div
            key={flying.id}
            initial={{
              x: flying.startX - 48,
              y: flying.startY - 48,
              scale: 0.9,
              opacity: 1,
            }}
            animate={{
              x: 40,
              y: 40,
              scale: 0.08,
              opacity: 0,
              rotate: [0, 360, 720],
            }}
            transition={{
              duration: 0.9,
              ease: [0.25, 0.1, 0.25, 1],
              rotate: { duration: 0.9, ease: "linear" },
              scale: { duration: 0.9, ease: "easeIn" },
            }}
            className="fixed pointer-events-none z-50"
          >
            <div className="w-24 h-24 rounded-full overflow-hidden shadow-2xl border-4 border-purple-500 bg-white">
              <img
                src={flying.image}
                alt="flying"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Hero Section with mouse-follow glow */}
      <header id="hero" className="relative bg-gradient-to-br from-purple-50 via-purple-100 to-purple-200 pt-32 pb-24 md:pb-32 text-center overflow-hidden">
        {/* Mouse-follow soft purple glow */}
        <div
          className="absolute inset-0 pointer-events-none z-0 hidden md:block"
          style={{
            background: `radial-gradient(circle 600px at ${mousePos.x}% ${mousePos.y}%, rgba(168, 85, 247, 0.12) 0%, transparent 60%)`,
          }}
        />

        <div className="container mx-auto px-6 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-poppins font-extrabold mb-6 tracking-tight relative z-10"
          >
            GADGET HUB.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl mb-12 text-gray-700 max-w-3xl mx-auto font-inter relative z-10"
          >
            Premium tech — explore every angle, delivered worldwide
          </motion.p>

          <div className="h-[450px] md:h-[600px] relative mb-12">
            <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
              <ambientLight intensity={1.0} />
              <pointLight position={[10, 10, 10]} intensity={1.4} />
              <pointLight position={[-10, 5, -10]} intensity={0.7} color="#a78bfa" />
              <GadgetModel />
              <OrbitControls
                enableZoom={false}
                autoRotate
                autoRotateSpeed={1.2}
                enablePan={false}
              />
            </Canvas>
          </div>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(168, 85, 247, 0.3)" }}
            whileTap={{ scale: 0.98 }}
            className="px-12 py-6 bg-purple-600 text-white rounded-full text-xl font-semibold shadow-lg hover:bg-purple-700 transition-colors font-poppins relative z-10"
          >
            Shop Now
          </motion.button>
        </div>

        <div className="absolute bottom-0 left-0 w-full pointer-events-none">
          <svg
            viewBox="0 0 1440 180"
            preserveAspectRatio="none"
            className="block w-full h-40 md:h-56 fill-current text-white"
          >
            <path
              d="M0,80C120,40,240,100,360,100C480,100,600,40,720,60C840,80,960,140,1080,140C1200,140,1320,80,1440,60L1440,180L0,180Z"
              className="opacity-100"
            />
            <path
              d="M0,120C80,80,160,140,240,140C320,140,400,80,480,90C560,100,640,160,720,150C800,140,880,80,960,90C1040,100,1120,160,1200,150C1280,140,1360,80,1440,100L1440,180L0,180Z"
              className="opacity-70"
            />
            <path
              d="M0,140C60,100,120,160,180,150C240,140,300,80,360,90C420,100,480,160,540,150C600,140,660,80,720,100C780,120,840,180,900,170C960,160,1020,100,1080,110C1140,120,1200,180,1260,170C1320,160,1380,100,1440,120L1440,180L0,180Z"
              className="opacity-40"
            />
          </svg>
        </div>
      </header>

      {/* Products Section */}
      <section id="products" className="bg-white py-20 md:py-32 relative z-10">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-poppins font-bold text-center mb-16"
          >
            Featured Gadgets
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow border border-gray-200"
              >
                <div className="h-64 bg-gray-50 flex items-center justify-center p-8">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-contain h-full w-full max-h-[90%] max-w-[90%]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-poppins font-semibold mb-2">{product.name}</h3>
                  <p className="text-purple-600 text-lg font-poppins font-bold">${product.price}</p>
                  <button
                    onClick={(e) => handleAddToCart(product, e)}
                    className="mt-4 w-full py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors font-inter"
                  >
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="bg-gradient-to-b from-white to-purple-50/30 py-20 md:py-32">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-poppins font-bold text-center mb-16 text-gray-900"
          >
            What Our Customers Say
          </motion.h2>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  className="flex-[0_0_100%] md:flex-[0_0_45%] lg:flex-[0_0_32%] min-w-0"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="bg-white rounded-2xl p-8 shadow-xl border border-purple-100/50 hover:border-purple-300 transition-all duration-300 h-full flex flex-col">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="relative">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-purple-400 shadow-md"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-purple-600 text-white rounded-full p-1">
                          <Star size={14} fill="white" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-poppins font-semibold text-lg">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600 font-inter">{testimonial.role}</p>
                      </div>
                    </div>

                    <div className="flex mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} size={20} fill="#9333ea" className="text-purple-600" />
                      ))}
                    </div>

                    <p className="text-gray-700 leading-relaxed flex-1 font-inter">"{testimonial.text}"</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flash Sale Countdown Banner - after Testimonials */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-6 mt-12 mb-12"
      >
        <motion.div
          animate={{ rotate: [0, 1.2, -1.2, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="bg-gradient-to-r from-purple-100 via-purple-200/60 to-purple-100 rounded-2xl p-6 md:p-8 shadow-lg border border-purple-300/30 text-center relative overflow-hidden flex flex-col md:flex-row items-center gap-6 md:gap-12"
        >
          {/* MacBook image on left */}
          <div className="w-full md:w-1/3">
            <img
              src="/images/Macbookair.jpg"
              alt="MacBook Air M3 Flash Sale"
              className="w-full h-auto rounded-xl shadow-md object-cover opacity-90"
            />
          </div>

          {/* Text content */}
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl font-bold text-purple-900 mb-3">
              Flash Sale – Limited Stock!
            </h3>
            <p className="text-base md:text-lg text-purple-800 mb-4">
              MacBook Air M3 & AirPods Pro 2 at special prices – ends in:
            </p>
            <div className="flex justify-center gap-3 md:gap-6 text-2xl md:text-4xl font-bold text-purple-950">
              <span>{String(hours).padStart(2, "0")}<span className="text-lg md:text-xl font-medium">h</span></span>
              <span>{String(minutes).padStart(2, "0")}<span className="text-lg md:text-xl font-medium">m</span></span>
              <span>{String(seconds).padStart(2, "0")}<span className="text-lg md:text-xl font-medium">s</span></span>
            </div>
            <p className="text-sm text-purple-700 mt-4">
              Hurry – stock is selling fast!
            </p>

            {/* Grab Now button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 px-8 py-3 bg-purple-700 text-white rounded-full font-semibold hover:bg-purple-800 transition-colors shadow-md"
            >
              Grab Now
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* Contact Us Section */}
      <section id="contact" className="bg-white py-20 md:py-32">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-poppins font-bold text-center mb-16 text-gray-900"
          >
            Contact Us
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019766500048!2d-122.419415684681!3d37.774929779759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c8c8c8c8c%3A0x8c8c8c8c8c8c8c8c!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1630000000000"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Our Physical Store Location"
              ></iframe>
              <p className="text-center py-4 text-gray-600 font-inter">Locate our physical store here</p>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gray-50 p-8 rounded-2xl shadow-xl border border-purple-100"
            >
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 font-inter">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500 font-inter"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 font-inter">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500 font-inter"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 font-inter">
                    Your Query
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500 font-inter"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-colors font-poppins shadow-md"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-gradient-to-br from-purple-50 via-purple-100 to-purple-200 py-12 md:py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Social Icons & Description */}
            <div className="flex flex-col items-center md:items-start">
              <div className="flex gap-6 mb-6">
                <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-purple-600 transition-colors">
                  <Twitter size={24} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-purple-600 transition-colors">
                  <Facebook size={24} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-purple-600 transition-colors">
                  <Instagram size={24} />
                </a>
              </div>
              <h3 className="text-2xl font-poppins font-bold text-gray-900 mb-2">Gadget Hub</h3>
              <p className="text-gray-600 text-center md:text-left font-inter">
                Premium tech — explore every angle, delivered worldwide
              </p>
            </div>

            {/* Pages */}
            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-lg font-poppins font-semibold text-gray-900 mb-4">Pages</h4>
              <ul className="space-y-3 text-gray-600 font-inter">
                <li>
                  <button onClick={() => scrollToSection("hero")} className="hover:text-purple-600 transition-colors">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("products")} className="hover:text-purple-600 transition-colors">
                    Gadgets
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("testimonials")} className="hover:text-purple-600 transition-colors">
                    Testimonials
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("contact")} className="hover:text-purple-600 transition-colors">
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-lg font-poppins font-semibold text-gray-900 mb-4">Legal</h4>
              <ul className="space-y-3 text-gray-600 font-inter">
                <li>
                  <a href="/privacy-policy" className="hover:text-purple-600 transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms-of-service" className="hover:text-purple-600 transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>

            {/* Empty column for balance on desktop */}
            <div className="hidden md:block" />
          </div>

          {/* Bottom line */}
          <div className="mt-12 pt-8 border-t border-purple-200/50 text-center text-sm text-gray-600 font-inter">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <span>
                <Copyright size={16} className="inline mr-1" /> Xava Labs. All rights reserved.
              </span>

              {/* Pulsating "All systems operational" pill */}
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center gap-2 bg-green-100 text-green-800 px-5 py-2 rounded-full border border-green-300 shadow-sm"
              >
                <motion.div
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-3 h-3 bg-green-500 rounded-full"
                />
                All systems operational
              </motion.div>

              <span>
                Made with{" "}
                <a
                  href="https://nullshot.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-600 hover:text-purple-800 underline transition-colors"
                >
                  Nullshot
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}