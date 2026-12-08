/**
 * Pictures for the creator examples as SVG data URLs (no requests). The colours are the
 * pictures' own (data), not theme colours.
 */
import type { ContentEntry, CreatorPost } from "@twentyfirstmedia/ui-core";

function svg(w: number, h: number, body: string): string {
  return (
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`,
    )
  );
}

/** A person (simple figure) in front of a scene: sky, ground, sun. */
export function scene(
  sky: string,
  ground: string,
  sun: string,
  coat: string,
  tall = false,
): string {
  const h = tall ? 711 : 500;
  const y = tall ? 420 : 300;
  return svg(
    400,
    h,
    `<rect width="400" height="${h}" fill="${sky}"/>` +
      `<circle cx="300" cy="${y - 170}" r="48" fill="${sun}"/>` +
      `<rect y="${y}" width="400" height="${h - y}" fill="${ground}"/>` +
      `<circle cx="200" cy="${y - 92}" r="34" fill="#e8c4a6"/>` +
      `<path d="M168 ${y - 98}a34 34 0 0 1 64 -6c-14-10-40-12-64 6z" fill="#3b2a22"/>` +
      `<path d="M140 ${y + 80}c0-70 24-118 60-118s60 48 60 118z" fill="${coat}"/>`,
  );
}

export const PIER = scene("#f3c9a5", "#5b6f86", "#fff1d6", "#2f4858");
export const CAFE = scene("#e9e2d6", "#b9ad9c", "#f4efe6", "#9b4a3c");
export const BEACH = scene("#bfe3ef", "#f1d9a8", "#ffffff", "#e07a5f");
export const CITY = scene("#d7d3e8", "#6d6a80", "#f7efe2", "#1d3557");
export const STUDIO = scene("#efe7f6", "#cdbfe0", "#ffffff", "#6a4c93");
export const PARK = scene("#cfe8d0", "#6a994e", "#fefae0", "#bc6c25");
export const PIER_TALL = scene("#f3c9a5", "#5b6f86", "#fff1d6", "#2f4858", true);
export const NIGHT_TALL = scene("#2b2d42", "#3d405b", "#f2e9e4", "#e07a5f", true);

export const ACCOUNT = { name: "lena.travels", subtitle: "Travel · Lisbon", verified: true };

export const POSTS: CreatorPost[] = [
  {
    id: "p1",
    format: "feed",
    status: "scheduled",
    media: PIER,
    alt: "Lena on the pier at golden hour",
    caption:
      "Golden hour on the pier. Lisbon never gets old, and neither does this light. Which city should I visit next? Tell me below.",
    scheduledAt: "2026-04-14T17:30:00Z",
    ad: true,
    channel: { label: "Social", icon: "camera" },
  },
  {
    id: "p2",
    format: "square",
    status: "live",
    media: CAFE,
    alt: "Coffee at a corner café",
    caption: "Morning coffee ritual ☕",
    publishedAt: "2026-04-09T08:10:00Z",
    channel: { label: "Social", icon: "camera" },
  },
  {
    id: "p3",
    format: "story",
    status: "review",
    media: PIER_TALL,
    alt: "Story from the pier",
    caption: "Swipe for the sunset",
    scheduledAt: "2026-04-15T19:00:00Z",
    channel: { label: "Social", icon: "camera" },
  },
  {
    id: "p4",
    format: "reel",
    status: "failed",
    media: NIGHT_TALL,
    alt: "Night walk reel",
    caption: "Night walk through Alfama",
    scheduledAt: "2026-04-12T21:00:00Z",
    error: "The channel's token expired. Connect the account again.",
    channel: { label: "Social", icon: "camera" },
  },
];

const at = (d: number, h: number, m = 0) => new Date(2026, 3, d, h, m);
export const PLAN: ContentEntry[] = [
  { id: "c1", date: at(2, 9), media: CAFE, title: "Coffee ritual", status: "live" },
  { id: "c2", date: at(3, 18), media: PARK, title: "Park run", status: "live" },
  { id: "c3", date: at(6, 12), media: CITY, title: "Rooftops", status: "live" },
  { id: "c4", date: at(8, 17, 30), media: BEACH, title: "Beach day", status: "live" },
  { id: "c5", date: at(10, 9), media: STUDIO, title: "Studio portrait", status: "publishing" },
  { id: "c6", date: at(14, 17, 30), media: PIER, title: "Golden hour", status: "scheduled" },
  {
    id: "c7",
    date: at(14, 21),
    media: NIGHT_TALL,
    title: "Night walk",
    status: "failed",
    format: "reel",
  },
  { id: "c8", date: at(14, 12), media: CAFE, title: "Lunch spot", status: "draft" },
  {
    id: "c9",
    date: at(15, 19),
    media: PIER_TALL,
    title: "Sunset story",
    status: "review",
    format: "story",
  },
  { id: "c10", date: at(18, 10), media: PARK, title: "Picnic", status: "scheduled" },
  { id: "c11", date: at(21, 8), media: CITY, title: "Tram 28", status: "draft" },
  { id: "c12", date: at(24, 16), media: BEACH, title: "Surf lesson", status: "review" },
  { id: "c13", date: at(28, 9), media: STUDIO, title: "Q&A", status: "draft" },
];

/** A 4-second reel (a slow zoom on the pier picture), 3 KB of WebM inline. */
export const PIER_REEL =
  "data:video/webm;base64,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";
