"use client";

import { placementStats, recruiters } from "@/lib/data";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { Marquee } from "@/components/magicui/marquee";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

export function Placements() {
  return (
    <section
      id="placements"
      className="border-y border-white/10 bg-gradient-to-b from-background via-slate-950/50 to-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-amber-500">
            Training & Placement
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Career-Ready{" "}
            <span className="text-amber-400">Graduates</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Our Training & Placement Cell ensures students are industry-ready
            with strong corporate partnerships and placement records.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {placementStats.map((stat, i) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-card/50 p-6 text-center"
            >
              <TrendingUp className="mx-auto mb-2 h-5 w-5 text-amber-500" />
              <div className="text-2xl font-bold text-foreground sm:text-3xl">
                <NumberTicker
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  delay={0.1 * i}
                />
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Recruiters marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12"
        >
          <p className="mb-4 text-center text-sm text-muted-foreground">
            Our students are recruited by top companies worldwide
          </p>
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
            <Marquee pauseOnHover className="[--duration:30s]">
              {recruiters.map((name) => (
                <div
                  key={name}
                  className="mx-2 flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-muted-foreground"
                >
                  {name}
                </div>
              ))}
            </Marquee>
            <Marquee pauseOnHover reverse className="mt-3 [--duration:35s]">
              {recruiters.slice().reverse().map((name) => (
                <div
                  key={`r-${name}`}
                  className="mx-2 flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-muted-foreground"
                >
                  {name}
                </div>
              ))}
            </Marquee>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
