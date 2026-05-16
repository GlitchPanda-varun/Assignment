"use client";

import { buttonVariants } from "@/components/ui/button";
import { Particles } from "@/components/magicui/particles";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-gradient-to-b from-slate-950 via-indigo-950/80 to-background pt-16">
      {/* Particles background */}
      <Particles
        className="absolute inset-0"
        quantity={80}
        color="#f59e0b"
        size={0.5}
        staticity={30}
        ease={80}
      />

      {/* Gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm text-amber-300">
            <MapPin className="h-3.5 w-3.5" />
            <span>Gorakhpur, Uttar Pradesh</span>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span className="text-white">Madan Mohan Malaviya</span>
          <br />
          <span className="bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
            University of Technology
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mx-auto mt-6 max-w-2xl text-base text-slate-400 sm:text-lg md:text-xl"
        >
          Shaping future engineers and leaders since 1962. A premier state
          university ranked{" "}
          <span className="font-semibold text-amber-400">#60 in Engineering</span>{" "}
          by NIRF 2025.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <Link
            href="#programmes"
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-xl shadow-amber-500/25 hover:from-amber-600 hover:to-amber-700 sm:w-auto"
            )}
          >
            Explore Programmes
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <Link
            href="https://www.mmmut.ac.in/A_UG.aspx"
            target="_blank"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "w-full border-white/20 text-white hover:bg-white/10 sm:w-auto"
            )}
          >
            Apply Now
          </Link>
        </motion.div>

        {/* Quick stat pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3 text-sm"
        >
          {[
            "NIRF #60 Engineering",
            "NAAC Accredited",
            "250+ Acre Campus",
            "1100+ Placements",
          ].map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-slate-300"
            >
              {pill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
