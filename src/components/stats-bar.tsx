"use client";

import { NumberTicker } from "@/components/magicui/number-ticker";
import { stats } from "@/lib/data";
import { motion } from "framer-motion";

export function StatsBar() {
  return (
    <section className="relative border-y border-white/10 bg-gradient-to-r from-slate-950 via-indigo-950/50 to-slate-950 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-amber-400 sm:text-3xl">
                <NumberTicker
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  delay={0.1 * i}
                />
              </div>
              <div className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
