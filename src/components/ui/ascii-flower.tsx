// Served from public/ so the page works on any host, not only on Lovable.
const VIDEO_URL = "/letter-media/ascii-flower.mp4";
const POSTER_URL = "/letter-media/ascii-flower-poster.webp";

// AsciiArt — "ascii flower" by @daschinmoyy21 (21st.dev), baked to a looping video.
// One <video> that fills its parent; purely decorative.
export function AsciiArt({ className }: { className?: string }) {
  return (
    <video
      className={className}
      src={VIDEO_URL}
      poster={POSTER_URL}
      autoPlay
      loop
      muted
      playsInline
      aria-hidden="true"
      tabIndex={-1}
      style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
    />
  );
}
