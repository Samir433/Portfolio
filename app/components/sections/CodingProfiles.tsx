"use client";
import React from 'react';
import { DATA } from '@/app/lib/data';
import { motion } from 'framer-motion';
import { Card } from '@/app/components/ui/card';
import { Terminal, Code, Award, Database, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';

export default function CodingProfiles() {
    const profiles = [
        { name: "GitHub", url: DATA.social.github, icon: Terminal, color: "text-zinc-500" },
        { name: "LinkedIn", url: DATA.social.linkedin, icon: LinkIcon, color: "text-blue-600" },
        { name: "LeetCode", url: DATA.social.leetcode, icon: Code, color: "text-yellow-500" },
        { name: "Kaggle", url: DATA.social.kaggle, icon: Database, color: "text-blue-400" },
        { name: "CodeChef", url: DATA.social.codechef, icon: Code, color: "text-brown-500" },
    ];

  return (
    <section id="profiles" className="px-6 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto text-center">
         <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="mb-12 text-3xl font-bold tracking-tight sm:text-4xl"
         >
            <span className="section-kicker mb-3 block">05 / Beyond the build</span>
            Coding Profiles & Achievements
         </motion.h2>

         <div className="mb-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {profiles.map((profile, i) => (
                <motion.div
                    key={profile.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.97 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ type: 'spring', stiffness: 180, damping: 18, delay: i * 0.06 }}
                >
                    <Link href={profile.url} target="_blank" rel="noopener noreferrer" aria-label={`${profile.name} profile`}>
                        <Card className="flex h-full cursor-pointer flex-col items-center justify-center gap-3 border-primary/10 bg-card/80 p-5 transition-colors hover:bg-accent sm:p-6">
                            <profile.icon className={`h-7 w-7 transition-transform duration-300 group-hover:scale-110 ${profile.color}`} />
                            <span className="font-semibold">{profile.name}</span>
                        </Card>
                    </Link>
                </motion.div>
            ))}
         </div>

         <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {DATA.achievements.map((achievement, i) => (
                <motion.div
                    key={achievement}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ type: 'spring', stiffness: 160, damping: 18, delay: 0.15 + (i * 0.06) }}
                    className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-card/80 p-4 text-left shadow-sm"
                >
                    <div className="shrink-0 rounded-full bg-primary/10 p-2.5 text-primary">
                        <Award className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-medium leading-snug">{achievement}</span>
                </motion.div>
            ))}
         </div>
      </div>
    </section>
  );
}
