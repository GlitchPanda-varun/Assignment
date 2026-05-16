"use client";

import { leadership } from "@/lib/data";
import { motion } from "framer-motion";
import { User, ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Leadership() {
  return (
    <section className="py-20 sm:py-28">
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
            Leadership
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Guiding{" "}
            <span className="text-amber-400">Vision</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:max-w-4xl lg:mx-auto">
          {leadership.map((leader, i) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="rounded-xl border border-white/10 bg-card/50 p-6 text-center transition-colors hover:border-amber-500/20"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/10 ring-2 ring-amber-500/20">
                <User className="h-10 w-10 text-amber-500" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{leader.name}</h3>
              <p className="text-sm text-amber-400">{leader.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {leader.description}
              </p>
              <Link
                href="https://www.mmmut.ac.in/Vice-Chancellor.aspx"
                target="_blank"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "mt-4 text-amber-500 hover:text-amber-400"
                )}
              >
                View Message
                <ExternalLink className="ml-1 h-3 w-3" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
