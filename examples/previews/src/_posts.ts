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
