"use client";

import { useState } from "react";
import FadeIn from "@/components/animations/FadeIn";
import { ArrowRight, Download, Layers, Weight, Ruler } from "lucide-react";
import { catalogEntries } from "@/data/catalogs";
import type { CatalogEntry } from "@/data/types";
import { tileSpecsBySize } from "@/data/catalog/tile-specs";
import CatalogDownloadModal from "@/components/ui/CatalogDownloadModal";

function CatalogCard({
  cat,
  index,
  onView,
  onDownload,
}: {
  cat: CatalogEntry;
  index: number;
  onView?: (filterValue: string) => void;
  onDownload?: (cat: CatalogEntry) => void;
}) {
  const isComingSoon = !cat.pdf;

  return (
    <FadeIn delay={index * 0.06} direction="up" distance={20}>
      <div className={`group h-full flex flex-col ${isComingSoon ? "opacity-70" : ""}`}>
        {/* Image — use 3:4 portrait ratio to match actual cover images */}
        <a
          href={isComingSoon ? undefined : `/catalog/view/${cat.slug}`}
          className="relative block overflow-hidden bg-surface-alt"
          style={{ height: cat.featured ? "clamp(260px, 32vw, 380px)" : "clamp(200px, 24vw, 300px)", marginBottom: "20px", borderRadius: "4px", cursor: isComingSoon ? "default" : "pointer" }}
        >
          <img
            src={cat.image}
            alt={cat.name}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              ...(isComingSoon ? { filter: "grayscale(0.8) brightness(0.75)" } : {}),
            }}
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Count badge — bottom left */}
          {cat.count && (
            <div style={{ position: "absolute", bottom: "12px", left: "12px" }}>
              <span
                className="text-[0.55rem] font-semibold tracking-[0.15em] uppercase bg-white/95 backdrop-blur-sm text-ink"
                style={{ padding: "6px 14px", display: "inline-block", borderRadius: "2px" }}
              >
                {cat.count}
              </span>
            </div>
          )}

          {/* NEW tag — top left */}
          {cat.isNew && (
            <div style={{ position: "absolute", top: "12px", left: "12px" }}>
              <span
                className="text-[0.5rem] font-semibold tracking-[0.15em] uppercase bg-accent text-white"
                style={{ padding: "6px 12px", display: "inline-block", borderRadius: "2px" }}
              >
                New
              </span>
            </div>
          )}

          {/* Coming soon badge — top right */}
          {isComingSoon && (
            <div style={{ position: "absolute", top: "12px", right: "12px" }}>
              <span
                className="text-[0.5rem] font-medium tracking-[0.15em] uppercase bg-accent text-white"
                style={{ padding: "6px 12px", display: "inline-block", borderRadius: "2px" }}
              >
                Coming Soon
              </span>
            </div>
          )}

          {/* Gold accent line at bottom on hover */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </a>

        {/* Info */}
        <div className="flex-1 flex flex-col">
          <h3
            className="h3 group-hover:text-accent transition-colors duration-300"
            style={{ marginBottom: "6px", fontSize: "clamp(1rem, 1.5vw, 1.25rem)" }}
          >
            {cat.name}
          </h3>
          <p
            className="text-[0.55rem] font-medium tracking-[0.15em] uppercase text-ink-muted"
            style={{ marginBottom: "12px" }}
          >
            {cat.types}
          </p>
          <p className="body-sm text-ink-light flex-1" style={{ marginBottom: "16px", lineHeight: "1.7" }}>
            {cat.description}
          </p>

          {/* Spec badges */}
          {(() => {
            const specs = tileSpecsBySize[cat.filterValue];
            if (!specs) return null;
            return (
              <div className="flex flex-wrap items-center" style={{ gap: "12px", marginBottom: "20px" }}>
                <span className="flex items-center gap-1.5 text-[0.55rem] font-medium tracking-[0.1em] uppercase text-ink-muted">
                  <Ruler size={10} className="text-accent opacity-50" />
                  {specs.thickness}
                </span>
                <span style={{ width: "1px", height: "12px", background: "rgba(43,36,28,0.1)" }} />
                <span className="flex items-center gap-1.5 text-[0.55rem] font-medium tracking-[0.1em] uppercase text-ink-muted">
                  <Layers size={10} className="text-accent opacity-50" />
                  {specs.tilesPerBox}/box
                </span>
                <span style={{ width: "1px", height: "12px", background: "rgba(43,36,28,0.1)" }} />
                <span className="flex items-center gap-1.5 text-[0.55rem] font-medium tracking-[0.1em] uppercase text-ink-muted">
                  <Weight size={10} className="text-accent opacity-50" />
                  {specs.weightPerBox} kg
                </span>
              </div>
            );
          })()}

          {/* Buttons — View Catalog (online) first */}
          <div className="flex items-center flex-wrap" style={{ gap: "16px" }}>
            {!isComingSoon ? (
              <>
                <button
                  onClick={() => onView?.(cat.filterValue)}
                  className="link-arrow cursor-pointer"
                >
                  View Collection <ArrowRight size={12} />
                </button>
                <a
                  href={`/catalog/specs/${cat.slug}`}
                  className="link-arrow text-ink-muted"
                >
                  View Specs <ArrowRight size={12} />
                </a>
                <button
                  type="button"
                  onClick={() => onDownload?.(cat)}
                  className="link-arrow text-ink-muted cursor-pointer"
                >
                  <Download size={12} />
                  Download PDF
                </button>
              </>
            ) : (
              <span className="text-[0.65rem] font-medium tracking-[0.12em] uppercase text-ink-muted">
                Catalogue arriving soon
              </span>
            )}
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

export default function CatalogShowcase({
  onViewCollection,
}: {
  onViewCollection?: (filterValue: string) => void;
}) {
  const featured = catalogEntries[0];
  const secondary = catalogEntries[1];
  const middleRow = catalogEntries.slice(2, 5);
  const bottomRow = catalogEntries.slice(5);

  const [gateOpen, setGateOpen] = useState(false);
  const [pending, setPending] = useState<CatalogEntry | null>(null);

  const handleDownload = (cat: CatalogEntry) => {
    if (!cat.pdf) return;
    // Form is shown on every download — no remembering.
    setPending(cat);
    setGateOpen(true);
  };

  return (
    <section id="catalog-showcase" className="bg-surface" style={{ paddingTop: "clamp(56px, 6vw, 80px)", paddingBottom: "clamp(80px, 10vw, 140px)" }}>
      <div className="container">
        {/* Section header */}
        <div style={{ marginBottom: "clamp(48px, 6vw, 64px)" }}>
          <FadeIn>
            <div className="flex items-center" style={{ gap: "16px", marginBottom: "16px" }}>
              <div className="w-10 h-px bg-accent" />
              <p className="eyebrow text-accent">Our Catalogues</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.06}>
            <h2 className="h2" style={{ marginBottom: "24px" }}>Browse by Collection</h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="body-lg text-ink-light max-w-lg">
              Six curated catalogues with room scenes, technical specifications,
              and design inspiration for every surface.
            </p>
          </FadeIn>
        </div>

        {/* Row 1: Featured (2-col span) + Secondary (1-col) */}
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "clamp(24px, 3vw, 32px)", marginBottom: "clamp(24px, 3vw, 32px)" }}>
          <div className="md:col-span-2">
            <CatalogCard cat={featured} index={0} onView={onViewCollection} onDownload={handleDownload} />
          </div>
          <div>
            <CatalogCard cat={secondary} index={1} onView={onViewCollection} onDownload={handleDownload} />
          </div>
        </div>

        {/* Row 2: 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "clamp(24px, 3vw, 32px)", marginBottom: bottomRow.length > 0 ? "clamp(24px, 3vw, 32px)" : undefined }}>
          {middleRow.map((cat, i) => (
            <CatalogCard key={cat.name} cat={cat} index={i + 2} onView={onViewCollection} onDownload={handleDownload} />
          ))}
        </div>

        {/* Row 3: Remaining cards (if any) */}
        {bottomRow.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "clamp(24px, 3vw, 32px)" }}>
            {bottomRow.map((cat, i) => (
              <CatalogCard key={cat.name} cat={cat} index={i + 5} onView={onViewCollection} onDownload={handleDownload} />
            ))}
          </div>
        )}
      </div>

      <CatalogDownloadModal
        open={gateOpen}
        onClose={() => setGateOpen(false)}
        catalogName={pending?.name ?? ""}
        pdfUrl={pending?.pdf ?? ""}
      />
    </section>
  );
}
