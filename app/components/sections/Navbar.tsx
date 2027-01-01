"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { DATA } from '@/app/lib/data';
import { ThemeToggle } from '@/app/components/ui/theme-toggle';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 16);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection?.target instanceof HTMLElement) {
          setActiveSection(visibleSection.target.id);
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: [0, 0.25, 0.5, 0.75] }
    );

    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      observer.disconnect();
    };
  }, []);

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${isScrolled ? 'border-border/80 bg-background/85 shadow-lg shadow-foreground/5 backdrop-blur-xl' : 'border-transparent bg-background/60 backdrop-blur-md'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="#hero" className="group text-xl font-bold tracking-tight transition-colors hover:text-primary">
            Samir<span className="text-primary transition-colors group-hover:text-foreground">.dev</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-7 md:flex">
          {links.filter((link) => link.name !== 'Contact').map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative py-2 text-sm font-medium transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
              >
                {link.name}
                <span className={`absolute inset-x-0 bottom-0 h-0.5 origin-left rounded-full bg-primary transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </Link>
            );
          })}
          <Link
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 active:translate-y-0 active:scale-[0.98]"
          >
            Contact <ArrowUpRight className="h-4 w-4" />
          </Link>
          <ThemeToggle />
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/80 text-foreground transition-all hover:border-primary/40 hover:bg-accent active:scale-95"
            >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
        </div>
      </div>

       {/* Mobile Menu */}
       <AnimatePresence initial={false}>
        {isOpen && (
            <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                id="mobile-menu"
                className="overflow-hidden border-t border-border/70 bg-background/95 backdrop-blur-xl md:hidden"
            >
                <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
                     {links.map((link, index) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
                            className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-primary ${activeSection === link.href.slice(1) ? 'bg-accent text-primary' : 'text-foreground'}`}
                            onClick={() => setIsOpen(false)}
                        >
                        {link.name}
                        <motion.span
                          initial={{ opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.04 }}
                          className="text-muted-foreground"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </motion.span>
                        </Link>
                    ))}
                </div>
            </motion.div>
        )}
       </AnimatePresence>
       <motion.div
         className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-primary via-primary/70 to-cyan-400"
         style={{ scaleX: scrollProgress }}
       />
    </nav>
  );
}
