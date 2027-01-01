"use client";
import React from 'react';
import Image from 'next/image';
import { DATA } from '@/app/lib/data';
import { Button } from '@/app/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, FileText, Github, Linkedin, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[min(900px,100svh)] items-center overflow-hidden px-6 pb-24 pt-32 sm:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className="hero-orb absolute -left-48 top-20 h-[28rem] w-[28rem] rounded-full" />
        <div className="hero-orb absolute -right-36 bottom-0 h-[32rem] w-[32rem] rounded-full opacity-60" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 md:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="flex flex-col items-start gap-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/70 px-4 py-2 text-sm font-semibold text-foreground shadow-sm backdrop-blur">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Open for opportunities
          </div>

          <div className="space-y-4">
            <h1 className="max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Hi, I&apos;m <span className="text-gradient">{DATA.name}</span>
            </h1>
            <h2 className="text-xl font-semibold text-muted-foreground sm:text-2xl">
              {DATA.role}
            </h2>
          </div>

          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {DATA.tagline}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="group h-12 px-6 shadow-lg shadow-primary/20">
              <Link href="#projects">
                Explore my work
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="icon" className="h-12 w-12" >
              <Link href={DATA.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <Github className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="icon" className="h-12 w-12">
              <Link href={DATA.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <Linkedin className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="secondary" className="h-12 px-5">
              <Link href="/Resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileText className="mr-2 h-4 w-4" />
                Resume
              </Link>
            </Button>
          </div>

          <div className="mt-5 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-border/70 pt-5">
            {DATA.highlights.map((highlight) => (
              <div key={highlight.label} className="min-w-0">
                <p className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{highlight.value}</p>
                <p className="mt-1 text-xs font-medium leading-snug text-muted-foreground sm:text-sm">{highlight.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.88, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: 'easeOut' }}
          className="relative mx-auto flex w-full max-w-[25rem] items-center justify-center md:justify-end"
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-2 rounded-full border border-dashed border-primary/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 38, ease: 'linear', repeat: Infinity }}
          />
          <motion.div
            whileHover={{ y: -7, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 240, damping: 18 }}
            className="relative m-6 w-full max-w-[19rem] rounded-full bg-gradient-to-br from-primary via-primary/50 to-cyan-400 p-1.5 shadow-2xl shadow-primary/20 sm:max-w-[22rem]"
          >
            <div className="relative aspect-square overflow-hidden rounded-full border-4 border-background bg-secondary">
              <Image
                src="/profile.jpg"
                alt={DATA.name}
                fill
                sizes="(max-width: 768px) 304px, 352px"
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="glass-panel absolute -bottom-2 left-0 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex md:-left-12"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Sparkles className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold">From data to deployment</span>
              <span className="block text-xs text-muted-foreground">AI · Backend · Forecasting</span>
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary sm:flex"
      >
        Scroll to explore
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
