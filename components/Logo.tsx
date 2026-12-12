/**
 * Rise Biosciences logo, rendered from the supplied artwork as a CSS mask
 * so the exact shapes inherit `currentColor` (ink on light, warm white on dark).
 * The artwork itself is not redrawn or altered.
 */
export default function Logo({
  className = "",
  title = "Rise Biosciences",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <span
      role="img"
      aria-label={title}
      className={`inline-block bg-current align-middle ${className}`}
      style={{
        aspectRatio: "1334 / 379",
        WebkitMaskImage: "url(/brand/rise-logo.png)",
        maskImage: "url(/brand/rise-logo.png)",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "left center",
        maskPosition: "left center",
      }}
    />
  );
}
