"use client";

import { departments } from "@/lib/data";
import { motion } from "framer-motion";
import {
  Monitor,
  Globe,
  Cpu,
  Zap,
  Cog,
  Building2,
  FlaskConical,
  Atom,
  Beaker,
  Pi,
  BarChart3,
  BookOpen,
  Pill,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Monitor,
  Globe,
  Cpu,
  Zap,
  Cog,
  Building2,
  FlaskConical,
  Atom,
  Beaker,
  Pi,
  BarChart3,
  BookOpen,
  Pill,
};

export function Departments() {
  return (
    <section id="departments" className="py-20 sm:py-28">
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
            Academic Departments
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            13 Departments of{" "}
            <span className="text-amber-400">Excellence</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From core engineering to emerging sciences and management — explore
            our comprehensive range of academic disciplines.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept, i) => {
            const Icon = iconMap[dept.icon] || Monitor;
            return (
              <motion.div
                key={dept.shortName}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(0.05 * i, 0.3) }}
                className={`group relative overflow-hidden rounded-xl border bg-gradient-to-br ${dept.color} ${dept.borderColor} p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
              >
                <div className="flex items-start justify-between">
                  <Icon className="h-8 w-8 text-foreground/80" />
                  <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    {dept.shortName}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold leading-snug">
                  {dept.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {dept.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
