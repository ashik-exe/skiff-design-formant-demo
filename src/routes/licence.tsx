import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Minus } from "lucide-react";
import { SiteFooter } from "@/components/studio/SiteFooter";
import { SiteHeader } from "@/components/studio/SiteHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const PERMISSIONS = [
  { label: "Personal & portfolio sites", free: true, studio: true },
  { label: "Commercial SaaS & client projects", free: true, studio: true },
  { label: "Unlimited deployed domains", free: true, studio: true },
  { label: "Full Studio blocks & Figma source kits", free: false, studio: true },
  { label: "Team-wide registry access (up to 10 seats)", free: false, studio: true },
  { label: "Reselling primitives as a competing UI kit", free: false, studio: false },
];

const FAQS = [
  {
    q: "Can I use the free designs in a commercial product without attribution?",
    a: "Yes. Every component marked Free—including the Halftone Tide hero canvas—is MIT-licensed for personal, agency, and commercial SaaS products with no attribution required.",
  },
  {
    q: "Do Studio licences renew every year?",
    a: "No. Studio Pass and Team Licence are one-time purchases with lifetime rights to use everything shipped during v1 and v2 in unlimited projects.",
  },
  {
    q: "What counts as prohibited redistribution?",
    a: "You cannot package Skiff components into a competing template marketplace, public component library, or site builder where end users extract our raw source.",
  },
];

export const Route = createFileRoute("/licence")({
  head: () => ({
    meta: [
      { title: "Licence — skiff.design" },
      {
        name: "description",
        content:
          "Clear, plain-English licensing for skiff.design free MIT components and Studio commercial passes.",
      },
      { property: "og:title", content: "Licence — skiff.design" },
      {
        property: "og:description",
        content:
          "Clear, plain-English licensing for skiff.design free MIT components and Studio commercial passes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LicencePage,
});

function LicencePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader tone="light" />

      <main className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <h1 className="text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl">
          Simple, human-readable licence.
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Ship Skiff components in real products without legal friction. Core primitives are open
          under MIT; the Studio Pass covers all commercial blocks and Figma files for life.
        </p>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border">
          <div className="grid grid-cols-12 border-b border-border bg-surface px-5 py-3.5 text-xs font-semibold text-foreground">
            <span className="col-span-6 sm:col-span-8">Permission</span>
            <span className="col-span-3 text-center sm:col-span-2">Free Core</span>
            <span className="col-span-3 text-center text-cobalt sm:col-span-2">Studio Pass</span>
          </div>
          {PERMISSIONS.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-12 items-center border-b border-border/70 px-5 py-4 text-sm last:border-b-0"
            >
              <span className="col-span-6 text-foreground/90 sm:col-span-8">{row.label}</span>
              <span className="col-span-3 flex justify-center sm:col-span-2">
                {row.free ? (
                  <Check className="size-4 text-cobalt" aria-label="Included" />
                ) : (
                  <Minus className="size-4 text-muted-foreground/50" aria-label="Not included" />
                )}
              </span>
              <span className="col-span-3 flex justify-center sm:col-span-2">
                {row.studio ? (
                  <Check className="size-4 text-cobalt" aria-label="Included" />
                ) : (
                  <Minus className="size-4 text-muted-foreground/50" aria-label="Not included" />
                )}
              </span>
            </div>
          ))}
        </div>

        <section className="mt-14">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">Common questions</h2>
          <Accordion type="single" collapsible className="mt-4">
            {FAQS.map((item, index) => (
              <AccordionItem key={item.q} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-sm font-medium">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Button asChild variant="obsidian" size="lg">
            <Link to="/pricing">View Studio Pass</Link>
          </Button>
          <Button asChild variant="studioOutline" size="lg">
            <Link to="/designs">Browse free designs</Link>
          </Button>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}