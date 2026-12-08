/**
 * Small portrait illustrations as SVG data URLs for the creator examples, so they show people
 * without loading anything. The colours are the pictures' own (data), not theme colours.
 */
function svg(w: number, h: number, body: string): string {
  return (
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`,
    )
  );
}

export interface Look {
  bg: string;
  skin: string;
  hair: string;
  top: string;
}

export const MAYA: Look = { bg: "#e9e2d6", skin: "#c99a78", hair: "#3b2a22", top: "#1d4e5f" };
export const MAYA_SUMMER: Look = {
  bg: "#f2e6cf",
  skin: "#c99a78",
  hair: "#6b4630",
  top: "#c8955a",
};
export const MAYA_CITY: Look = { bg: "#dfe6ea", skin: "#c99a78", hair: "#3b2a22", top: "#2b2f3a" };

/** A person seen from the front, three-quarter, side or back (head and shoulders). */
export function portrait(look: Look, view: "front" | "three-quarter" | "side" | "back"): string {
  const { bg, skin, hair, top } = look;
  const shoulders = `<path d="M60 400c0-80 60-120 140-120s140 40 140 120z" fill="${top}"/>`;
  const neck = `<rect x="180" y="230" width="40" height="60" rx="16" fill="${skin}"/>`;
  let head: string;
  if (view === "front")
    head =
      `<path d="M120 170c0-70 40-110 80-110s80 40 80 110v70h-160z" fill="${hair}"/>` +
      `<ellipse cx="200" cy="170" rx="58" ry="72" fill="${skin}"/>` +
      `<path d="M142 140c10-46 40-64 58-64s52 14 60 60c-26-22-74-26-118 4z" fill="${hair}"/>` +
      `<circle cx="178" cy="172" r="5" fill="#2a1d18"/><circle cx="222" cy="172" r="5" fill="#2a1d18"/>` +
      `<path d="M186 206q14 10 28 0" stroke="#8a4b3a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  else if (view === "three-quarter")
    head =
      `<path d="M128 170c0-70 44-110 82-110s74 40 74 110v70h-150z" fill="${hair}"/>` +
      `<ellipse cx="212" cy="170" rx="54" ry="72" fill="${skin}"/>` +
      `<path d="M160 136c12-44 40-60 56-60s46 14 54 56c-24-20-70-24-110 4z" fill="${hair}"/>` +
      `<circle cx="202" cy="172" r="5" fill="#2a1d18"/><circle cx="240" cy="172" r="4" fill="#2a1d18"/>` +
      `<path d="M210 206q12 8 24 0" stroke="#8a4b3a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  else if (view === "side")
    head =
      `<path d="M140 170c0-70 30-110 70-110s60 40 60 110v70h-130z" fill="${hair}"/>` +
      `<path d="M210 100c40 0 66 30 66 70 0 14-2 22 10 34l-12 6c4 18-6 30-28 30h-36z" fill="${skin}"/>` +
      `<circle cx="248" cy="166" r="4" fill="#2a1d18"/>` +
      `<ellipse cx="208" cy="176" rx="12" ry="18" fill="${skin}" stroke="${hair}" stroke-width="3"/>`;
  else
    head =
      `<ellipse cx="200" cy="168" rx="62" ry="76" fill="${hair}"/>` +
      `<path d="M150 200c10 50 30 70 50 70s40-20 50-70z" fill="${hair}"/>`;
  return svg(400, 400, `<rect width="400" height="400" fill="${bg}"/>` + shoulders + neck + head);
}

/** The views of one look, for a character sheet version. */
export function sheetPanels(look: Look, prefix: string) {
  return [
    { id: `${prefix}-front`, label: "Front", src: portrait(look, "front") },
    { id: `${prefix}-34`, label: "Three-quarter", src: portrait(look, "three-quarter") },
    { id: `${prefix}-side`, label: "Side", src: portrait(look, "side") },
    { id: `${prefix}-back`, label: "Back", src: portrait(look, "back") },
  ];
}

/** An outfit on a hanger. */
export function outfit(bg: string, cloth: string, trim: string): string {
  return svg(
    400,
    400,
    `<rect width="400" height="400" fill="${bg}"/>` +
      `<path d="M200 70v20" stroke="#6b6b6b" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M140 120l60-30 60 30 70 40-30 50-30-16v156h-140v-156l-30 16-30-50z" fill="${cloth}"/>` +
      `<path d="M180 100q20 24 40 0" stroke="${trim}" stroke-width="8" fill="none"/>`,
  );
}

/** A place: sky, sun and hills. */
export function place(sky: string, sun: string, hill: string, front: string): string {
  return svg(
    400,
    400,
    `<rect width="400" height="400" fill="${sky}"/><circle cx="290" cy="130" r="46" fill="${sun}"/>` +
      `<path d="M0 270q100-90 200-20t200-10v160h-400z" fill="${hill}"/>` +
      `<path d="M0 320q120-50 240 0t160 0v80h-400z" fill="${front}"/>`,
  );
}

/** Light: a soft gradient from one side. */
export function light(from: string, to: string): string {
  return svg(
    400,
    400,
    `<defs><linearGradient id="l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>` +
      `<rect width="400" height="400" fill="url(#l)"/><circle cx="90" cy="90" r="60" fill="#fff" opacity=".5"/>`,
  );
}

/** A pose: a stick figure. */
export function pose(bg: string, ink: string): string {
  return svg(
    400,
    400,
    `<rect width="400" height="400" fill="${bg}"/>` +
      `<g stroke="${ink}" stroke-width="14" stroke-linecap="round" fill="none">` +
      `<circle cx="200" cy="90" r="30" fill="${ink}"/><path d="M200 120v130M200 160l-70 50M200 160l80-30M200 250l-50 100M200 250l60 100"/></g>`,
  );
}
