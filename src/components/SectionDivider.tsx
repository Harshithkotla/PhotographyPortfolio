/**
 * SectionDivider — Elegant gold-line ornament between sections.
 */
export function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-2 px-6 bg-portfolio-white" aria-hidden="true">
      <div className="h-px flex-1 max-w-xs bg-portfolio-border" />
      <div className="mx-4 flex items-center gap-1.5">
        <div className="w-px h-3 bg-portfolio-gold/30" />
        <div className="w-1 h-1 rounded-full bg-portfolio-gold/50" />
        <div className="w-px h-3 bg-portfolio-gold/30" />
      </div>
      <div className="h-px flex-1 max-w-xs bg-portfolio-border" />
    </div>
  );
}
