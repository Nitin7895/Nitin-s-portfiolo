import type { Video } from "../../../content/projects";

/** Loads nothing but the poster until the visitor presses play. */
export function VideoPlayer({ video, label, className }: { video: Video; label: string; className?: string }) {
  return (
    <video
      className={`w-full rounded-2xl border border-line bg-bg2 ${className ?? ""}`}
      controls
      playsInline
      preload="none"
      poster={video.poster}
      aria-label={label}
    >
      <source src={video.src} type="video/mp4" />
      <track kind="captions" src={video.captions} srcLang="en" label="English" default />
    </video>
  );
}
