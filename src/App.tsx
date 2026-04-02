/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Play, 
  Cpu, 
  Zap, 
  Shield, 
  Star, 
  Check, 
  Plus, 
  Minus,
  Menu,
  X,
  ArrowRight,
  Monitor,
  Smartphone,
  Layers
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---
interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}

interface FAQItem {
  question: string;
  answer: string;
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Store', href: '#' },
    { name: 'Mac', href: '#' },
    { name: 'iPad', href: '#' },
    { name: 'iPhone', href: '#' },
    { name: 'Support', href: '#' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "glass h-12" : "bg-transparent h-14"
    )}>
      <div className="max-w-5xl mx-auto px-4 h-full flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="/" className="font-display font-bold text-xl tracking-tight">AURA</a>
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xs font-medium text-apple-black/70 hover:text-apple-black transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="hidden md:block text-xs font-medium text-apple-black/70 hover:text-apple-black">
            Search
          </button>
          <button className="bg-apple-black text-white text-xs px-3 py-1 rounded-full font-medium hover:bg-apple-black/80 transition-all">
            Buy Now
          </button>
          <button 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-6 md:hidden flex flex-col gap-4 shadow-xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-medium border-b border-gray-50 pb-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={containerRef} className="relative h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-white">
      <motion.div 
        style={{ scale, opacity, y }}
        className="text-center z-10 px-4"
      >
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-apple-blue font-semibold text-sm tracking-widest uppercase mb-4 block"
        >
          Introducing Aura Pro
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl md:text-7xl font-display font-bold tracking-tight text-apple-black mb-6 text-balance"
        >
          Power. Simplicity.<br />Revolution.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto mb-10 text-balance"
        >
          The most powerful workstation ever built for creators. <br className="hidden md:block" />
          Faites tout. Sans ralentir.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="bg-apple-blue text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-blue-700 transition-all flex items-center gap-2 group">
            Buy Now <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="text-apple-blue font-semibold text-lg hover:underline flex items-center gap-2">
            Learn more <ArrowRight size={20} />
          </button>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute bottom-0 w-full max-w-6xl mx-auto px-4"
      >
        <div className="relative aspect-video rounded-t-3xl overflow-hidden shadow-2xl border-x border-t border-gray-200 bg-gray-50">
          <img 
            src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=2000" 
            alt="Aura Workstation" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
};

const Benefits = () => {
  const features: Feature[] = [
    {
      title: "M3 Ultra Chip",
      description: "Unprecedented speed for the most demanding creative workflows.",
      icon: <Cpu className="text-apple-blue" size={32} />
    },
    {
      title: "All-Day Battery",
      description: "Up to 22 hours of battery life. Go further than ever before.",
      icon: <Zap className="text-orange-500" size={32} />
    },
    {
      title: "Pro Security",
      description: "Advanced encryption and privacy features built into every layer.",
      icon: <Shield className="text-green-500" size={32} />
    }
  ];

  return (
    <section className="py-24 bg-apple-gray">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="mb-6">{feature.icon}</div>
              <h3 className="text-2xl font-display font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const VideoSection = () => {
  return (
    <section className="py-24 bg-black text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold mb-8 tracking-tight"
            >
              See it in action.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-400 mb-10"
            >
              Experience the fluid interaction and breathtaking performance that defines the Aura experience.
            </motion.p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 bg-white text-black px-6 py-3 rounded-full font-semibold"
            >
              <Play fill="black" size={20} /> Watch the film
            </motion.button>
          </div>
          <div className="flex-1 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-square rounded-3xl overflow-hidden bg-gray-900 border border-white/10"
            >
              <img 
                src="https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=1000" 
                alt="Product Demo" 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-all">
                  <Play fill="white" size={32} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials: Testimonial[] = [
    {
      name: "Sarah Chen",
      role: "Lead Designer at Meta",
      content: "Aura has completely transformed my workflow. The speed is unlike anything I've ever experienced.",
      rating: 5
    },
    {
      name: "Marcus Thorne",
      role: "Film Director",
      content: "Editing 8K video is finally as smooth as it should be. It's a game changer for the industry.",
      rating: 5
    },
    {
      name: "Elena Rodriguez",
      role: "Software Architect",
      content: "The build times are cut in half. I can focus on creating instead of waiting for compilers.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Loved by professionals.</h2>
          <p className="text-gray-500 text-lg">Join over 2 million creators worldwide.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl border border-gray-100 bg-gray-50/50"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#FFD700" color="#FFD700" />
                ))}
              </div>
              <p className="text-lg italic mb-6 text-apple-black">"{t.content}"</p>
              <div>
                <p className="font-bold">{t.name}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Comparison = () => {
  const specs = [
    { name: "Processor", aura: "M3 Ultra (24-core)", other: "Intel i9 (16-core)" },
    { name: "Memory", aura: "Up to 128GB", other: "Up to 64GB" },
    { name: "Storage", aura: "Up to 8TB SSD", other: "Up to 4TB SSD" },
    { name: "Battery", aura: "22 Hours", other: "12 Hours" },
    { name: "Display", aura: "Liquid Retina XDR", other: "Standard 4K" },
  ];

  return (
    <section className="py-24 bg-apple-gray">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-display font-bold mb-12 text-center">Compare the difference.</h2>
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="p-6 font-medium text-gray-400">Feature</th>
                <th className="p-6 font-bold text-apple-blue">Aura Pro</th>
                <th className="p-6 font-medium text-gray-500">Competitors</th>
              </tr>
            </thead>
            <tbody>
              {specs.map((spec, i) => (
                <tr key={spec.name} className={cn("border-b border-gray-50", i === specs.length - 1 && "border-0")}>
                  <td className="p-6 font-medium">{spec.name}</td>
                  <td className="p-6 font-semibold flex items-center gap-2">
                    <Check size={18} className="text-apple-blue" /> {spec.aura}
                  </td>
                  <td className="p-6 text-gray-500">{spec.other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "What makes the M3 Ultra chip special?",
      answer: "The M3 Ultra chip uses a revolutionary 3nm process, packing 134 billion transistors for unprecedented performance and efficiency."
    },
    {
      question: "Is the Aura Pro compatible with my existing software?",
      answer: "Yes, Aura Pro runs all major creative applications natively, including Adobe Creative Cloud, Final Cut Pro, and Logic Pro."
    },
    {
      question: "What is the return policy?",
      answer: "We offer a 14-day no-questions-asked return policy. If you're not completely satisfied, we'll give you a full refund."
    },
    {
      question: "Does it come with a warranty?",
      answer: "Every Aura Pro comes with a one-year limited warranty and up to 90 days of complimentary technical support."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-display font-bold mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-100 pb-4">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-4 text-left font-semibold text-lg hover:text-apple-blue transition-colors"
              >
                {faq.question}
                {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 text-gray-500 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-apple-gray pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div>
            <h4 className="font-bold mb-6">Shop and Learn</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:underline">Store</a></li>
              <li><a href="#" className="hover:underline">Mac</a></li>
              <li><a href="#" className="hover:underline">iPad</a></li>
              <li><a href="#" className="hover:underline">iPhone</a></li>
              <li><a href="#" className="hover:underline">Watch</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:underline">Aura Music</a></li>
              <li><a href="#" className="hover:underline">Aura TV+</a></li>
              <li><a href="#" className="hover:underline">Aura Fitness+</a></li>
              <li><a href="#" className="hover:underline">iCloud</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Aura Values</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:underline">Accessibility</a></li>
              <li><a href="#" className="hover:underline">Environment</a></li>
              <li><a href="#" className="hover:underline">Privacy</a></li>
              <li><a href="#" className="hover:underline">Supplier Responsibility</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">About Aura</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:underline">Newsroom</a></li>
              <li><a href="#" className="hover:underline">Aura Leadership</a></li>
              <li><a href="#" className="hover:underline">Career Opportunities</a></li>
              <li><a href="#" className="hover:underline">Investors</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>Copyright © 2026 Aura Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Use</a>
            <a href="#" className="hover:underline">Sales and Refunds</a>
            <a href="#" className="hover:underline">Legal</a>
            <a href="#" className="hover:underline">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 800);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-6 left-0 right-0 z-40 px-4 md:hidden"
        >
          <div className="glass p-4 rounded-2xl flex items-center justify-between shadow-2xl border border-white/20">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Aura Pro</p>
              <p className="font-bold">From $1,999</p>
            </div>
            <button className="bg-apple-blue text-white px-6 py-2 rounded-full font-bold text-sm">
              Buy Now
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        
        {/* Storytelling Section 1 */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="flex-1 order-2 md:order-1">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="rounded-3xl overflow-hidden shadow-xl"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?auto=format&fit=crop&q=80&w=1000" 
                    alt="Design process" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
              <div className="flex-1 order-1 md:order-2">
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">Designed for the bold.</h2>
                <p className="text-xl text-gray-500 leading-relaxed mb-8">
                  Every curve, every pixel, every interaction has been refined to perfection. Aura isn't just a tool; it's an extension of your creative mind.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 bg-apple-blue/10 p-2 rounded-lg">
                      <Monitor className="text-apple-blue" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold">Stunning Display</h4>
                      <p className="text-gray-500">1600 nits peak brightness. 1 billion colors.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="mt-1 bg-orange-500/10 p-2 rounded-lg">
                      <Layers className="text-orange-500" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold">Multitasking Reimagined</h4>
                      <p className="text-gray-500">Switch between apps with zero latency.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <VideoSection />
        <Comparison />
        <Testimonials />
        <FAQ />

        {/* Final CTA */}
        <section className="py-32 bg-apple-gray text-center overflow-hidden relative">
          <div className="max-w-4xl mx-auto px-4 relative z-10">
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tight">Ready for the future?</h2>
            <p className="text-2xl text-gray-500 mb-12">Get Aura Pro starting at $1,999 or $166.58/mo. for 12 mo.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="bg-apple-blue text-white px-10 py-4 rounded-full font-bold text-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl">
                Buy Now
              </button>
              <button className="bg-white text-apple-black px-10 py-4 rounded-full font-bold text-xl hover:bg-gray-50 transition-all border border-gray-200">
                Contact Sales
              </button>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-apple-blue/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
        </section>
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
