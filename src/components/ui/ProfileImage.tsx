import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { profile } from "@/content/site";

type Props = {
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** "card" = rounded rectangle (Hero), "arch" = tall arch (About). */
  shape?: "card" | "arch";
  /** Image path under /public. Defaults to the team photo. */
  src?: string;
  alt?: string;
  /** "portrait" = 4:5, "square" = 1:1 */
  aspect?: "portrait" | "square";
  /** Transparent photo with no frame (used inside the Hero's 3D globe). */
  cutout?: boolean;
};

/**
 * Shows a real photo from /public/images.
 * If the file doesn't exist, shows a clean monogram placeholder instead
 * (never a generated or stock face).
 */
export function ProfileImage({
  className = "",
  priority,
  sizes = "(max-width: 768px) 70vw, 420px",
  shape = "card",
  src = profile.portrait,
  alt = profile.portraitAlt,
  aspect = "portrait",
  cutout = false,
}: Props) {
  const radius = shape === "arch" ? "rounded-t-[999px] rounded-b-[2rem]" : "rounded-[2rem]";
  const ratio = aspect === "square" ? "aspect-square" : "aspect-[4/5]";
  const file = path.join(process.cwd(), "public", src);
  const hasPhoto = fs.existsSync(file);

  if (cutout && hasPhoto) {
    return (
      <div
        className={`relative ${ratio} ${className}`}
        // fade the bottom edge so the cut-out blends into the scene
        style={{
          // soft fade on the left, right and bottom edges, where the photo was cropped
          maskImage:
            "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, black 72%, transparent 98%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, black 72%, transparent 98%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-contain object-bottom drop-shadow-[0_20px_40px_rgba(3,4,10,0.6)]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative ${ratio} overflow-hidden ${radius} border border-white/10 bg-deep/60 ${className}`}
    >
      {hasPhoto ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_35%,rgba(62,224,255,0.18),transparent_60%)] text-center">
          <span className="font-display text-6xl font-bold tracking-tight text-silver/80">
            {profile.monogram}
          </span>
          <span className="eyebrow !text-mist !tracking-[0.18em]">
            Portrait coming soon
          </span>
        </div>
      )}
      <div className={`pointer-events-none absolute inset-0 ${radius} ring-1 ring-inset ring-cyan/20`} />
    </div>
  );
}
