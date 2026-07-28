"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Plus,
  Sparkles,
  Palette,
  PenTool,
  ShoppingBag,
} from "lucide-react";

const craftingOptions = [
  {
    icon: Palette,
    title: "Design from Inspiration",
    description:
      "Explore hundreds of ideas from our own community and to craft your child's unique outfit.",
    tone: "warm" as const,
  },
  {
    icon: Sparkles,
    title: "Let AI Guide Your Design",
    description:
      "Not sure where to start? Our smart AI assistant helps you create a design step by step, blending style and imagination.",
    tone: "clay" as const,
  },
  {
    icon: PenTool,
    title: "Create from Scratch",
    description:
      "Unleash your creativity and build your child's outfit from the ground up — every stitch reflecting your personal touch.",
    tone: "rose" as const,
  },
];

const tones: Record<string, string> = {
  warm: "from-amber-100 via-orange-50 to-rose-100",
  rose: "from-rose-100 via-orange-50 to-amber-50",
  clay: "from-orange-200 via-amber-100 to-rose-50",
};

export default function Home() {
  const thumbs = ["original", "ochre", "block-print"] as const;
  const [active, setActive] = useState<(typeof thumbs)[number]>("original");
  const [description, setDescription] = useState("");

  return (
    <main className="min-h-screen bg-background">
      {/* --------------------------------------------------------------------------- */}
      {/* Section 1 — Hero */}
      {/* --------------------------------------------------------------------------- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-background to-orange-50/60">
        {/* Navbar */}
        <nav className="sticky top-0 z-40 border-b border-border/60 bg-card/50 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 animate-pulse text-primary" />
              <span className="font-serif text-lg font-bold tracking-wide text-foreground">
                SWAKRITI
              </span>
            </div>

            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-muted-foreground" />
              <span
                onClick={() => (window.location.href = "/shop")}
                className="cursor-pointer bg-primary px-2 py-0.5 text-xs font-bold text-black"
              >
                Shop
              </span>
            </div>
          </div>
        </nav>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-12 sm:gap-12 sm:px-8 sm:py-16 md:grid-cols-2 md:py-24 lg:px-12">
          {/* Copy */}
          <div className="max-w-xl text-center md:text-left">
            <h1 className="font-serif text-3xl leading-[1.15] text-foreground sm:text-4xl sm:leading-[1.1] lg:text-6xl">
              Choose with <span className="text-primary">love</span>. Dress
              <br className="hidden sm:block" /> with{" "}
              <span className="text-primary">care</span>.
            </h1>
            <p className="mt-4 text-sm text-muted-foreground sm:mt-5 sm:text-lg">
              Thread by thread, like the weaver bird — we craft with care.
            </p>
            <button
              onClick={() => {
                window.location.href = "/shop";
              }}
              className="mt-6 w-full cursor-pointer rounded-xl bg-black px-7 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 sm:mt-8 sm:w-auto"
            >
              Start Styling
            </button>
          </div>

          {/* Circular showcase */}
          <div className="flex flex-col items-center md:items-end">
            <div className="relative aspect-square w-full max-w-[260px] overflow-hidden rounded-full border border-border/60 shadow-sm sm:max-w-sm md:max-w-md">
              {/* PhotoPlaceholder Inline */}
              <div
                className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${tones["warm"]}`}
              >
                <Sparkles className="h-10 w-10 text-primary/50" />
              </div>
            </div>

            {/* Thumbnail selector */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-5 sm:gap-3">
              {thumbs.map((id) => {
                const tone =
                  id === "original" ? "warm" : id === "ochre" ? "clay" : "rose";
                return (
                  <button
                    key={id}
                    onClick={() => setActive(id)}
                    aria-label={`Preview ${id.replace("-", " ")}`}
                    className={`h-11 w-11 shrink-0 cursor-pointer rounded-full border-2 transition sm:h-14 sm:w-14 ${
                      active === id
                        ? "border-primary"
                        : "border-transparent hover:border-border"
                    }`}
                  >
                    {/* PhotoPlaceholder Inline */}
                    <div
                      className={`flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br ${tones[tone]}`}
                    >
                      <Palette className="h-10 w-10 text-primary/50" />
                    </div>
                  </button>
                );
              })}
            </div>
            <span className="mt-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {active.replace("-", " ")}
            </span>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------------- */}
      {/* Section 2 — Start Crafting Your Kid's Outfit + Swakriti Originals */}
      {/* --------------------------------------------------------------------------- */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="text-center">
          <h2 className="font-serif text-3xl text-foreground sm:text-4xl">
            Start Crafting Your Kid&rsquo;s Outfit
          </h2>
          <p className="mt-2 text-muted-foreground">
            Customise the perfect dress.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {craftingOptions.map(({ icon: Icon, title, description, tone }) => (
            <div
              key={title}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              {/* PhotoPlaceholder Inline */}
              <div
                className={`flex h-48 w-full items-center justify-center bg-gradient-to-br ${tones[tone]}`}
              >
                <Icon className="h-10 w-10 text-primary/50" />
              </div>
              <div className="flex flex-1 flex-col p-6 text-center">
                <h3 className="font-serif text-xl text-foreground">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <button className="mt-6 cursor-pointer rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90">
                  Explore Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Swakriti Originals Section (Merged) */}
        <div className="mt-16">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl text-foreground sm:text-3xl">
              Swakriti Originals
            </h3>
            <div className="hidden items-center gap-3 sm:flex">
              <button className="cursor-pointer rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary/90">
                View All
              </button>
              <button
                aria-label="Previous"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-border text-muted-foreground transition hover:bg-secondary"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                aria-label="Next"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-border text-muted-foreground transition hover:bg-secondary"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-6 flex gap-4 overflow-x-auto pb-2 [scrollbar-width:thin] sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => {
              const tone = i % 3 === 0 ? "warm" : i % 3 === 1 ? "clay" : "rose";
              return (
                <div
                  key={i}
                  className="w-40 flex-shrink-0 overflow-hidden rounded-2xl border border-border bg-card sm:w-auto"
                >
                  {/* PhotoPlaceholder Inline */}
                  <div
                    className={`flex aspect-[3/4] w-full items-center justify-center bg-gradient-to-br ${tones[tone]}`}
                  >
                    <Sparkles className="h-10 w-10 text-primary/50" />
                  </div>
                </div>
              );
            })}
          </div>

          <button className="mt-6 w-full cursor-pointer rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary/90 sm:hidden">
            View All
          </button>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Every Swakriti outfit is hand-prepared using natural, plant-based
            dyes and traditional handcrafted techniques like tie-and-dye and
            eco-printing. The designs shown are inspirations — nature never
            repeats exactly.
          </p>
        </div>
      </section>

      {/* --------------------------------------------------------------------------- */}
      {/* Section 3 — Craving something special? (AI outfit request) */}
      {/* --------------------------------------------------------------------------- */}
      <section className="relative overflow-hidden">
        <div className="relative min-h-[560px]">
          {/* PhotoPlaceholder Inline */}
          <div
            className={`absolute inset-0 flex h-full w-full items-center justify-center bg-gradient-to-br ${tones["clay"]}`}
          >
            <Sparkles className="h-10 w-10 text-primary/50" />
          </div>
          <div className="absolute inset-0 bg-black/35" />

          <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 py-16 sm:px-8 md:py-20 lg:px-12">
            <h2 className="text-center font-serif text-3xl text-white sm:text-4xl">
              Craving something special?
            </h2>
            <p className="mt-2 max-w-lg text-center text-white/85">
              No worries — tell us your vision, and we&rsquo;ll craft your dream
              dress.
            </p>

            <div className="mt-10 w-full max-w-2xl rounded-2xl bg-card p-6 shadow-lg sm:p-8">
              <p className="text-center text-sm text-muted-foreground">
                Your style, your words — we&rsquo;ll make the perfect outfit
                from them.
              </p>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your dream outfit..."
                rows={4}
                className="mt-4 w-full resize-none rounded-xl border border-border bg-background p-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary"
              />

              <div className="mt-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button className="flex cursor-pointer items-center justify-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground">
                  <ImagePlus className="h-4 w-4" />
                  Upload an image of your idea
                </button>
                <button className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">
                  <Plus className="h-4 w-4" />
                  Suggest my outfit
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }
