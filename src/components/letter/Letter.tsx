import { useEffect, useRef } from "react";

import { AsciiArt } from "@/components/ui/ascii-flower";

import {
  LETTER_BLOCKS,
  LETTER_SALUTATION,
  LETTER_SIGNATURE,
  LETTER_TITLE,
} from "./letter-content";

function useReveal() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = [...root.querySelectorAll<HTMLElement>(".letter-reveal")];
    if (typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.setAttribute("data-shown", "true"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "true");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return ref;
}

export function Letter() {
  const ref = useReveal();

  return (
    <main ref={ref} id="letter" className="relative overflow-hidden bg-background text-foreground">
      <header className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pt-10 text-center sm:pt-16">
        <div className="flower-glow pointer-events-none aspect-video w-[150%] max-w-[980px] sm:w-full">
          <AsciiArt />
        </div>
        <p className="letter-reveal -mt-6 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground sm:-mt-12">
          A letter to my soul
        </p>
        <h1 className="letter-reveal mt-6 text-balance font-display text-[2.6rem] font-normal italic leading-[1.05] text-foreground sm:text-6xl">
          {LETTER_TITLE}
        </h1>
        <div aria-hidden="true" className="letter-reveal mt-10 h-px w-12 bg-primary/40" />
      </header>

      <article className="mx-auto max-w-[38rem] px-6 pb-28 pt-14 sm:pt-20">
        <p className="letter-reveal font-display text-3xl italic text-primary sm:text-4xl">
          {LETTER_SALUTATION}
        </p>

        <div className="mt-8 space-y-7 text-[1.2rem] leading-[1.75] text-foreground/90 sm:text-[1.35rem] sm:leading-[1.8]">
          {LETTER_BLOCKS.map((block) =>
            block.kind === "line" ? (
              <p
                key={block.text}
                className="letter-reveal py-3 font-display text-[1.6rem] italic leading-snug text-foreground sm:text-[1.9rem]"
              >
                {block.text}
              </p>
            ) : (
              <p key={block.text} className="letter-reveal text-pretty">
                {block.text}
              </p>
            ),
          )}
        </div>

        <footer className="letter-reveal mt-16 text-right">
          <p className="font-display text-3xl italic text-foreground sm:text-4xl">
            {LETTER_SIGNATURE.name}
          </p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
            {LETTER_SIGNATURE.note}
          </p>
        </footer>
      </article>

      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 pb-16">
        <div aria-hidden="true" className="h-16 w-px bg-linear-to-b from-primary/40 to-transparent" />
        <a
          href="#the-opening"
          className="mt-6 border-b border-border pb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ring"
        >
          Fold it back into the envelope
        </a>
      </div>
    </main>
  );
}
