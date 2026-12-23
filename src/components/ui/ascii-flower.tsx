import posterAsset from "@/assets/ascii-flower-poster.webp.asset.json";
import videoAsset from "@/assets/ascii-flower.mp4.asset.json";

// AsciiArt — "ascii flower" by @daschinmoyy21 (21st.dev), baked to a looping video.
// One <video> that fills its parent; purely decorative.
export function AsciiArt({ className }: { className?: string }) {
  return (
    <video
      className={className}
      src={videoAsset.url}
      poster={posterAsset.url}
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
