"use client";

import { latestNews, events } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { CalendarDays, Megaphone, ExternalLink } from "lucide-react";
import Link from "next/link";

export function NewsEvents() {
  return (
    <section
      id="news"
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
            Stay Updated
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            News &{" "}
            <span className="text-amber-400">Events</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10"
        >
          <Tabs defaultValue="news" className="w-full">
            <div className="flex justify-center">
              <TabsList className="grid w-full max-w-xs grid-cols-2 bg-white/5">
                <TabsTrigger value="news">
                  <Megaphone className="mr-1.5 h-3.5 w-3.5" />
                  Latest News
                </TabsTrigger>
                <TabsTrigger value="events">
                  <CalendarDays className="mr-1.5 h-3.5 w-3.5" />
                  Events
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="news" className="mt-8">
              <div className="mx-auto max-w-3xl space-y-3">
                {latestNews.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.05 * i }}
                    className="flex items-center gap-4 rounded-lg border border-white/10 bg-card/50 p-4 transition-colors hover:border-amber-500/20"
                  >
                    <div className="flex-1">
                      <h4 className="text-sm font-medium leading-snug">
                        {item.title}
                      </h4>
                      <div className="mt-1.5 flex items-center gap-2">
                        <CalendarDays className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {item.date}
                        </span>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="shrink-0 bg-amber-500/10 text-amber-400 text-xs"
                    >
                      {item.tag}
                    </Badge>
                  </motion.div>
                ))}
                <div className="pt-2 text-center">
                  <Link
                    href="https://www.mmmut.ac.in/AllRecord.aspx"
                    target="_blank"
                    className="inline-flex items-center text-sm text-amber-500 hover:text-amber-400"
                  >
                    View all news
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="events" className="mt-8">
              <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
                {events.map((event, i) => (
                  <motion.div
                    key={event.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.05 * i }}
                    className="rounded-xl border border-white/10 bg-card/50 p-5 transition-colors hover:border-amber-500/20"
                  >
                    <Badge
                      variant="secondary"
                      className="bg-indigo-500/10 text-indigo-400 text-xs"
                    >
                      {event.tag}
                    </Badge>
                    <h4 className="mt-3 text-base font-semibold">
                      {event.title}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {event.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
