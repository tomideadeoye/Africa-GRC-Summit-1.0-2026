/**
 * Decorative grid backdrop — pure CSS, zero DOM children.
 *
 * The component this replaced (InteractiveGridPattern) renders one <rect> per square. The hero
 * asked for squares={[100, 100]}, i.e. 10,000 server-rendered SVG nodes measuring 2400×2400 —
 * 1.66 MB of the page's 2.05 MB of HTML, for a background that is masked to a soft radial fade
 * and is invisible below the fold anyway. Two of these (hero + footer) were 94% of the document.
 *
 * A CSS gradient draws the same grid in zero bytes of markup, paints on the compositor, and
 * costs nothing to hydrate. The hover-fill interaction is gone on purpose: it is decoration,
 * and it was being paid for on every request, on every device.
 */
export default function GridBackdrop({
  className = "",
  size = 24,
  line = "rgba(255,255,255,0.07)",
}: {
  className?: string;
  size?: number;
  line?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
        backgroundSize: `${size}px ${size}px`,
        backgroundPosition: "center",
      }}
    />
  );
}
