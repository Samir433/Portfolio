"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import { DATA } from "@/app/lib/data";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden px-6 py-20 sm:py-28">
      <div aria-hidden="true" className="hero-orb absolute -right-48 top-8 h-[28rem] w-[28rem] opacity-40" />

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="section-kicker mb-4">01 / About</p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            I turn complex ideas into <span className="text-gradient">useful AI.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {DATA.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {DATA.skills.slice(0, 3).map((skill) => (
              <span
                key={skill.category}
                className="rounded-full border border-primary/15 bg-background/70 px-3.5 py-1.5 text-sm font-medium text-foreground shadow-sm"
              >
                {skill.category}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="group shadow-lg shadow-primary/20">
              <Link href="#contact">
                Let&apos;s connect
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#experience">Explore experience</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2rem] border border-primary/10 sm:-inset-5"
          />

          <Card className="relative overflow-hidden border-primary/15 bg-card/90 p-6 shadow-2xl shadow-primary/10 sm:p-8">
            <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <p className="section-kicker">Education</p>
                  <h3 className="mt-1 text-xl font-bold">{DATA.education.degree}</h3>
                </div>
              </div>
              <span className="rounded-xl border border-primary/15 bg-primary/5 px-3 py-2 text-sm font-bold text-primary">
                {DATA.education.result}
              </span>
            </div>

            <p className="relative mt-6 text-base font-medium text-muted-foreground">
              {DATA.education.institution}
            </p>

            <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5 text-sm">
              <span className="text-muted-foreground">{DATA.education.period}</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                <Sparkles className="h-4 w-4" />
                Engineering foundation
              </span>
            </div>
          </Card>

          <div className="relative mt-4 grid grid-cols-2 gap-4">
            {DATA.highlights.slice(0, 2).map((highlight, index) => (
              <motion.div
                key={highlight.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + index * 0.1, duration: 0.45 }}
                className="glass-panel rounded-2xl p-4 sm:p-5"
              >
                <p className="text-2xl font-bold tracking-tight text-gradient sm:text-3xl">
                  {highlight.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{highlight.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
