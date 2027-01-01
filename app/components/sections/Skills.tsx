"use client";
import React from 'react';
import { DATA } from '@/app/lib/data';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';

export default function Skills() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

  return (
    <section id="skills" className="px-6 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="mb-12 text-center"
            >
                <p className="section-kicker mb-3">03 / Toolkit</p>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Skills & Expertise</h2>
            </motion.div>

            <motion.div 
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
                {DATA.skills.map((skill, index) => {
                    const Icon = skill.icon;
                    return (
                        <motion.div key={skill.category} variants={item} whileHover={{ y: -5 }} whileTap={{ scale: 0.99 }}>
                             <Card className="h-full border-primary/10 bg-card/80">
                                <CardHeader className="flex flex-row items-center gap-4 pb-3">
                                     <div className="rounded-xl bg-primary/10 p-2.5 text-primary transition-transform duration-300 group-hover:rotate-3">
                                        <Icon className="h-6 w-6" />
                                     </div>
                                     <CardTitle className="text-lg sm:text-xl">{skill.category}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2">
                                        {skill.items.map((tech) => (
                                            <span 
                                                key={tech} 
                                                className="rounded-lg border border-border/70 bg-secondary/80 px-2.5 py-1 text-xs font-medium text-secondary-foreground transition-colors hover:border-primary/30 hover:bg-primary/10 sm:text-sm"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </CardContent>
                             </Card>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    </section>
  );
}
