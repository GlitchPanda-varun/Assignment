"use client";

import { campusHighlights } from "@/lib/data";
import { motion } from "framer-motion";
import {
  Library,
  Home,
  FlaskConical,
  Dumbbell,
  Wifi,
  Rocket,
  Server,
  HeartPulse,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Library,
  Home,
  FlaskConical,
  Dumbbell,
  Wifi,
  Rocket,
  Server,
  HeartPulse,
};

export function Campus() {
  return (
    <section id="campus" className="py-20 sm:py-28">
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
            Campus Life
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            World-Class{" "}
            <span className="text-amber-400">Infrastructure</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            A 250+ acre campus equipped with everything you need for academic
            and personal growth.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {campusHighlights.map((item, i) => {
            const Icon = iconMap[item.icon] || Library;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(0.05 * i, 0.3),
                }}
                className={`group relative overflow-hidden rounded-xl border border-white/10 bg-card/50 p-6 transition-all duration-300 hover:border-amber-500/20 hover:bg-amber-500/5 ${item.span}`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                  <Icon className="h-5 w-5 text-amber-500" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
