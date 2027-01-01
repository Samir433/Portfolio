"use client";
import React from 'react';
import { DATA } from '@/app/lib/data';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Github, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-secondary/30 px-6 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto">
             <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="mb-12 text-center sm:mb-16"
             >
                <p className="section-kicker mb-3">04 / Selected work</p>
                <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Featured Projects</h2>
                <p className="mx-auto max-w-2xl text-muted-foreground">
                    A selection of projects demonstrating practical AI, thoughtful engineering, and measurable impact.
                </p>
             </motion.div>

             <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
                {DATA.projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 28, scale: 0.98 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -6 }}
                        whileTap={{ scale: 0.995 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ type: 'spring', stiffness: 100, damping: 20, delay: index * 0.07 }}
                        className="flex"
                    >
                        <Card className="flex h-full w-full flex-col border-primary/10 bg-card/90">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div className="space-y-1">
                                        <CardTitle className="text-2xl">{project.title}</CardTitle>
                                        <CardDescription className="text-base mt-2">
                                            {project.description}
                                        </CardDescription>
                                    </div>
                                    <div className="shrink-0 rounded-xl bg-primary/10 p-3 text-primary transition-transform duration-300 group-hover:rotate-3">
                                        <project.icon className="h-6 w-6" />
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow space-y-4">
                                <div>
                                    <h4 className="text-sm font-semibold mb-2">Tech Stack</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((t) => (
                                            <span key={t} className="px-2 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="rounded-xl border border-primary/10 bg-primary/5 p-4">
                                    <p className="text-sm font-semibold text-primary">
                                        Impact: <span className="text-foreground font-normal">{project.impact}</span>
                                    </p>
                                </div>
                            </CardContent>
                            <CardFooter className="pt-0">
                                <Button asChild className="group w-full gap-2">
                                    <Link href={project.github} target="_blank" rel="noopener noreferrer">
                                      <Github className="h-4 w-4" />
                                      View Code
                                      <ExternalLink className="h-4 w-4 opacity-50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    </motion.div>
                ))}
             </div>
        </div>
    </section>
  );
}
