"use client";
import React from 'react';
import { DATA } from '@/app/lib/data';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="border-t border-border/70 bg-background/70 py-8 backdrop-blur"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {DATA.name}. All rights reserved.
        </p>
        
        <div className="flex items-center gap-6">
            <Link href={DATA.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-full p-2 text-muted-foreground transition-all hover:-translate-y-1 hover:bg-accent hover:text-primary">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
            </Link>
            <Link href={DATA.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-full p-2 text-muted-foreground transition-all hover:-translate-y-1 hover:bg-accent hover:text-primary">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
            </Link>
        </div>
      </div>
    </motion.footer>
  );
}
