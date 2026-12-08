/**
 * Pictures for the editing examples as SVG data URLs, so they show images without loading
 * anything. The colours are the pictures' own (data), not theme colours.
 */
function svg(w: number, h: number, body: string): string {
  return (
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`,
    )
  );
}

/** A portrait: wall, a person with a scarf. */
export const PORTRAIT = svg(
  640,
  800,
  `<rect width="640" height="800" fill="#e9dccb"/>` +
    `<rect y="560" width="640" height="240" fill="#d7c4ad"/>` +
    `<path d="M150 800c0-150 70-250 170-250s170 100 170 250z" fill="#3f5a7a"/>` +
    `<path d="M215 560c40 40 170 40 210 0l25 60c-60 50-200 50-260 0z" fill="#2f74c9"/>` +
    `<rect x="290" y="450" width="60" height="110" rx="24" fill="#c98f6f"/>` +
    `<ellipse cx="320" cy="360" rx="105" ry="128" fill="#d9a07f"/>` +
    `<path d="M210 350c0-110 60-170 120-170s115 60 105 165c-20-60-60-95-115-95s-95 40-110 100z" fill="#4a3324"/>` +
    `<circle cx="285" cy="370" r="7" fill="#3b2a22"/><circle cx="355" cy="370" r="7" fill="#3b2a22"/>` +
    `<path d="M295 425q25 18 50 0" fill="none" stroke="#8c4f3e" stroke-width="6" stroke-linecap="round"/>`,
);

/** A beach at evening, wider than tall. */
export const BEACH = svg(
  800,
  560,
  `<rect width="800" height="560" fill="#f6c49b"/>` +
    `<rect y="200" width="800" height="120" fill="#f2a57c"/>` +
    `<circle cx="560" cy="250" r="60" fill="#ffe6a8"/>` +
    `<rect y="300" width="800" height="120" fill="#4e8fb0"/>` +
    `<path d="M0 400q200-30 400 0t400 0v160H0z" fill="#ead2a8"/>` +
    `<path d="M120 420l10-90 8 90z" fill="#6b4f3a"/>` +
    `<path d="M80 340q50-40 100 0q-50-10-100 0z" fill="#3f6e3a"/>`,
);

/** A wrist with a watch case where the dial goes. */
export const WRIST = svg(
  720,
  540,
  `<rect width="720" height="540" fill="#2c3440"/>` +
    `<path d="M-20 330q260-60 760-40v140q-480-20-760 40z" fill="#c98f6f"/>` +
    `<rect x="300" y="150" width="120" height="400" rx="20" fill="#1c1c1c"/>` +
    `<circle cx="360" cy="320" r="92" fill="#b9bec6"/>` +
    `<circle cx="360" cy="320" r="78" fill="#5b6470"/>`,
);

/** A watch dial with a transparent background, for the overlay. */
export const DIAL = svg(
  200,
  200,
  `<circle cx="100" cy="100" r="96" fill="#f4f1ea"/>` +
    `<circle cx="100" cy="100" r="96" fill="none" stroke="#1f2a44" stroke-width="6"/>` +
    Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6;
      const x1 = 100 + Math.sin(a) * 80;
      const y1 = 100 - Math.cos(a) * 80;
      const x2 = 100 + Math.sin(a) * 68;
      const y2 = 100 - Math.cos(a) * 68;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1f2a44" stroke-width="${i % 3 ? 3 : 6}"/>`;
    }).join("") +
    `<line x1="100" y1="100" x2="100" y2="48" stroke="#1f2a44" stroke-width="6" stroke-linecap="round"/>` +
    `<line x1="100" y1="100" x2="140" y2="118" stroke="#1f2a44" stroke-width="4" stroke-linecap="round"/>` +
    `<text x="100" y="146" font-family="Georgia" font-size="16" text-anchor="middle" fill="#1f2a44">NORD</text>`,
);
