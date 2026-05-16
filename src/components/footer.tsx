"use client";

import Link from "next/link";
import { siteConfig, navLinks } from "@/lib/data";
import { Separator } from "@/components/ui/separator";
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  ExternalLink as LinkIcon,
} from "lucide-react";

const quickLinks = [
  { label: "About Us", href: "https://www.mmmut.ac.in/About.aspx" },
  { label: "Admissions", href: "https://www.mmmut.ac.in/A_UG.aspx" },
  { label: "Placements", href: "https://www.mmmut.ac.in/Training_Placement.aspx" },
  { label: "Careers", href: "https://www.mmmut.ac.in/ViewAdvertismentforvaccantposition.aspx" },
  { label: "Alumni", href: "https://www.malviyans.com/" },
  { label: "NAAC", href: "https://www.mmmut.ac.in/IQAC.aspx" },
];

const academics = [
  { label: "Programmes", href: "https://www.mmmut.ac.in/Programmes.aspx" },
  { label: "Departments", href: "#departments" },
  { label: "Syllabus", href: "https://www.mmmut.ac.in/ViewSyllabus.aspx" },
  { label: "Fee Structure", href: "https://www.mmmut.ac.in/View_Fee_Structure.aspx" },
  { label: "Academic Calendar", href: "https://www.mmmut.ac.in/ViewAcademicCalendar.aspx" },
  { label: "E-Learning", href: "https://www.mmmut.ac.in/Ebook.aspx" },
];

const campus = [
  { label: "Library", href: "https://www.mmmut.ac.in/Library.aspx" },
  { label: "Hostels", href: "https://www.mmmut.ac.in/Hostel.aspx" },
  { label: "Sports", href: "https://www.mmmut.ac.in/SportsSubCouncil.aspx" },
  { label: "IT Resource Center", href: "https://www.mmmut.ac.in/ITRC.aspx" },
  { label: "Incubation Centre", href: "http://www.mmmut.ac.in/DIIC_Web" },
  { label: "Photo Gallery", href: "https://www.mmmut.ac.in/Photogallary1.aspx" },
];

export function Footer() {
  return (
    <footer id="footer" className="border-t border-white/10 bg-slate-950 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-amber-600">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-base font-bold">MMMUT</span>
                <p className="text-[10px] text-muted-foreground">Gorakhpur</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {siteConfig.fullName} — a premier state university committed to
              academic excellence and holistic development.
            </p>

            {/* Contact */}
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <span>{siteConfig.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-amber-500" />
                <span>{siteConfig.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-amber-500" />
                <span>{siteConfig.email}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    className="text-sm text-muted-foreground transition-colors hover:text-amber-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Academics
            </h3>
            <ul className="mt-4 space-y-2">
              {academics.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    className="text-sm text-muted-foreground transition-colors hover:text-amber-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Campus
            </h3>
            <ul className="mt-4 space-y-2">
              {campus.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    className="text-sm text-muted-foreground transition-colors hover:text-amber-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {[
              { label: "Facebook", href: siteConfig.socials.facebook },
              { label: "Twitter", href: siteConfig.socials.twitter },
              { label: "LinkedIn", href: siteConfig.socials.linkedin },
              { label: "YouTube", href: siteConfig.socials.youtube },
            ].map((s) => (
              <Link
                key={s.label}
                href={s.href}
                target="_blank"
                className="text-xs text-muted-foreground transition-colors hover:text-amber-400"
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
