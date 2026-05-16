"use client";

import { programmes } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Clock, Users } from "lucide-react";

export function Programmes() {
  return (
    <section
      id="programmes"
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
            Academic Programmes
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Programmes That{" "}
            <span className="text-amber-400">Shape Careers</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Choose from undergraduate, postgraduate, and doctoral programmes
            across engineering, sciences, management, and more.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10"
        >
          <Tabs defaultValue="ug" className="w-full">
            <div className="flex justify-center">
              <TabsList className="grid w-full max-w-md grid-cols-3 bg-white/5">
                <TabsTrigger value="ug">Undergraduate</TabsTrigger>
                <TabsTrigger value="pg">Postgraduate</TabsTrigger>
                <TabsTrigger value="phd">Doctoral</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="ug" className="mt-8">
              <div className="grid gap-3 sm:grid-cols-2">
                {programmes.ug.map((p) => (
                  <div
                    key={p.name}
                    className="flex items-center justify-between rounded-lg border border-white/10 bg-card/50 p-4 transition-colors hover:border-amber-500/30"
                  >
                    <div className="flex-1 pr-3">
                      <h4 className="text-sm font-medium">{p.name}</h4>
                      <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {p.duration}
                        </span>
                        {p.seats && (
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {p.seats} seats
                          </span>
                        )}
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="shrink-0 bg-amber-500/10 text-amber-400"
                    >
                      UG
                    </Badge>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="pg" className="mt-8">
              <div className="grid gap-3 sm:grid-cols-2">
                {programmes.pg.map((p) => (
                  <div
                    key={p.name}
                    className="flex items-center justify-between rounded-lg border border-white/10 bg-card/50 p-4 transition-colors hover:border-purple-500/30"
                  >
                    <div className="flex-1 pr-3">
                      <h4 className="text-sm font-medium">{p.name}</h4>
                      <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {p.duration}
                        </span>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="shrink-0 bg-purple-500/10 text-purple-400"
                    >
                      PG
                    </Badge>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="phd" className="mt-8">
              <div className="grid gap-3 sm:grid-cols-2">
                {programmes.phd.map((p) => (
                  <div
                    key={p.name}
                    className="flex items-center justify-between rounded-lg border border-white/10 bg-card/50 p-4 transition-colors hover:border-rose-500/30"
                  >
                    <div className="flex-1 pr-3">
                      <h4 className="text-sm font-medium">{p.name}</h4>
                      <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {p.duration}
                        </span>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="shrink-0 bg-rose-500/10 text-rose-400"
                    >
                      Ph.D.
                    </Badge>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
