"use client";

import { siteConfig } from "@/lib/data";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Target, Users } from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Est. 1962",
    text: "Over 60 years of engineering excellence",
  },
  {
    icon: Target,
    title: "NIRF Ranked",
    text: "Top 100 universities in India",
  },
  {
    icon: Users,
    title: "10,000+ Alumni",
    text: "A thriving global alumni network",
  },
  {
    icon: GraduationCap,
    title: "13 Departments",
    text: "Comprehensive engineering & science education",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium uppercase tracking-widest text-amber-500">
              About the University
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              A Legacy of Engineering{" "}
              <span className="text-amber-400">Excellence</span>
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                {siteConfig.fullName}, Gorakhpur is a premier state university
                established in 2013 by an Act of U.P. State Legislature,
                inheriting the legacy of the erstwhile M.M.M. Engineering
                College, founded in 1962.
              </p>
              <p>
                Named after the great freedom fighter and educationist Pandit
                Madan Mohan Malaviya, the university is committed to providing
                quality technical education that blends strong theoretical
                foundations with practical, industry-relevant skills.
              </p>
              <p>
                Spread over a lush 250+ acre campus, MMMUT offers a complete
                ecosystem for academic excellence — from state-of-the-art
                laboratories and a central library to hostels, sports
                facilities, and an innovation incubation centre.
              </p>
            </div>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 * i }}
                className="flex flex-col rounded-xl border border-white/10 bg-card/50 p-5 backdrop-blur-sm transition-colors hover:border-amber-500/30 hover:bg-amber-500/5"
              >
                <f.icon className="mb-3 h-8 w-8 text-amber-500" />
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
