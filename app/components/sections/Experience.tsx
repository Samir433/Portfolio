"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Sparkles } from "lucide-react";
import { Card, CardTitle } from "@/app/components/ui/card";
import { DATA } from "@/app/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-secondary/25 px-6 py-20 sm:py-24">
      <div aria-hidden="true" className="hero-orb absolute -left-52 top-24 h-[30rem] w-[30rem] opacity-30" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 flex flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="section-kicker mb-3">02 / Experience</p>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Where I&apos;ve made an impact</h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:text-right">
            A path from applied machine-learning research to building and shipping production AI systems.
          </p>
        </motion.div>

        <div className="space-y-4 sm:space-y-5">
          {DATA.experience.map((item, index) => (
            <motion.div
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 110, damping: 20, delay: index * 0.07 }}
            >
              <Card className="relative overflow-hidden border-primary/10 bg-background/75 p-0 shadow-sm">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary via-primary/70 to-cyan-400"
                />
                <div className="grid gap-5 p-5 pl-7 sm:gap-7 sm:p-7 sm:pl-9 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center lg:gap-10">
                  <div>
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
                        {item.period}
                      </span>
                      {item.period.includes("Present") && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Current
                        </span>
                      )}
                    </div>
                    <CardTitle className="text-xl font-bold leading-snug sm:text-2xl">{item.role}</CardTitle>
                    <p className="mt-2 flex items-center gap-2 text-sm font-medium text-primary">
                      <Briefcase className="h-4 w-4 shrink-0" />
                      {item.company}
                    </p>
                  </div>

                  <div className="border-t border-border/70 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.description}
                    </p>
                    {index === 0 && (
                      <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary/5 px-3 py-2 text-xs font-medium text-primary">
                        <Sparkles className="h-4 w-4" />
                        Production AI · Forecasting · Backend
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
