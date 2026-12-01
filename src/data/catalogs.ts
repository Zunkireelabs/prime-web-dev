import type { CatalogEntry } from "./types";

const localCatalogEntries: CatalogEntry[] = [
  {
    name: "600×1200MM Tiles",
    slug: "600x1200",
    size: "600×1200MM",
    filterValue: "600×1200 mm",
    count: "59 designs",
    types: "Glossy · High Gloss · Matt · Carving",
    description:
      "Large-format glazed vitrified tiles for statement floors and feature walls.",
    image: "/images/catalogs/floor-600x1200.png",
    pdf: "/catalogs/600x1200.pdf",
    featured: true,
    sortOrder: 10,
  },
  {
    name: "Floor Tiles — 600×600MM & 400×400MM",
    slug: "floor-tiles",
    size: "600×600MM & 400×400MM",
    filterValue: "600×600 mm",
    count: "92 designs",
    types: "Matt · Wood Look · Stone Look · Marble Look · Outdoor · Parking",
    description:
      "Vitrified floor tiles with natural wood, stone, and marble finishes for elegant interiors and durable outdoor spaces.",
    image: "/images/catalogs/floor-600x600.png",
    pdf: "/catalogs/floor-tiles.pdf",
    sortOrder: 20,
  },
  {
    name: "Wall Tiles — 300×600MM",
    slug: "300x600",
    size: "300×600MM",
    filterValue: "300×600 mm",
    count: "81 designs",
    types: "Glossy · Ceramic · Wall",
    description:
      "Premium digital ceramic wall tiles with outstanding finish and rich detailing.",
    image: "/images/catalogs/wall-300x600.png",
    pdf: "https://cdn.sanity.io/files/3jv6o4t6/production/a606c68c19ee377ed6a424b9cf60064de200af41.pdf",
    sortOrder: 30,
  },
  {
    name: "Wall Tiles — 300×450MM",
    slug: "300x450",
    size: "300×450MM",
    filterValue: "300×450 mm",
    count: "191 designs",
    types: "Glossy · Matt · Elevation",
    description:
      "Our finest ceramic wall tiles featuring modern designs and superior durability.",
    image: "/images/catalogs/wall-300x450.png",
    pdf: "/catalogs/300x450.pdf",
    sortOrder: 40,
  },
  {
    name: "Spirit of Nepal",
    slug: "spirit-of-nepal",
    size: "Mixed Sizes",
    filterValue: "spirit",
    count: "34 designs",
    types: "Dhaka · Thangka · Mithila · Flagstone",
    description:
      "Heritage tiles inspired by Nepali culture — Palpali Dhaka, Thangka Art, Mithila Art, and natural Flagstone.",
    image: "/images/catalogs/spirit-of-nepal.png",
    pdf: "/catalogs/spirit-of-nepal.pdf",
    sortOrder: 50,
  },
];

let sanityCatalogs: CatalogEntry[] | null = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  sanityCatalogs = require("./sanity-catalogs.json");
} catch {
  // JSON not yet generated — use local data
}

// Sanity's uploaded PDFs are broken git-lfs pointers, so always serve the real
// PDF bundled in /public/catalogs/<slug>.pdf regardless of the CMS file URL.
// Exception: 300x600's real file is 135MB, over GitHub's 100MB blob limit, so
// it can't be bundled — it's served straight from the Sanity CDN instead.
const EXTERNAL_PDF_OVERRIDES: Record<string, string> = {
  "300x600":
    "https://cdn.sanity.io/files/3jv6o4t6/production/a606c68c19ee377ed6a424b9cf60064de200af41.pdf",
};

// Only slugs with a bundled file use the local path. Any newer catalog added in
// Sanity (no file in /public/catalogs) uses its Sanity CDN PDF, so it never
// points at a non-existent /catalogs/<slug>.pdf.
const BUNDLED_PDF_SLUGS = new Set(
  localCatalogEntries
    .filter((c) => c.pdf?.startsWith("/catalogs/"))
    .map((c) => c.slug)
);

export const catalogEntries: CatalogEntry[] =
  sanityCatalogs && sanityCatalogs.length > 0
    ? sanityCatalogs.map((c) => ({
        ...c,
        pdf:
          EXTERNAL_PDF_OVERRIDES[c.slug] ??
          (BUNDLED_PDF_SLUGS.has(c.slug) ? `/catalogs/${c.slug}.pdf` : c.pdf),
      }))
    : localCatalogEntries;
