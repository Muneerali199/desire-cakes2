"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Lenis from "lenis";

const products = [
  {
    id: 1,
    name: "Strawberry Dream",
    category: "Bento Cake",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=800&fit=crop",
    price: "$45"
  },
  {
    id: 2,
    name: "Chocolate Bliss",
    category: "Celebration Cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=800&fit=crop",
    price: "$85"
  },
  {
    id: 3,
    name: "Matcha Cloud",
    category: "Pastry",
    image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=600&h=800&fit=crop",
    price: "$35"
  },
  {
    id: 4,
    name: "Vanilla Bean",
    category: "Bento Cake",
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=600&h=800&fit=crop",
    price: "$40"
  },
  {
    id: 5,
    name: "Berry Surprise",
    category: "Celebration Cake",
    image: "https://images.unsplash.com/photo-1563729768-6af7c46b6eb5?w=600&h=800&fit=crop",
    price: "$75"
  },
  {
    id: 6,
    name: "Lemon Tart",
    category: "Pastry",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&h=800&fit=crop",
    price: "$28"
  }
];

const instagramImages = [
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=400&h=400&fit=crop"
];

function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  
  const [isHovering, setIsHovering] = useState(false);
  const [isImageHover, setIsImageHover] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 12);
      cursorY.set(e.clientY - 12);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('a, button, [data-cursor="hover"]');
      const isImage = target.closest('[data-cursor="image"]') || 
                      target.tagName === 'IMG';
      
      setIsHovering(!!isInteractive);
      setIsImageHover(!!isImage);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        className="custom-cursor"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
        }}
        animate={{
          scale: isImageHover ? 4 : isHovering ? 1.2 : 1,
          backgroundColor: isImageHover ? "rgba(248, 225, 231, 0.9)" : "rgba(248, 225, 231, 0.7)",
        }}
        transition={{ duration: 0.2 }}
      >
        {isImageHover && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full h-full flex items-center justify-center text-charcoal"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="M21 21l-4.35-4.35"/>
              <path d="M11 8v6M8 11h6"/>
            </svg>
          </motion.div>
        )}
      </motion.div>
      
      <motion.div
        className="custom-cursor"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
        }}
        animate={{
          scale: isImageHover ? 4 : isHovering ? 1.2 : 1,
          opacity: isImageHover ? 1 : 0.5,
        }}
        transition={{ duration: 0.2 }}
      >
        {!isImageHover && (
          <div className="w-3 h-3 rounded-full bg-blush blur-sm" />
        )}
      </motion.div>
    </>
  );
}

function FloatingDecoration({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      animate={{
        y: [-20, 20, -20],
        rotate: [0, 10, 0, -10, 0],
        scale: [1, 1.1, 1, 0.9, 1],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsVisible(currentScrollY < lastScrollY.current || currentScrollY < 50);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Home", "Menu", "Process", "Contact"];

  return (
    <motion.nav
      className="fixed top-5 left-1/2 -translate-x-1/2 z-50"
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3 }}
    >
      <div className="glass px-8 py-4 rounded-full soft-shadow">
        <ul className="flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="relative text-charcoal font-body text-sm font-medium hover:text-charcoal/70 transition-colors"
                data-cursor="hover"
              >
                {item}
                <motion.span
                  className="absolute -bottom-1 left-0 h-0.5 bg-blush rounded-full"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}

function HeroSection() {
  return (
    <section id="home" className="min-h-screen relative overflow-hidden flex items-center">
      <div className="absolute inset-0">
        <FloatingDecoration className="top-20 left-10 w-32 h-32 bg-blush/30 rounded-full blur-3xl" delay={0} />
        <FloatingDecoration className="top-40 right-20 w-48 h-48 bg-matcha/40 rounded-full blur-3xl" delay={1} />
        <FloatingDecoration className="bottom-40 left-1/4 w-24 h-24 bg-blush/20 rounded-full blur-2xl" delay={2} />
        <FloatingDecoration className="top-1/3 right-1/3 w-16 h-16 bg-matcha/30 rounded-full blur-xl" delay={0.5} />
        
        <motion.div
          className="absolute top-16 right-32 w-20 h-20"
          animate={{ y: [-15, 15, -15], rotate: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M50 10 Q70 30 50 50 Q30 70 50 90 Q70 70 50 50 Q30 30 50 10"
              fill="none"
              stroke="#F8E1E7"
              strokeWidth="2"
            />
          </svg>
        </motion.div>
        
        <motion.div
          className="absolute bottom-32 left-16 w-16 h-16"
          animate={{ y: [-10, 10, -10], rotate: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="30" fill="none" stroke="#E3E9D2" strokeWidth="2" strokeDasharray="5 5" />
          </svg>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span
              className="inline-block font-script text-5xl lg:text-7xl mb-4"
              style={{ color: "#E8A4B8" }}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Desire
            </motion.span>
            
            <h1 className="font-display text-5xl lg:text-7xl xl:text-8xl font-bold text-charcoal leading-tight mb-6">
              Sweetening Your
              <br />
              <span className="text-gradient" style={{ WebkitTextFillColor: "#D4889A" }}>Best Moments</span>
            </h1>
            
            <p className="font-body text-lg text-gray max-w-md mb-8">
              Custom cakes crafted with love, designed to make your celebrations unforgettable. 
              Every slice tells a story.
            </p>
            
            <motion.button
              className="bg-blush text-charcoal font-body font-medium px-8 py-4 rounded-full soft-shadow hover:shadow-lg transition-shadow"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              data-cursor="hover"
            >
              Explore Our Creations
            </motion.button>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          >
            <motion.div
              className="relative z-10"
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-blush/50 to-matcha/50 rounded-[40px] blur-2xl" />
                <div className="relative rounded-[40px] overflow-hidden soft-shadow">
                  <img
                    src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=700&h=900&fit=crop"
                    alt="Beautiful custom cake"
                    className="w-full h-[500px] lg:h-[600px] object-cover"
                    data-cursor="image"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -left-6 glass px-6 py-4 rounded-2xl soft-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              <p className="font-script text-2xl" style={{ color: "#D4889A" }}>100+</p>
              <p className="font-body text-sm text-gray">Happy Customers</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B6B6B" strokeWidth="2">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  );
}

function BestsellersSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [constraint, setConstraint] = useState(0);

  useEffect(() => {
    if (carouselRef.current) {
      const scrollWidth = carouselRef.current.scrollWidth;
      const containerWidth = carouselRef.current.offsetWidth;
      setConstraint(scrollWidth - containerWidth);
    }
  }, []);

  const handleDrag = (_: unknown, info: { point: { x: number }; delta: { x: number } }) => {
    if (carouselRef.current) {
      const skew = info.delta.x * 0.1;
      carouselRef.current.style.transform = `skewX(${skew}deg)`;
    }
  };

  const handleDragEnd = () => {
    if (carouselRef.current) {
      carouselRef.current.style.transform = "skewX(0deg)";
    }
  };

  return (
    <section id="menu" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-vanilla to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-vanilla to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="font-script text-4xl text-blush block mb-4">Our Menu</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-charcoal">
            Customer Favorites
          </h2>
        </motion.div>

        <motion.div
          ref={carouselRef}
          className="overflow-hidden cursor-grab active:cursor-grabbing py-8"
          drag="x"
          dragConstraints={{ left: -constraint, right: 0 }}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          style={{ x }}
        >
          <div className="flex gap-8 px-4" style={{ width: "max-content" }}>
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                className="flex-shrink-0 w-72 lg:w-80"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="group relative perspective-1000"
                  whileHover={{ 
                    y: -15,
                    rotateX: 5,
                    rotateY: -5,
                    transition: { duration: 0.3 }
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative rounded-[32px] overflow-hidden soft-shadow bg-white">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-80 lg:h-96 object-cover"
                      data-cursor="image"
                      draggable={false}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <motion.button
                        className="w-full bg-white/90 backdrop-blur-sm text-charcoal font-body font-medium py-3 rounded-full"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        data-cursor="hover"
                      >
                        View Details
                      </motion.button>
                    </div>
                  </div>
                  
                  <div className="mt-6 text-center">
                    <span className="font-body text-sm text-gray uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-charcoal mt-1">
                      {product.name}
                    </h3>
                    <p className="font-body font-medium mt-1" style={{ color: "#D4889A" }}>{product.price}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.p
          className="text-center font-body text-gray mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          ✦ Drag to explore more ✦
        </motion.p>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="6" y="10" width="36" height="28" rx="4" />
          <path d="M6 18h36" />
          <circle cx="12" cy="14" r="1.5" fill="currentColor" />
          <circle cx="18" cy="14" r="1.5" fill="currentColor" />
          <circle cx="24" cy="14" r="1.5" fill="currentColor" />
          <path d="M16 28c0-4 3-6 6-6s6 2 6 6" />
        </svg>
      ),
      title: "DM on Instagram",
      description: "Send us a message with your vision"
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M24 4c-8 0-14 6-14 14 0 10 14 26 14 26s14-16 14-26c0-8-6-14-14-14z" />
          <circle cx="24" cy="18" r="6" />
        </svg>
      ),
      title: "Choose Flavor",
      description: "Select from our signature flavors"
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="8" y="6" width="32" height="36" rx="4" />
          <path d="M16 6V2M32 6V2M8 16h32" />
          <path d="M16 24l4 8 4-8 4 8 4-8" />
        </svg>
      ),
      title: "Pick Up",
      description: "Collect your cake fresh & ready"
    }
  ];

  return (
    <section id="process" className="py-32 relative">
      <div className="wavy-divider" style={{ transform: "rotate(180deg)", bottom: 0, top: "auto" }}>
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>

      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-vanilla to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="font-script text-4xl text-blush block mb-4">How It Works</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-charcoal">
            The Ordering Process
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              className="relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col items-center text-center">
                <motion.div
                  className="w-24 h-24 glass rounded-full flex items-center justify-center mb-6 soft-shadow"
                  style={{ color: "#8FA669" }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  {step.icon}
                </motion.div>
                
                <div className="relative">
                  <motion.span
                    className="absolute -top-8 -left-8 font-display text-6xl"
                    style={{ color: "rgba(212, 136, 154, 0.4)" }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.2 }}
                    viewport={{ once: true }}
                  >
                    {index + 1}
                  </motion.span>
                  <h3 className="font-display text-2xl font-semibold text-charcoal mb-3 relative z-10">
                    {step.title}
                  </h3>
                </div>
                
                <p className="font-body text-gray">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <motion.div
                  className="hidden md:block absolute top-12 left-[calc(50%+60px)] w-[calc(100%-120px)] h-0.5 bg-gradient-to-r from-blush to-matcha"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ delay: 0.5 + index * 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                  style={{ transformOrigin: "left" }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="py-24 bg-matcha relative overflow-hidden">
      <div className="absolute inset-0">
        <FloatingDecoration className="top-20 left-10 w-40 h-40 bg-vanilla/40 rounded-full blur-3xl" delay={0} />
        <FloatingDecoration className="bottom-20 right-10 w-32 h-32 bg-blush/30 rounded-full blur-2xl" delay={1} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="font-script text-3xl block mb-4" style={{ color: "#C9D4A8" }}>Stay Connected</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-charcoal mb-8">
            Follow the sweetness
          </h2>
          
          <motion.a
            href="https://instagram.com/_desire_cakes_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-blush text-charcoal font-body font-medium px-10 py-5 rounded-full soft-shadow"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.98 }}
            data-cursor="hover"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            @_desire_cakes_
          </motion.a>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {instagramImages.map((image, index) => (
            <motion.div
              key={index}
              className="relative aspect-square rounded-[24px] overflow-hidden soft-shadow group"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={image}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover"
                data-cursor="image"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center pt-12 border-t border-charcoal/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="font-script text-2xl text-charcoal/60 mb-4">Desire Cakes</p>
          <p className="font-body text-sm text-gray">
            © 2024 Desire Cakes. All rights reserved. Made with 💖
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="bg-vanilla min-h-screen">
      <CustomCursor />
      <Navbar />
      <HeroSection />
      <BestsellersSection />
      <ProcessSection />
      <Footer />
    </main>
  );
}
