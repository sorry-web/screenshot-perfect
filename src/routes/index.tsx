import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, type CSSProperties } from "react";

import { Letter } from "@/components/letter/Letter";

// The envelope draws its ribbon with WebGL, so it loads in the browser only.
const LeInviteOpening = lazy(() => import("@/components/ui/le-invite-scroll-to-unwrap"));

const LABEL_FONT = '"JetBrains Mono", ui-monospace, monospace';

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "For Azla — a letter to my soul" },
      {
        name: "description",
        content: "Untie the ribbon, open the envelope, and read the letter written for Azla.",
      },
      { property: "og:title", content: "For Azla — a letter to my soul" },
      {
        property: "og:description",
        content: "Untie the ribbon, open the envelope, and read the letter written for Azla.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Index,
});

function EnvelopePlaceholder() {
  // Holds the envelope's scroll length so the letter never jumps when it mounts.
  return <div aria-hidden="true" className="h-[576.1svh] bg-background" />;
}

function Index() {
  return (
    <div
      className="bg-background"
      style={{ "--li-label-font": LABEL_FONT } as CSSProperties}
    >
      <ClientOnly fallback={<EnvelopePlaceholder />}>
        <Suspense fallback={<EnvelopePlaceholder />}>
          <LeInviteOpening theme="dark" fontFamily='"Cormorant Garamond", Georgia, serif' />
        </Suspense>
      </ClientOnly>
      <Letter />
    </div>
  );
}
