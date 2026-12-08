# Plan: Twentyfirst UI

Zwei UI-Kits (Halo, Pro) mit einer gemeinsamen Komponenten-API, private npm-Packages, eine CLI wie shadcn und eine Doku-Seite wie ui.shadcn.com.

## Ausgangslage (`reference/`)

| Ordner | Inhalt | Rolle |
|---|---|---|
| `reference/halo/source/` | `halo.js` (React-UMD-Bundle, ~190 Komponenten, `window.Halo`), `halo.css`, `tokens.css`, Font-Import | **Verhalten und API** aller Komponenten, Look von Halo |
| `reference/halo/design-system/` | `README.md` (Regeln, Spacing, Typo, Farben, Status, Freigaben, Texte), `tokens.json`, `components/index.d.ts` (Props), `components/labels.json` (alle Texte), pro Komponente `preview.html` + `README.md` | Doku-Inhalt, Beispiele, Props-Referenz |
| `reference/halo/demo/` | `halo-workspace.html` (gebaute Demo-App), `app.js`, `demo.css` | Beispiel-Screens und Seitenmuster |
| `reference/pro/` | `README.md` (Look „Clean Dark Pro“), `tokens.css/json`, `Status-and-Approvals.md`, `Implementation.md`, Komponenten-Previews, Screens | **Nur der Look** von Pro (Tokens, Dichte, Hairline-Grid, Radien, Typo). Texte und HQ-spezifische Inhalte (Stadt, deutsche HQ-Copy, Firmen) nicht übernehmen. |

Die Previews in `reference/halo/design-system/components/*/preview.html` laden `window.Halo` aus dem Bundle. Zum Ansehen: `reference/halo/demo/halo-workspace.html` direkt im Browser öffnen.

## Entscheidungen

1. **Monorepo** mit pnpm 12 (wie im HQ) und Turborepo, Node 24, TypeScript strict, ESM, React 19 (peer `>=18.3`), Next.js 16 für die Doku, Tailwind v4.
2. **Packages** (Scope `@twentyfirstmedia`, Registry GitHub Packages, privat):
   - `@twentyfirstmedia/ui-core`: alle Komponenten als TSX (eine Datei pro Komponente bzw. Gruppe), Hooks, Icon-Set, Label-/Locale-System, Typen. Kein Kit-spezifisches CSS.
   - `@twentyfirstmedia/halo`: re-exportiert `ui-core`, bringt `styles.css` (Tokens + Komponenten), `tokens.json`, `tailwind.css` (`@theme`-Preset), selbst gehostete Fonts.
   - `@twentyfirstmedia/pro`: dasselbe mit Pro-Tokens und Pro-CSS.
   - `@twentyfirstmedia/ui` (CLI, `npx @twentyfirstmedia/ui …`): `init --kit halo|pro` (Package installieren, CSS-Import, Tailwind-Preset, `UIProvider` mit Locale und deutschen Labels einrichten, `.npmrc`-Hinweis), `add <komponente…>` (Quelltext einer Komponente als eigene Datei in die App kopieren, Imports auf `ui-core` umgeschrieben, zum Anpassen), `list`, `diff <komponente>`.
3. **Klassen-Präfix** neutral `tf-` statt `ha-`. Gleiches Markup in beiden Kits.
3a. **Beide Kits sind immer 1:1 und zur Laufzeit als Themes umschaltbar.** Eine App kann beide gleichzeitig laden und per `data-kit="halo|pro"` am `<html>` (oder an einem Teilbaum) wechseln, ohne Reload und ohne dass sich Layout, Props oder Verhalten ändern:
   - **Einzeln ist der Normalfall:** `@twentyfirstmedia/halo` bzw. `@twentyfirstmedia/pro` allein installieren, `styles.css` importieren, fertig. Das CSS gilt ohne `data-kit`-Attribut, und das andere Kit wird nie mitgeladen.
   - **Beide als Themes ist optional:** `@twentyfirstmedia/ui-core/themes.css` (oder `halo/scoped.css` + `pro/scoped.css`) enthält beide Kits, jeweils unter `[data-kit="…"]` gescoped. Nur Apps, die umschalten wollen, nutzen das.
   - Beide Kits definieren exakt dieselben Token-Namen; `UIProvider` bekommt `kit`, `theme` (light/dark/system) und `density`.
   - **Parität wird per Test erzwungen:** ein Test schlägt fehl, wenn eine Komponente, eine Klasse oder ein Token nur in einem Kit gestylt bzw. definiert ist; der Screenshot-Test läuft für jede Vorschau in beiden Kits; jede neue Komponente braucht Halo- und Pro-CSS im selben PR.
   - Die Doku hat für beide Kits dieselben Seiten; ein Umschalter wechselt live das Kit derselben Seite.
4. **Theming:** Light und Dark per `[data-theme]` und `prefers-color-scheme` wie in der Referenz; Dichte per `[data-density]` (Pro nutzt kompakt als Standard, Halo komfortabel).
5. **Texte:** `L()`/`Lx()`, `setLabels`, `setLocale`, `formatNumber/Money/Date` aus der Referenz übernehmen, zusätzlich `<UIProvider locale labels currency weekStart>`. Mitgeliefert: `labels/en.json` (Schlüssel = englischer Text) und `labels/de.json` (vollständig, Du-Form, kurz und sachlich). Ein Test prüft, dass `de.json` jeden Schlüssel aus dem Quelltext abdeckt.
6. **Client/Server:** interaktive Komponenten mit `"use client"`, rein darstellende server-tauglich. Portale nur clientseitig.
7. **Fonts:** Halo Plus Jakarta Sans + IBM Plex Mono, Pro Geist + Geist Mono, über `@fontsource`/`geist` selbst gehostet (DSGVO, kein Google-CDN).
8. **Doku-Seite** `apps/docs` (Next.js 16): Routen `/halo/...` und `/pro/...` mit identischer Struktur, `/` leitet auf `/halo`. Seiten: Einführung, Installation, CLI, Theming und Tokens (Tabellen aus `tokens.json` mit Farbfeldern), Texte und Locale, Status und Freigaben, eine Seite pro Komponente (Beschreibung aus dem README, Live-Vorschau, Code-Tab, Props-Tabelle automatisch aus den Typen, Varianten), Muster/Screens (aus der Demo), Changelog. Kopfzeile: Kit-Umschalter, hell/dunkel, EN/DE, Suche (⌘K), GitHub-Link. Deployment und Domain `ui.twentyfirst.media` richtet Robin ein; `basePath` und Canonical-URLs so bauen, dass ein Umzug auf `twentyfirst.design` nur eine Variable ist.
9. **Tests:** Vitest + Testing Library für Logik und Tastaturpfade der wichtigen Komponenten (ApprovalCard A–D, Formulare, Combobox, DataTable, DatePicker, RangeSlider, RichTextEditor, Dialoge, Toasts, Labels/Locale). Playwright über die Doku: axe ohne Verstöße und Screenshot jeder Vorschau in beiden Kits × hell/dunkel × 390/1440 px; Snapshots im Repo.
10. **Release:** Changesets, GitHub Action veröffentlicht bei Merge auf `main` nach GitHub Packages. Start bei `0.1.0`, `1.0.0` erst wenn HQ, FollowerPilot und Capitaso es produktiv nutzen.

## Phasen

### Phase 0: Repo-Grundgerüst
- [x] pnpm-Workspace, Turborepo, TS-Basis, ESLint, Prettier, Vitest, Playwright, Changesets
- [x] CI (GitHub Actions): `pnpm check` und `pnpm test:e2e` auf PRs, Release-Workflow (GitHub Packages, `NODE_AUTH_TOKEN` aus Secrets)
- [x] `README.md` für Nutzer: Installation inkl. `.npmrc` für GitHub Packages

Notiz: Lokal läuft Node 22, CI Node 24. TypeScript 6.0 (nicht 7), weil typescript-eslint 7 noch nicht unterstützt. Playwright auf 1.63 gepinnt (passt zum vorinstallierten Chromium). Packages bauen mit `tsc` (eine Datei pro Modul, `"use client"` bleibt erhalten, tree-shakeable).

### Phase 1: Tokens und Fonts
- [x] Token-Generator: `tokens.json` je Kit → CSS-Variablen (hell/dunkel) + Tailwind-`@theme`; Test schlägt fehl, wenn die erzeugten Dateien veraltet sind
- [x] Halo-Tokens 1:1 aus `reference/halo/design-system/tokens.json` und `source/tokens.css` (inkl. Status-, Diff-, Paper-, Frame-, Media-, SERP-Tokens)
- [x] Pro-Tokens aus `reference/pro/tokens.json`, auf **dieselben Token-Namen** wie Halo abgebildet (fehlende sinnvoll ableiten, in einer Tabelle in der Doku festhalten)
- [x] Fonts selbst gehostet

Notiz: `pnpm tokens` erzeugt pro Kit `generated/tokens.css` (`:root`, ohne `data-kit`), `generated/tokens.scoped.css` (`[data-kit="…"]`), `generated/tailwind.css` (`@theme inline reference`) und `docs/tokens.md` (Halo/Pro nebeneinander). Ein Test schlägt fehl, wenn etwas veraltet ist oder die Namen abweichen. Namenskonflikt in der Referenz: Halo `--hairline` ist eine Farbe, Pro `--hairline` eine Breite; die Farbe behält den Namen, die Breite heißt `--line-width`. Pro-`fg-400` liegt unter 4.5:1, daher ist `--ink-subtle` in Pro `fg-300` (axe). Fonts: latin + latin-ext aus `@fontsource(-variable)`, beim Build nach `dist/fonts/` kopiert, mit OFL-Lizenz.

### Phase 2: Core
- [x] Label- und Locale-System, `UIProvider`, Formatter
- [x] Hooks und Helfer aus der Referenz (`useControlled`, `useId`, Outside-Click, Focus-Trap, Portal, Toast-Store)
- [x] Icon-Set (alle Pfade aus `halo.js`, typisiert)

Notiz: `UIProvider` setzt Labels und Locale synchron vor dem ersten Render; ändern sie sich, wird der Teilbaum neu gemountet (alle Texte und Zahlen aktualisiert). Kit, Theme und Dichte setzen nur Attribute (Standard am `<html>`, mit `scope="subtree"` an einem eigenen Wrapper, der auch die Portale aufnimmt). `labels/en.json` enthält vorerst die Schlüssel aus der Referenz; Phase 5 erzeugt sie aus dem Quelltext.

### Phase 3: Komponenten portieren (Halo)
In Batches, jeweils TSX + Halo-CSS + Tests + Doku-Seite:
- [x] Grundlagen und Aktionen (Button … Pagination, Badge mit Status-Formen)
- [x] Formulare (FormField … OtpInput, FileDrop, RangeSlider, StatusSelect, TilePicker, ColorField, MoneyInput, SecretField, LocaleField, RichTextEditor)
- [x] Overlays und Feedback (Popover, Tooltip, Menu, ContextMenu, Modal, Drawer, ConfirmDialog, Toaster, CommandPalette, ShortcutsOverlay, ExportDialog)
- [x] Layout und Navigation (AppShell, TopBar, SideRail, Dock, SubNav, SplitPane, SettingsLayout, MobileTabBar, WorkspaceSwitcher, LocaleSwitcher)
- [x] Daten und Charts (Table, DataTable, FilterBar, KeyValue, TreeView, alle Charts, StatCell, BarList, MapView, UptimeBar, Meter, LogView, CodeViewer)
- [x] KI und Agenten (ChatMessage … ApprovalCard A–D, ApprovalInbox, AgentCard … VoiceMode, ChatLauncher)
- [x] Betrieb und Geld (Connection…, ServerCard, DeployPipeline, DNS/Domain/MailAuth, Ledger, PnL, Receipt, BalanceCard, ServiceMonitor, RunHistory, WebhookEndpoint, BackupList, BlockList)
- [x] Commerce und Inhalte (ProductCard … PlanCard, ReviewCard, CouponCard, EmailPreview, SearchAdPreview, Webmail-Teile)
- [x] Immobilien und Medien (ListingCard, ResultsToolbar, SavedSearch, ValuationCard, EnergyClass, Gallery, BeforeAfter, ImageVariants)
- [x] Seiten-Chrome (CookieConsent, AnnouncementBar, StatusScreen, AuthCard, TwoFactorSetup)

Notiz: Alle ~190 Komponenten sind per Codemod aus `halo.js` portiert (`h()` → JSX, `ha-` → `tf-`) und von Hand auf TypeScript strict gebracht; Props aus `index.d.ts` (`components/types.ts`), wo die Implementierung mehr kann (z. B. `disabled`, `className`, `danger-solid`), sind die Typen ergänzt. Halo-CSS 1:1 aus `halo.css` in fünf geordneten Dateien. Verbesserungen gegenüber der Referenz: Labels in Modul-Konstanten (NAV, Flow-Schritte, Rechte-Stufen) werden zur Laufzeit übersetzt, Status-Schlüssel bleiben englisch und nur die Anzeige geht durch `L()`, `toast({ title })` → `text`, sichere Links in `RichText`, keine festen IDs, kein `navigator` beim Server-Render, Chart-Tönungen über Tokens statt Theme-Selektoren, Select-Pfeil ohne Farb-Literal, keine Demo-Defaults in `AppShell` (Marke/Nutzer). Tests: jede Referenz-Preview läuft gegen die portierten Komponenten (`reference-previews.test.tsx`), dazu Tastaturpfade (ApprovalCard A–D, Inbox J/K, Combobox, DataTable, Toaster/Undo, ConfirmDialog, OTP, DatePicker, RangeSlider). Die Doku-Seiten je Batch entstehen in Phase 7.

### Phase 4: Pro-Kit (1:1 zu Halo)
- [x] Pro-CSS für **jede** Halo-Komponente nach dem Look in `reference/pro/` (Hairline-Grid, eckig, dicht, Geist); gleiches Markup, keine JS-Änderung. Auch Komponenten, die es in `reference/pro/` nicht gibt, bekommen einen Pro-Look, abgeleitet aus dessen Regeln.
- [x] Laufzeit-Wechsel Halo ↔ Pro in einer App (Beispiel-App + Test: Umschalten ohne Reload, keine Konsole-Fehler, Layout bleibt stabil)
- [x] Paritätstest grün (Komponenten, Klassen, Tokens)
- [x] Wo Pro in der Referenz eine Komponente anders löst, gewinnt die Halo-API; nur die Optik folgt Pro

Notiz: Pro-Struktur wird aus dem Halo-CSS abgeleitet (`scripts/pro-css.ts`, Teil von `pnpm tokens`: eckig, Hairlines statt Schatten, Gewichte ≤ 600, Dichte-Tokens, kein Hover-Lift), der Pro-Look steht handgeschrieben in `packages/pro/css/90-pro-look.css`. Der Paritätstest schlägt fehl, wenn die abgeleiteten Dateien veraltet sind, ein Kit eine Klasse stylt, die das andere nicht hat, oder der Look-Layer eigene Klassen erfindet.

### Phase 5: Deutsche Texte
- [x] `labels/de.json` vollständig, Abdeckungstest

Notiz: `pnpm labels` sammelt alle Schlüssel aus `L()`, `Lx()` und `LK()` (Marker für Schlüssel, die später per Variable übersetzt werden, z. B. Risikofamilien und Agent-Status) per TypeScript-AST in `labels/en.json`; der Test prüft Aktualität, Vollständigkeit von `de.json` und gleiche Platzhalter. Laufzeit-Wechsel: `examples/kit-switch` (esbuild, `themes.css`) und `e2e/kit-switch.spec.ts` (kein Reload, Zustand bleibt, identisches Markup, keine Konsolenfehler, kein horizontaler Überlauf). Die Default-Marke „Halo" ist aus TopBar, AuthCard und Rechnung entfernt (wäre in Pro falsch).

### Phase 6: CLI
- [x] `init`, `add`, `list`, `diff` mit Tests gegen eine Beispiel-App in `examples/next-app`

Notiz: `init` setzt `.npmrc` (Scope auf GitHub Packages, Token aus `NPM_TOKEN`), installiert das Kit (abschaltbar mit `--no-install`), trägt `styles.css` bzw. mit `--both` `themes.css` und bei Tailwind v4 das Preset nach `@import "tailwindcss"` ein, legt `components/ui-root.tsx` (UIProvider, bei `de-*` mit `de.json`) an, umschließt `{children}` im Next-Layout und setzt `data-kit` am `<html>`; idempotent. `add` liest die Quellen aus dem installierten `ui-core` (Package liefert `src/` mit), kopiert die Komponente samt privater Helfer und importiert alles Öffentliche aus `@twentyfirstmedia/ui-core`. `diff` vergleicht die Kopie zeilenweise mit der aktuellen Quelle. Der Test kompiliert die Next-App mit Kopien, Provider und Layout. Inline-Styles mit CSS-Variablen sind jetzt explizit als `CSSProperties` getypt, damit Kopien ohne interne Typerweiterung kompilieren. pnpm 12 braucht `allowBuilds` (esbuild) in `pnpm-workspace.yaml`.

### Phase 7: Doku-Seite
- [x] Gerüst, Navigation, Suche, Kit-/Theme-/Sprach-Umschalter
- [x] Seiten aus Phase 3–6, Props-Tabellen automatisch, Live-Vorschauen aus `examples/` (die Previews der Referenz als TSX-Beispiele)
- [x] Muster-Seiten (Dashboard, Chat, Shop, Admin, Immobilien) aus der Demo

Notiz: `apps/docs` (Next 16, statischer Export, `DOCS_BASE_PATH`/`DOCS_SITE_URL` für Umzug und Canonicals). `[kit]` ist das Root-Segment, `/` leitet auf `/halo/` weiter. Kopfzeile: Kit-Umschalter (gleiche Seite im anderen Kit), EN/DE (deutsche Labels für alle Komponenten), hell/dunkel (gespeichert, ohne Flackern), Suche mit ⌘K (die Kit-eigene CommandPalette), GitHub. Die Doku nutzt die Kit-Komponenten selbst. Seiten: Einführung, Installation, CLI, Theming und Tokens (Halo/Pro nebeneinander, Farbfelder im aktuellen Theme), Texte und Locale, Status und Freigaben, Changelog, „Alle Komponenten", 82 Komponenten-Seiten (README aus der Referenz, Live-Vorschau, Code-Tab, Props-Tabellen automatisch aus `types.ts`) und 26 Muster-Seiten (die 25 Screens der Referenz + Immobilien). Die Vorschauen sind die 108 Referenz-Previews als typisierte TSX-Beispiele in `examples/previews` (Demo-Daten neutral, ohne App-Namen). Die Demo-App (`halo-workspace.html`) selbst ist nicht portiert; die Muster decken Dashboard, Chat, Shop, Admin und Immobilien ab.

### Phase 8: Qualität und Release 0.1.0
- [x] axe und Screenshots grün, beide Kits
- [x] Bundle-Größe pro Komponente geprüft (tree-shakeable, `sideEffects` nur für CSS)
- [ ] Changeset `0.1.0`, Release-Workflow einmal echt durchlaufen

Notiz: `e2e/a11y.spec.ts` prüft jede Doku-Seite (Anleitungen, 82 Komponenten, 26 Muster) mit axe (WCAG 2.1 A/AA) in beiden Kits × hell/dunkel: 464 Seiten grün. Dafür u. a. behoben: Opacity auf Text (Coupon, Energieklasse, Chat-Aktionen), Paper-Text folgt den Paper-Tokens (`--paper-muted` auf 4,5:1 angehoben), zugängliche Namen enthalten den sichtbaren Text (Kalendertage, Status-Auswahl, Karten-Pins, Rail-Zähler), fehlende Labels (Switch `label`, ColorField, Composer-Anhang als Button), Rollen (`img`, Listbox-Name), scrollbare Bereiche fokussierbar, TopBar-Navigation scrollt statt das Profil aus dem Rahmen zu schieben, und Pro `fg-300` minimal angepasst (hell #5e5e68, dunkel #90909b), damit es auch auf `line-200` 4,5:1 erreicht. `UIProvider` lässt Attribute unangetastet, deren Prop fehlt (kein Theme-Flackern beim Hydrieren). `e2e/screenshots.spec.ts`: jede Vorschau in beiden Kits × hell/dunkel × 390/1440 px, 888 Baselines (36 MB) im Repo. Vorschauen haben einen eigenen `UIProvider scope="subtree"`, damit Overlays im Rahmen bleiben. Bundle: `scripts/bundle.ts` (Tabelle) und ein Test: Button allein 3,2 KB gzip, alle Komponenten 60 KB; Budgets für DataTable, RichTextEditor, ApprovalCard, MapView. Changeset `first-release` (alle vier Packages minor → 0.1.0) liegt bereit; `npm pack` geprüft. Der Release-Workflow konnte nicht laufen: GitHub Actions startet in diesem Repo keine Läufe, und `NPM_TOKEN` fehlt.

Notiz (Treue zur Referenz): Bildvergleich aller 108 Referenz-Previews (Referenz-`halo.js`/`halo.css` gegen den Port, Halo hell, gleiche Fonts): 99 pixelgleich. Bewusste Abweichungen: (1) acht Screens, deren TopBar breiter als der Rahmen ist: die Navigation scrollt im Balken, statt Profil und Nutzer aus dem Rahmen zu schieben (axe-Kontrast); (2) abgelaufener Coupon, Energieklassen und Chat-Aktionen ohne Opacity auf Text (axe-Kontrast). Demo-Werte der Referenz-Defaults („Halo", „Admin", „Mara Ellis") stehen jetzt in den Beispielen statt in den Komponenten; ohne Marke rendern TopBar, AuthCard, Wizard und Rechnung keinen Markenblock. Der Select-Pfeil entspricht wieder dem Chevron der Referenz (aus Token-Farben gezeichnet statt Data-URI mit Farb-Literal).

### Phase 9: Mobile first (Kits und Doku)
- [x] Responsive Schicht für beide Kits: jede Komponente ab 320 px Breite, ab 1181 px unverändert wie die Referenz
- [x] Touch: 16-px-Eingabefelder (kein Zoom), Pro auf Touch-Geräten mit komfortablen Trefferflächen
- [x] Beispiele ohne feste Mehrspalten-Raster, Vorschauen ohne erzwungene Mindestbreite
- [x] Doku-Seite mobile first neu: Kopfzeile, Navigations-Drawer, Startseite, Props als gestapelte Zeilen, Vor/Zurück
- [x] Überlauf-Test in beiden Kits bei 320 und 390 px, Screenshots neu

Notiz: `packages/halo/css/06-responsive.css` (wird wie alle Halo-Dateien nach Pro abgeleitet). Breakpoints: Telefon ≤ 760 px, Tablet 761–1180 px, Desktop ≥ 1181 px (dort greift nichts davon). Telefon: Shell einspaltig, Rail und SubNav als scrollende Zeilen (SubNav mit Beschriftung), TopBar nur Icons, Dock klebt unten (sticky), Tabellen scrollen in `tf-table-scroll` (neuer Wrapper in `Table`; per `useScrollFocus` nur dann per Tastatur fokussierbar, wenn sie wirklich scrollen), Dialoge als Bottom-Sheet, Cookie-Banner, Chat-Launcher, Toaster und Benachrichtigungen über die volle Breite, Popover unter Vollbreiten-Feldern in Feldbreite, Zeilen umbrechen statt Aktionen hinauszuschieben, Tabs/Segmented scrollen. Tablet: Asides unter die Hauptspalte. `tf-grid` liest `--cols`/`--cols-md`/`--cols-sm` (Telefon standardmäßig einspaltig); neue Layout-Klassen `tf-sheet-nav`/`tf-sheet-aside` ersetzen die Inline-Raster des Workspace-Beispiels. `Popover` und `Tooltip` bleiben per `useKeepInView` im Bildschirm bzw. im scrollenden Rahmen (Breite gedeckelt, seitlich verschoben über `translate`); Popover-Breite kommt als `--pop-w`, `Tooltip` hat `defaultOpen`. Tokens: bei Kits mit kompakter Standarddichte (Pro) setzt `@media (pointer: coarse)` die komfortablen Dichte-Tokens, solange kein `data-density` gesetzt ist. Kontrolle Desktop: alle 108 Referenz-Previews bei 1320 px gegen `main` gerendert, 0 Pixel Unterschied. Doku: `docs.css` mobile first (640/960 px), Menü als Drawer mit Sprache, Theme und GitHub, Esc schließt, Scroll-Sperre; neue Startseite (Hero, Installationsbefehl, Live-Komponenten, Eigenschaften, Einstiege); Props-Tabellen auf dem Telefon als gestapelte Zeilen; Vor/Zurück-Navigation; Abschnitt „Layout and breakpoints" unter Theming. `e2e/mobile.spec.ts`: 2 Breiten × 2 Kits × alle Seiten, weder Seite noch Vorschau-Inhalt ragt hinaus.

Notiz (Icons zentriert): 36 der 93 Icon-Pfade der Referenz waren im 24-px-Raster nicht mittig gezeichnet (z. B. `bell` 1,75, `undo`/`redo` 1,5, `webhook` 1,67 Einheiten daneben); in runden Icon-Buttons und Tint-Icons sah man das. Die Zeichnungen sind jetzt auf ihre Bounding-Box zentriert (nur verschoben, Form und Länge unverändert); `play` bleibt optisch auf den Schwerpunkt zentriert. Das ist eine bewusste Abweichung von der Referenz. `e2e/icons.spec.ts` prüft jede Zeichnung (±0,05 Einheiten) und jede Icon-Box auf allen Seiten beider Kits (±0,5 px).

### Phase 10: Konsistenz-Audit (beide Kits, beide Themes)
- [x] Automatischer Audit aller Vorschauen (Typografie, Abstände, Radien, Control-Höhen, Icon-Ausrichtung, Dark-Kanten, Markup-Parität) in Halo/Pro × hell/dunkel
- [x] Visuelle Durchsicht aller Screenshots je Kit und Theme, Befunde behoben
- [x] Regressionstests für die gefundenen Regeln

Notiz: Größte Ursache war die Doku selbst: `.docs-main h1/h2/h3` und `* { box-sizing: border-box }` griffen in die Vorschauen (leere Bänder über Panel-Titeln, Überschriften in Doku-Größe); jetzt nur noch für die Doku-Chrome. Das Kit setzt `box-sizing` selbst (content-box wie die Referenz, Formular-Controls border-box), damit es in jeder App gleich aussieht, auch mit Tailwind-Preflight. Die App-Shell reagiert per Container-Query auf die eigene Breite statt auf den Viewport (Navigation, Asides, SubNav, Raster in der Shell); Desktop ≥ 1181 px bleibt referenzgleich. Weitere Korrekturen: Formular-Controls erben die Kit-Schrift (kein Arial), `code`/`kbd` nutzen die Mono-Schrift, `b`/`strong` bleiben auf der Skala (Halo 700, Pro 600 statt 900), Icon-Buttons ohne Browser-Padding und durchgehend 16-px-Icons, Tabs und Segmente brechen nicht mehr mitten im Wort und strecken ihre Spur nicht, Status-Formen gleich breit (Zeilen bündig), ListRow-Icons so groß wie Avatare, Stat-Werte einer Reihe auf gleicher Höhe, Pipeline-Schritte umbrechen statt abgeschnitten, Paginierung „…" mittig, Rechnungsnummer bündig, Avatar-Stapel überdecken keine Initialen, Links in Komponenten in Ink statt Browser-Blau, Textareas ohne Ziehgriff, Upload-Icon statt Download, Kartenblasen und Farbfelder auch im Dunkeln sichtbar. Fehler: Gauge, Funnel und Ring blieben bei „reduzierter Bewegung" leer (Hydration-Mismatch durch `reduced()` im Render) – behoben. Pro nach reference/pro: dekorative Tints (Icon-Kacheln, getönte Karten, Platzhalter, Avatare, Dock) monochrom, Diagramm-Reihen als monochrome Rampe, flache Balken, keine weichen Schatten auf Karten im Fluss, Badges sitzen auf der Ecke statt über der Glocke, lesbarer Tastenchip auf der primären Freigabe-Option, `font-size: 16px` für Touch-Eingaben wird nicht mehr auf 14 px abgeleitet. Prozente über `formatPercent` (Intl) statt „ %" im Code; Beispiele einheitlich in € und englischem Datumsformat, Radien und Gewichte aus Tokens. Screenshot-Test vergrößert das Fenster auf die Seitenhöhe, sonst fehlte bei hohen Vorschauen der untere Teil. Tests: `scripts/consistency.test.ts`, `e2e/icons.spec.ts`. Bewusst offen: Die „Most popular"-Karte bleibt in Halo dunkel auch im Dark Mode (wie die Referenz), in Pro trägt sie die stärkere Haarlinie; der Text in runden Avataren kann wegen ganzzahlig gerundeter Font-Metriken bis ~0,7 px abweichen.

### Phase 11: Nur Englisch, shadcn-Parität
- [x] Mehrsprachigkeit entfernt (Robin: „nur UI-Kit")
- [x] Fehlende Bausteine im Vergleich zu shadcn/ui ergänzt, beide Kits
- [x] Bestehende Komponenten erweitert (Menü, Tabs, Sheet, Popover, Command, Button)
- [x] Beispiele, Doku-Texte, Verhaltens-Tests, axe, Mobile, Screenshots

Notiz (Englisch): Das Label-System (`L`/`Lx`/`LK`, `setLabels`, `labels/en.json` und `de.json`), die Locale-Props am `UIProvider`, `init --locale`, der EN/DE-Umschalter und die Seite „Text and locale" sind entfernt; eingebauter Text ist englisch, Zahlen, Beträge, Prozente und Daten laufen über `format.ts` (Intl, en-US, Euro). CLAUDE.md entsprechend angepasst.

Notiz (neue Komponenten): Accordion, Separator, AspectRatio, Label, Toggle, ToggleGroup, ButtonGroup, ScrollArea, HoverCard, Carousel, Menubar, NavigationMenu, Sidebar, SelectMenu (gestaltetes Select mit Gruppen, Icons, Hinweisen, Typeahead), Form (Regeln je Feldname, Meldungen unter dem Feld, `aria-invalid`, Fokus aufs erste Fehlerfeld, Server-Fehler) und ResizablePanels (beliebig viele Bereiche, horizontal/vertikal, Tastatur). Erweitert: `Menu` mit Tastaturnavigation, Typeahead, Untermenüs, Checkbox-/Radio-Einträgen und deaktivierten Einträgen; `Tabs` mit Panels und Pfeiltasten; `Drawer` mit `side` (links, oben, unten); `Popover` klappt nach oben, wenn unten kein Platz ist; `CommandPalette` mit `loading`, `empty`, `onQueryChange`; `Button`/`IconButton` mit `asChild`; Eingabefelder mit `id`, `name`, `required`. Gemeinsame Tastaturlogik in `moveFocus`. Höhen-Skala der Controls (Halo sm 32 / md 40 / lg 48, Pro 24 / 28 / 34) jetzt per `e2e/controls.spec.ts` auf jeder Doku-Seite geprüft, auch in der Doku-Kopfzeile; Toggle, NavigationMenu, Sidebar und Menubar darauf angepasst, der Kit-Umschalter der Doku nutzt die Standardgröße. Neue Doku-Gruppe „Navigation"; Beschreibungen eigener Komponenten in `examples/previews/readme/`. Nicht umgesetzt: RTL.

### Phase 12: Landingpage, SEO, LLMs und MCP
- [x] Landingpage unter `/` aus Kit-Komponenten, ganze Seite live zwischen Halo und Pro umschaltbar
- [x] SEO: Titel, Beschreibung, Canonical, Open Graph, Twitter, JSON-LD, Sitemap, robots, Manifest, Favicons
- [x] Doku für Agents: `llms.txt`, `llms-full.txt`, Markdown-Zwilling jeder Seite, „Copy Markdown"
- [x] MCP-Server in der CLI (`twentyfirst-ui mcp`, `mcp init` für Claude Code, Cursor, VS Code)

Notiz: Eine Wissensquelle für alles: `scripts/knowledge.ts` sammelt Anleitungen (jetzt Markdown in `apps/docs/content/`), Komponenten- und Musterseiten mit Beschreibung, Beispielcode und Props, Exporte, Icons und die Tokens beider Kits; `packages/cli/src/knowledge.ts` rendert daraus Markdown, `llms.txt`, Suche und `check_usage` (ohne Imports, damit Doku-Build und CLI dieselbe Datei nutzen). Die Doku erzeugt beim Build für jede Seite `/<kit>/<pfad>.md` sowie `llms.txt`/`llms-full.txt` (git-ignoriert); die CLI bündelt `dist/knowledge.json`. MCP-Server ohne Laufzeit-Abhängigkeiten (stdio, JSON-RPC, Protokoll 2024-11-05 bis 2025-11-25): 8 Werkzeuge, Ressourcen je Seite, Prompts `build_screen` und `review_ui`; Test mit dem offiziellen SDK-Client (nur devDependency). Komponenten ohne eigene Seite (z. B. Button) liefert `get_component` mit Import, Props und dem besten Beispiel. `mcp init` schreibt `.mcp.json`, `.cursor/mcp.json`, `.vscode/mcp.json` (zusammengeführt, idempotent) und einen markierten Regelblock in `AGENTS.md` (und `CLAUDE.md`, falls vorhanden). Landingpage: Hero mit lauffähiger Mini-App (Freigabe beantwortbar), Paritäts-Demo (gleiches JSX gleichzeitig in Halo und Pro), Agent-Abschnitt mit Einrichtung je Client, Komponentengruppen, Muster, Footer; Kit-Wahl wird gespeichert und vor dem ersten Paint gesetzt. Logo: die „21"-Marke von Twentyfirst Media (aus `twentyfirstmedia/twentyfirst`, `.design/assets/logos/21-mark-*.svg`) in Kopfzeilen, Favicons und Social Cards; Social Cards (1200 × 630) werden aus echten Kit-Komponenten unter `/og/<name>/` gerendert und mit `apps/docs/scripts/brand.ts` (Playwright) samt Icons eingecheckt. Neue Seiten: „AI agents and MCP", „Patterns" (Übersicht). Tests: `e2e/seo.spec.ts` (jede Sitemap-Seite: eindeutiger Titel, Beschreibung 50–160 Zeichen, Canonical, OG-Bild, ein h1, gültiges JSON-LD, Markdown-Zwilling; alle Links in `llms.txt` erreichbar; robots, Manifest, Icons), `e2e/landing.spec.ts` (axe beide Kits hell/dunkel, 320/390 px, Kit-Wechsel ohne Reload mit Zustand), Höhen-Skala auch auf der Landingpage (Skala je nächstem `data-kit`). Behoben nebenbei: CLI-Seite zeigte noch `--locale`, ApprovalCard-Beschreibung verwies noch auf das Label-System.

### Phase 13: Open Source
- [x] Lizenz MIT (Robin), Repo öffentlich, Packages öffentlich auf npmjs.com statt GitHub Packages
- [x] README, Package-READMEs, CONTRIBUTING, SECURITY, Verhaltenskodex, Issue- und PR-Vorlagen
- [x] npm-Org `@twentyfirstmedia` und Secret `NPM_TOKEN` (Robin), dann erster Release 0.1.0

Notiz: `publishConfig` jetzt `access: public` mit `provenance` (Release-Workflow mit `id-token: write`, Registry npmjs.org, Token aus `NPM_TOKEN`); Changesets `access: public`. Die Root-`.npmrc` und der `.npmrc`-Schritt von `init` entfallen, Installation ist ein normales `npm i`. Texte, die von privaten Packages sprachen (Installation, AI-Seite, Landingpage, `llms.txt`, MCP-Anweisungen), angepasst. README mit Screenshots (Halo hell, Pro dunkel per `<picture>`), Badges, Schnellstart, MCP, Paketübersicht; jede Package-Seite auf npm hat ein eigenes README. Schriften bleiben unter ihrer OFL (Lizenzdateien liegen bei den Schriften in `dist/fonts`). Erster echter CI-Lauf: 90 Screenshot-Vergleiche wichen ab, weil der Runner Text bei gleichem Chromium (153.0.8010.12) und gleichen Schriften minimal breiter rastert; die Baselines stammen jetzt vom CI-Runner (`ubuntu-26.04`, gepinnt), neue Baselines erzeugt der Workflow „Update screenshots“.

Notiz (Release 0.1.0): Alle fünf Packages sind auf npmjs.com, aber ohne Provenance: `changeset publish` ruft `pnpm publish` auf, das weder `publishConfig.provenance` noch `NPM_CONFIG_PROVENANCE` beachtet. Jetzt packt `scripts/publish.ts` jedes noch nicht veröffentlichte Package mit pnpm (löst `workspace:*` auf) und veröffentlicht den Tarball mit der npm-CLI (gepinnt 11.21.1) mit `--provenance`; Tags und „New tag:"-Zeilen wie bei Changesets, damit changesets/action Tags pusht und GitHub-Releases anlegt. Die npm-CLI kann Trusted Publishing (OIDC): ist auf npmjs.com je Package ein Trusted Publisher (`twentyfirstmedia/ui`, `release.yml`) eingetragen, braucht der Release kein Token mehr; bis dahin dient `NPM_TOKEN` als Rückfall. Der MCP-Server beendet sich jetzt still, wenn der Client die Ausgabe schließt (vorher unbehandeltes `EPIPE`); Test dazu. Release 0.1.1 mit Provenance.

Notiz (Release 0.2.1): Robin hat für alle fünf Packages den Trusted Publisher eingetragen (`twentyfirstmedia/ui`, `release.yml`, ohne Environment; Status „Pending validation“ bis zum ersten Upload). Der Release-Workflow gibt kein `NODE_AUTH_TOKEN` mehr mit, damit 0.2.1 nachweislich ohne Token veröffentlicht wird; ein Fehler fiele so auf, statt vom Token-Rückfall überdeckt zu werden.

### Phase 14: Theming wie shadcn/ui, Plain HTML
- [x] shadcn-Theme-Variablen in beiden Kits, jede Komponente nutzt sie, hell und dunkel
- [x] Presets, `themeCss`/`parseThemeCss`/`brandTheme`, `UIProvider tokens`, `twentyfirst-ui theme`, Theme-Builder
- [x] Test: ein eingefügtes shadcn-Theme erreicht jede Vorschau (beide Kits, hell und dunkel)
- [x] `@twentyfirstmedia/elements`: jede Komponente als Custom Element für HTML, Vue, Svelte, Angular, Astro

Notiz (Theming, Robin: „volles shadcn-Theming in beiden Kits"): Die Kits benennen ihre Farben jetzt wie shadcn/ui (`background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, `radius`, `chart-1…5`, `sidebar-*`); die bisherigen Namen (`canvas`, `surface`, `ink`, `line`, `focus`, Pros `bg-000…fg-400`) verweisen darauf, Zwischentöne (`ink-subtle`, Pros `bg-300`, `fg-300/400`, `line-100`, Pros Serie 2) werden per `color-mix` aus den Theme-Farben gemischt (Abweichung zu vorher unter ΔE 1,3; Pros `fg-300` bewusst minimal dunkler für den Kontrast). Bruch vor 0.1.0: das alte `--accent` (Hauptfarbe) heißt `--primary`, `--accent` ist wie bei shadcn die Hervorhebung unter Zeiger/Tastatur. Token-Blöcke mit `:where()` (Spezifität 0), damit jedes eingefügte Theme gewinnt; Dark Mode folgt auch `.dark` (next-themes). Verdrahtung: 29 Hover-/Auswahlzustände auf `accent`, weiche Buttons auf `secondary`, Overlays auf `popover`, Danger auf `destructive`, Sidebar auf `sidebar-*`, Diagrammreihen auf `chart-N` (in beiden Kits die bisherigen Reihenfarben; Pros monochrome Balkenrampe bleibt in `chart-sky` …) – alle Standardwerte unverändert; der erste CI-Lauf fand zwölf Pro-Screenshots, in denen die Reihen versehentlich monochrom geworden waren, behoben. Halos weiche Balkenfarben bleiben (aus `chart-N` ließen sie sich nicht ohne sichtbare Abweichung mischen); `themeCss` leitet sie ab, wenn ein Theme die Reihen ändert. Radius aus einem `--radius` (Halo exakt wie bisher, Pro eckig bei 2 px und rund bei größeren Werten). Werkzeuge: `themeCss` (Selektoren je Kit für hell, dunkel, System), `parseThemeCss` (shadcn v4 und v3), `brandTheme` (lesbare Schrift per WCAG), sechs Presets als CSS je Kit und für beide Kits, `UIProvider tokens` (Laufzeit, je Modus), `twentyfirst-ui theme` (Preset, Farbe oder shadcn-Datei, importiert nach den Kit-Styles), Theme-Builder-Seite mit Live-Vorschau, Import und „auf ganze Seite anwenden". Tailwind-Preset liefert shadcns Utility-Namen. `e2e/theming.spec.ts`: setzt alle Theme-Variablen auf Testfarben und prüft je Element jeder Vorschau, dass keine Standardfarbe stehen bleibt (bewusst außerhalb: Tints/Status, Halos dunkler Rahmen, Papier, Medien); mit Gegenprobe geprüft, 496 Läufe grün.

Notiz (Plain HTML): `@twentyfirstmedia/elements` erzeugt aus den ui-core-Metadaten 213 Custom Elements (`<tf-button>`, `<tf-data-table>` …): Attribute und Properties werden zu Props, Callbacks zu DOM-Events, Kinder und `slot="…"` zu ReactNode-Props, verschachtelte Elemente teilen einen React-Baum (Kontext wie Form und UIProvider funktioniert). ESM und IIFE mit gebündeltem React (~150 kB gzip), Custom Elements Manifest und VS-Code-Daten. Doku „Plain HTML and frameworks", Demo `examples/html`, `e2e/elements.spec.ts` (Rendern, Events, Slots, Tastatur, axe beide Kits).

### Phase 15: Glas für UI über Karten, 3D und Video
- [x] Glas-Tokens in beiden Kits (Füllungen, Kante, Licht, Schatten, Backdrop-Filter), aus dem Theme abgeleitet
- [x] `surface="glass"` an Panel, Card, Dock, MapView; `UIProvider surface="glass"`; `.tf-glass` / `data-surface` ohne React
- [x] `FloatingLayout` (Slots über einem Hintergrund, auf dem Handy gestapelt), Muster „Map“
- [x] Barrierefreiheit: 4,5:1 über jedem Hintergrund, Fallbacks für reduzierte Transparenz, mehr Kontrast, Forced Colors und Browser ohne Backdrop-Blur; e2e-Test

Notiz (Robin: „Apple Liquid Glass mäßig, aber passend zu den Kits“): Halo-Glas ist weich und milchig (72 % Kartenweiß, 24 px Blur, Sättigung 180 %, Lichtkante oben, sanfter Glanz von oben), Pro-Glas dunkel und flach mit Haarlinie (74/72 %, 16 px Blur, kein Glanz, eckig). Alles über Tokens; die Komponenten-CSS (`08-glass.css`) ist für beide Kits gleich (Pro wie immer abgeleitet). Auf Glas biegt die Fläche die Alias-Tokens ihres Inhalts um (`surface`, `surface-sunken`, `accent`, Pros `bg-200/300` …), dadurch werden Eingabefelder, Tabs, Badges und Hover-Flächen automatisch durchscheinend; Schalter-Knöpfe bleiben deckend. In einer Glas-Region werden nur oberste Flächen Glas (kein Glas auf Glas), schwebende Ebenen (Menüs, Popover, Dialoge, Drawer) bekommen die stärkere Füllung, lose Bedienelemente (Suche, Chips, Icon-Buttons, Segmented) werden Glas-Pillen. Die Deckkraft ist so gewählt, dass Fließtext über Schwarz wie Weiß 4,5:1 hält und Sekundärtext über mittleren Tönen; die Fallbacks schalten die Tokens selbst um (in `tokens.css`, damit keine Spezifitätskämpfe entstehen). Nebenbei behoben: ein `UIProvider`-Teilbaum mit eigenen `tokens` ohne `theme` übernahm abgeleitete Farben vom äußeren Bereich (jetzt erbt er das Theme), das Scoping für `themes.css` erlaubt Attribut-Selektoren auf dem `data-kit`-Element, `Dock` übernimmt `className`/`style`, `MapView` nimmt `height="100%"`, im HTML-Guide hieß die Markenfarbe noch `--accent`. Tests: Unit (Provider, Props, FloatingLayout), `e2e/glass.spec.ts` (durchscheinend und geblurrt, Kontrast über Schwarz/Weiß/Grau/Seite, stärkere Füllung für Ebenen, `data-surface` auf dem `data-kit`-Element, reduzierte Transparenz und Forced Colors).

Nachbesserung (aus der Einführung in einer App, Karte mit Badge im unteren Slot): Auf dem Handy erbte das Slot-Raster die `min-height` des Layouts, rechnete sein Padding aber oben drauf (Content-Box). Das Layout wurde dadurch 2 × `--space-3` höher als angegeben (520 → 544 px), und mit fester Höhe ragte der untere Slot 12 px über den abgeschnittenen Rand. `.tf-floating-ui` hat jetzt `box-sizing: border-box` in beiden Kits; e2e-Test in `glass.spec.ts` (Beispiel, feste Höhe, `100%` in einem Elternteil fester Höhe).

### Phase 16: Motion
- [x] Schalter `motion="off" | "standard" | "expressive"` (UIProvider, `data-motion`), „Bewegung reduzieren“ gewinnt immer
- [x] Expressive-Stufe in beiden Kits (Halo: längere Einstiege, mehr Weg, Fokus-Blur; Pro: knackig, gestaffelt, ohne Federn und Blur)
- [x] Choreografie: Daten-Animationen warten auf ihre Karte, `CountUp` auch; `Stagger` unterhalb des Sichtbereichs startet beim Hineinscrollen
- [x] Schließen-Animationen für Popover, Tooltip, HoverCard, Combobox, Dialoge, Drawer, Command-Palette, Toasts; `usePresence`
- [x] Seitenübergänge (`startViewTransition`, CSS für `::view-transition`), `useMotion`
- [x] Doku: Guide „Motion“ mit Live-Demo, Motion-Schalter im Header, Replay an jeder Vorschau, Landingpage standardmäßig expressive

Notiz (Robin: „Pro mit optionaler expressive Stufe“): Bewegung hängt an Tokens: neu `dur-exit`, `motion-time` (Faktor für Choreografie-Verzögerungen), `motion-travel` (Faktor für Wege) und `motion-blur`; Keyframe-Wege und feste Verzögerungen sind damit skaliert, Standard sieht exakt aus wie vorher. `tokens.json` hat `motionLevels` (`off`, `expressive`), der Generator schreibt `[data-motion]`-Blöcke und unter `prefers-reduced-motion` immer `off`. Die bisherigen Reduced-Motion-Regeln gelten gespiegelt für `[data-motion="off"]`; `reduced()` und `CountUp` lesen die nächste `data-motion`-Einstellung im DOM. Gestaffelte Karten geben ihre Verzögerung als `--enter-delay` an ihren Inhalt weiter (Balken, Linien, Flächen, Punkte, Fortschritt, `CountUp`), dadurch zeichnen sich Diagramme erst, wenn ihre Karte da ist. Schließen: `usePresence` hält eine Ebene für `--dur-exit` im DOM (`data-closing`, `inert`), ohne Bewegung oder in Tests (Dauer 0) sofort weg wie bisher; `Modal`, `Drawer`, `CommandPalette` haben dafür ein optionales `open`, Toasts einen `leaving`-Zustand; Custom Elements ohne `open` verstecken sich weiterhin über `hidden`. Behoben: Im gescopten CSS (`themes.css`, `scoped.css`, also auch in der Doku) liefen dateiübergreifende Keyframes nie (Spinner, Skeleton-Schimmer, Pulse, Pop-ins), weil nur Keyframes derselben Datei umbenannt wurden. Tests: Unit (`motion.test.tsx`: Provider, `useMotion`, Ausblenden, Wiederöffnen, `off`, Toasts, `CountUp`, Reveal, View Transitions), `e2e/motion.spec.ts` (expressive staffelt länger als standard, `off` bewegt nichts, Drawer animiert heraus, Reduced Motion gewinnt, Header-Schalter wird gemerkt, Reveal beim Scrollen).

### Phase 17: Glas-Dashboards
- [x] Glas-Shell: in einem Glas-Bereich werden Top-Bar, Rail, Sidebar Glas, die Inhaltsfläche durchsichtig; was auf dem Rahmen liegt, liest die Glasfarben
- [x] Getöntes Glas: Kacheln und Karten mit Tönung legen sie über die Glasfüllung (`--glass-tint`)
- [x] `Ambient`: Hintergrund aus Kit-Farbfeldern (Halo pastell, Pro dezente Aurora), langsam treibend, Bild/Video mit Abdunklung oder eigene Ebene
- [x] Muster „Wellbeing“ (Schlaf, Streak, Schritte, Tagesziel, Achtsamkeit, Stimmung, Gewohnheiten, Journal), Beispiel `Ambient`, Doku, Tests

Notiz (Robin: „Dashboard komplett im Glass-Look mit subtle colored gradient oder Bildern, beliebt für Health- und Personal-Development-Apps“): Die Shell biegt in einem Glas-Bereich ihre Rahmen-Tokens um (`--frame` → Glas, `--on-frame` → Vordergrund …), dadurch folgen Navigation, Nutzer, Rail ohne eigene Regeln; Top-Bar, Rail, Sidebar und `StatTile` zählen als Glasflächen. Tönung: jede `tf-bg-*`-Klasse setzt `--tint`, Glas legt `color-mix(tint, --glass-tint)` zwischen Glanz und Füllung (Halo 62 %, Pro 40 %). Auf Glas steigt der zarteste Text eine Stufe (`ink-subtle`/`fg-300` → `muted-foreground`), weil Pros Kachel-Labels über mittleren Tönen sonst nur 4,16:1 erreichten (vom erweiterten Kontrast-Test gefunden). `Ambient`: Felder als radiale Verläufe (kein Filter-Blur, günstig), Bewegung nur über `translate`/`scale`, steht bei Motion `off`, pausiert außerhalb des Bildschirms (IntersectionObserver), Tokens `ambient-base`, `ambient-1…4`, `ambient-scrim`; Halo hell mischt die Pastelle mit 28 % ihrer Ink-Farbe, damit sie hinter milchigem Glas sichtbar bleiben. `AppShell` übernimmt jetzt `className`. Tests: Unit (Ambient, AppShell), `e2e/glass.spec.ts` läuft jetzt für Karte und Wellbeing (Glas-Shell, Kacheln, Kontrast samt Tönung; wartet, bis die Vorschau das gespeicherte Theme trägt), `e2e/motion.spec.ts` (Ambient treibt, steht bei `off`). Nachbesserung (Robin: „Topbar und Sidebar wirken strange, sollen fluid sein wie in den anderen Demos“): Die Glas-Shell behält jetzt das Layout der normalen Shell und macht ihren Rahmen selbst zu Glas; Topbar und Rail sitzen wie gewohnt ohne eigene Fläche darauf, statt als einzelne Glasteile zu schweben. Die Stimmungs-Auswahl im Beispiel ist ein `Segmented block` (volle Breite); `ToggleGroup` ist `fit-content`.

### Phase 18: Texte überschreibbar, Locale für Zahlen (Lücken aus der ersten App-Einführung)
- [x] `UIProvider locale` (BCP 47, Standard `en-US`) für alle Zahlen, Beträge, Prozente und Daten in Komponenten; `useFormat()`; Formatter mit optionalem Locale-Argument
- [x] `UIProvider messages`: jeder eingebaute Text (Accessible Names, Button-Texte, Platzhalter, Status-Wörter, Validierungsmeldungen) überschreibbar, teilweise, verschachtelt; `useUIStrings()`, `DEFAULT_STRINGS`, Typen `UIStrings`/`UIMessages`
- [x] `CountUp`/`StatTile` lesen Werte im Provider-Locale („13,05 €/m²“ in de-DE)
- [x] Doku „Text and locale“, Tests
- [x] `FileDrop` gibt die echten `File`-Objekte heraus (`onFiles`), Fortschritt nur vom Aufrufer (#28)
- [x] `Pagination` kontrolliert (`page`, `onChange`) (#29)
- [x] `Button`/`IconButton` reichen native Attribute durch (`aria-*`, `id`, `name`, `type` …) (#30)
- [x] `Gallery` mit `loading`/`referrerPolicy`, `BeforeAfter` mit `aria-valuetext` (#31)
- [x] `TextField` dokumentiert `required`, `min`, `max`, `step`, `name`; `PlanCard` mit `disabled` (#32)

Notiz (Robin: Upstream-PRs für die Lücken, die bei der ersten App-Einführung aufgefallen sind): Phase 11 hat das Label-System bewusst entfernt („nur UI-Kit“). Das bleibt so: es werden keine Übersetzungen mitgeliefert, eingebauter Text bleibt Englisch. Neu ist nur, dass jeder eingebaute Text überschreibbar ist, nicht nur die Haupttexte über Props, und dass das Locale der Formatter einstellbar ist. Die Texte liegen typisiert in `packages/core/src/strings.ts`, eine Gruppe pro Komponentendatei plus `SHARED_STRINGS`; Komponenten lesen sie mit `useStrings(GRUPPE)`. So zieht ein Bundle nur die Texte der benutzten Komponenten (Modal +0,7 KB gzip, ApprovalCard +0,9 KB, MapView +1,9 KB; ein einziges Objekt hätte jede Komponente um ~5 KB vergrößert). Kontext und Hooks liegen in `context.ts`, getrennt vom Provider, damit Komponenten kein Theming mitziehen. Texte mit Werten sind Funktionen (Wortstellung frei), Status-Wörter Gruppen nach englischem Schlüssel (eine Ebene tief gemergt). Props wie `title`/`label` gewinnen weiter. Server-Komponenten (`StatusScreen`, `AuthCard`) können den Kontext nicht lesen; ihre Texte bleiben Props. Die Beispiel-Navigation von `AppShell` (NAV, Rail, Dock) bleibt englischer Demo-Inhalt. Nebenbei behoben: `VoiceMode` zeigte mit `stateLabel` immer „Listening…“ (Operator-Vorrang). Tests: `strings.test.tsx` (Locale, Parsing, Überschreiben, Verschachtelung, Komponenten, jeder Schlüssel wird benutzt, keine englischen Accessible Names mehr hart im Code).

Notiz (Review der Schwester-PRs): In #30 nahm der Elements-Generator von jedem Props-Typ mit einem Typargument dieses Argument, aus `DataTableProps<R>` wurde `R`, und `<tf-data-table>` verlor alle Props (e2e `elements.spec` rot). Jetzt wird nur `NativeRest<…>` ausgepackt; Unit-Test für DataTable. #28–#32 sind vor diesem PR gemergt; ihre neuen Texte (FileDrop, BeforeAfter) stehen hier in `strings.ts`.

### Phase 19: Icon-Bibliothek
- [x] Bibliothek mit 690 Icons im Kit-Stil (Lucide, ISC; Markenlogos von Simple Icons, CC0), erzeugt von `scripts/icons.ts`, auf dem 24-px-Raster zentriert
- [x] `registerIcons` (tree-shakeable, `@twentyfirstmedia/<kit>/icons`), eigene Icons über `CustomIcons`, Warnung bei unbekannten Namen
- [x] Passkeys (`fingerprint`, `scanFace`, `keyRound` …), Social- und Markenlogos (`brandX`, `brandInstagram`, `brandGithub` …)
- [x] Doku-Seite „Icons“ mit Suche (inkl. Schlagwörtern), Kategorien, Filter und Kopieren per Klick; Custom Elements haben alle registriert; MCP `list_icons`/`check_usage` kennen die Bibliothek

Notiz (Robin: „Fingerabdruck für Passkey fehlt, Social-Media-Icons und viele mehr, mach das Paket deutlich kompletter“): Die 93 eingebauten Icons bleiben unverändert und ohne Einrichtung nutzbar, denn die Komponenten brauchen sie. Die Bibliothek fest einzubauen hätte jede Komponente um ~43 KB gzip vergrößert (Budget `Button` < 4 KB); deshalb werden Bibliotheks-Icons einmal mit `registerIcons` angemeldet, und nur die angemeldeten landen im Bundle. Linien-Icons kommen aus Lucide 1.70.0 (gleicher Stil: 24-px-Raster, 2 px, runde Enden). Kreise, Rechtecke, Linien und Polygone werden zu einem Pfad, jeder Teilpfad absolut (ein führendes relatives `m` hätte sonst am vorigen Teil angesetzt). Markenlogos sind gefüllt und auf 20/24 skaliert, damit sie optisch so groß wirken wie die Linien-Icons. Lucide 1.72.0 war erst wenige Stunden alt und fiel unter `minimumReleaseAge`; statt einer Ausnahme ist 1.70.0 gepinnt. LinkedIn, Microsoft, Slack, Teams, Skype, Windows und OpenAI gibt es bei Simple Icons nicht (Markeninhaber verbieten es); Apps können die offiziellen Dateien selbst registrieren. Lizenzhinweise in `packages/core/ICONS-LICENSE`. `@twentyfirstmedia/elements` registriert die ganze Bibliothek (158 → 203 KB gzip), damit Plain HTML ohne Build-Schritt alle Namen kennt. Tests: Unit (Registrierung, gefüllte Logos, Warnung, Kategorien vollständig, Generator aktuell), MCP, e2e (alle 658 Icons zentriert, Galerie sucht, filtert und kopiert).

Nachbesserung (Robin: „Sind die Icon-Sets komplett genug, insbesondere für AI, Twentyfirst Media, FollowerPilot, Capitaso, Chatteo, HQ, Tretu?“ – „Ja bitte alle“): Die Icons im Code der Apps wurden ausgelesen (HQ, FollowerPilot, Chatteo, Twentyfirst AI, influencer.ai, Tretu; Capitaso nutzt nur eingebaute Icons) und über die Exporttabelle von lucide-react 1.70 samt Aliassen mit dem Kit abgeglichen. Vorher waren 92–95 % je App abgedeckt; die 43 fehlenden Icons, die Kategorien Spiele und Karten/3D, mehr KI-Icons und 43 weitere Markenlogos kamen dazu, danach sind es 100 % (auch alle Markenlogos, die die Apps aus react-icons holen). LinkedIn, Microsoft, Windows, Slack, Skype, Amazon und OpenAI (bei Simple Icons nicht erlaubt) kommen auf Robins Entscheidung aus Font Awesome Free 7.3.1 (CC BY 4.0, Namensnennung in `ICONS-LICENSE`), auf das 24-px-Raster eingepasst. Eigene Produktlogos gehören nicht ins Kit; Apps registrieren sie selbst. Bibliothek jetzt 690 Icons (~60 KB gzip, nur wenn alles registriert wird).

### Phase 20: Sidebar und Shell mit Sidebar
- [x] Abstand unter Gruppenüberschriften (auch wenn der erste Eintrag aktiv ist), Zähler sitzen wieder in der Zeile
- [x] Varianten `floating`, `attached` (am linken Rand, volle Höhe) und `shell` (auf dem dunklen Rahmen)
- [x] Links (`href`, `linkAs` für Router-Links, `external`), Badges (`dot`, Wort), `disabled`, Aktionsmenü „…“, Gruppen einklappbar und mit Aktion („+“)
- [x] Eingeklappt: Tooltips und Flyouts mit Unterseiten (Maus, Klick, Pfeiltaste), Zustand per `storageKey`, ⌘B/Strg+B per `shortcut`
- [x] Telefon: Drawer hinter Menü-Knopf mit Fokusfalle, Esc, Scrim, Fokus zurück; `mobileOpen`/`onMobileOpenChange`
- [x] `UserMenu`, `WorkspaceSwitcher compact`, `AppShell navigation="sidebar"` mit `sidebarGroups`, `workspaces`, `userMenu`
- [x] Filter (Robin: „die Sidebar soll auch für Filter verwendet werden können“): `as="aside"` (Region statt Navigation), Einträge mit `checked` als Checkbox/Radio (`select: "single"`) mit Zählern, `content` für Regler und Felder, `collapsible`
- [x] Beispiele Sidebar, UserMenu, Muster „Sidebar Shell“, „Attached Sidebar“ und „Filter Sidebar“, Tests

Notiz (Robin: „Das Spacing ist nicht optimal, wenn die Sidebar Kategorien hat und der erste Punkt darunter ausgewählt ist … Sollte es nicht eine Version geben, die links am Rand attached ist? Und als ganzes Shell wie die Main Shell aus den Demos? Und deine anderen Vorschläge bitte auch alle“): Die Gruppenüberschrift hat jetzt eigenen Abstand nach unten (8 px) und zwischen Gruppen 20 px, die aktive Pille klebt nicht mehr am Label. Der Zähler nutzte `tf-subnav-count`, das in schmalen Shells absolut positioniert wird und in die Ecke sprang; die Sidebar hat jetzt `tf-sidebar-count`. Tooltips, Flyouts und Aktionsmenüs liegen in einem Portal und werden am Auslöser ausgerichtet (im Bildschirm gehalten, auch in transformierten Vorschauen). Der Drawer-Knopf (`tf-sidebar-bar`) erscheint nur ≤ 760 px; eingeklappt gibt es auf dem Telefon nicht. Die Shell mit Sidebar nutzt den vorhandenen `WorkspaceSwitcher` (jetzt mit `compact`) statt eines zweiten Bausteins; in Pro liegen Sidebar und Inhaltsfläche wie die übrige Shell auf einer Haarlinie. Kompaktes `UserMenu`: der Name steht als versteckter Text im Knopf statt als `aria-label`, sonst meldet axe, dass die sichtbaren Initialen nicht im Namen vorkommen. Tests: `packages/core/src/components/sidebar.test.tsx` (Links, Badges, Menü, Gruppen, Tooltip, Flyout per Tastatur, Speicherung, Tastenkürzel, Drawer, UserMenu, AppShell).

### Phase 21: Fluid und Wurzel-Props
- [x] `className` und `style` an der Wurzel jeder Komponente (rund 160 hatten eins oder beide ignoriert), Test über alle Referenz-Previews
- [x] Nichts ragt hinaus: Segmented, Tabs, ToggleGroup schrumpfen mit Ellipsis (`ToggleGroup block` neu), MobileTabBar `minmax(0, 1fr)`, CheckoutSteps einzeilig (`compact`), Alert-Aktionen unter dem Text, Quellen-Chips zweizeilig mit `detail`-Tooltip, RangeSlider-Felder in schmalen Spalten
- [x] TopBar: Navigation wechselt zu Icons, sobald die Beschriftungen nicht mehr passen; Konto mit Ellipsis und vollem Text im `title`; Suche schrumpft; `brand` als Node (auch `AppShell`)
- [x] SideRail aufklappbar (`expanded`, `toggle`) mit echten Tooltips; die erste Spalte der Inhaltsfläche folgt der Breite der Rail
- [x] Breadcrumb mit echten Links/Buttons und 24-px-Zielen; Pagination mit Link-Modus, `label`, gesperrten Enden
- [x] ListRow als Link, mit eigenen Aktionen außerhalb der Klickfläche, nicht-interaktiv, `titleLines`/`subtitleLines`; SelectMenu `size="sm"`; Table `stack` (Karten bei schmaler Breite)

Notiz (Robin: „Sämtliche Elemente sollten by default fluid sein, z. B. Tabs“ und die Capitaso-Liste vom 12.11.): Umgesetzt als „nie überlaufen, immer schrumpfen“ für alle Bausteine. Volle Breite bleibt bei Tabs, Segmented und ToggleGroup Opt-in (`block`), weil gestreckte Tabs als Navigation auf breiten Seiten falsch aussehen und die Referenz sie inhaltsbreit zeigt; auf Telefonen scrollen nicht-`block`-Varianten weiter seitlich. Die Wurzel-Props wurden per Skript an der obersten JSX-Wurzel jeder Komponente ergänzt und dort, wo schon ein Inline-Style stand, zusammengeführt; `root-props.test.tsx` umhüllt jede Komponente der Referenz-Previews mit einer Prüfklasse und einer Prüfvariable und meldet, wo eine fehlt (ausgenommen Provider, Helfer ohne eigenes Element und geschlossene Overlays). Die TopBar misst per `ResizeObserver`, ob die Navigation mit Beschriftungen in den Platz passt, den Marke, Extras und Konto übrig lassen, und merkt sich die volle Breite, damit sie bei mehr Platz wieder aufklappt.

### Phase 22: Formulare, Medien, Karte, Schriften (Capitaso-Liste)
- [x] TextField: Passwort anzeigen/verbergen, `action`-Slot; Checkbox mit 24-px-Trefferfläche; SearchField reicht `id`/`name`/Events/ARIA durch, `bindShortcut`, Tastenhinweis auf Touch aus
- [x] FileDrop `disabled`, `name`, abgelehnte Dateien nicht gelistet; OtpInput leert sich bei Fehler und per `reset()`
- [x] `QrCode` (lokal kodiert) und TwoFactorSetup mit `qrValue` und „Diesem Gerät vertrauen“; TilePicker `layout="list"`
- [x] CookieConsent `equalChoice`, `id`, `aria-describedby`, Links in Kategorien
- [x] Gallery kontrolliert, `label`, Pfeiltasten, Fokus in und aus der Lightbox; BeforeAfter scrollt vertikal, `pointercancel`; CountUp mit Endwert auf dem Server; PlanCard mit Preis-Node, Präfix, Hinweis, Link-Aktion und „Aktueller Tarif“
- [x] FloatingLayout: `controls`, `attribution`, Spaltenbreiten, `--floating-safe-*`, Bottom-Sheet unter 720 px
- [x] Tokens `ramp-1…5` für Karten und Heatmaps in beiden Kits; statische WOFF-Schriften unter `fonts/og/`

Notiz: Der QR-Encoder (`packages/core/src/qr.ts`, Byte-Modus, Versionen 1–40, Fehlerkorrektur L/M/Q/H, Maske mit der geringsten Strafpunktzahl) ist eigener Code ohne Laufzeit-Abhängigkeit, damit Geheimnisse wie der TOTP-Schlüssel das Gerät nicht verlassen; `qr.test.ts` dekodiert jede Stufe und Längen bis 800 Zeichen mit jsQR (nur devDependency). Das Passwort-Symbol `eyeOff` kommt aus der Icon-Bibliothek und wird von `forms.tsx` selbst registriert. Die Pro-Tints sind Statusflächen (info/ok/warn …) und für Kartenrampen zu laut; statt sie umzufärben gibt es in beiden Kits die neutralen Rampen `ramp-1…5`, gemischt aus `chart-1` und dem Hintergrund (in beiden Themes ruhig). Statische WOFF-Dateien kommen aus den nicht-variablen Fontsource-Paketen (devDependencies der Kits), weil Satori weder woff2 noch variable Schriften lesen kann.

### Phase 23: Life – Wellbeing, Gesundheit, KI-Hinweise, Einwilligungen
- [x] `HabitTracker`, `MoodPicker`, `VitalTile`, `ActivityRings`, `SleepChart`, `MedicationList`, `JournalEntry`, `GoalCard`
- [x] `InsightCard` (Quelle, „Warum sehe ich das?“, Annehmen/Später/Verwerfen) und `ConsentList` (Zugriffe je Quelle, abschaltbar, widerrufbar)
- [x] Doku-Gruppe „Life“, Muster Health, Habits & journal, Data access; Tests

Notiz (Robin: „AI-first Life-MCP-Dashboard mit Wellbeing, Organisation, Finanzen, Versicherungen“): Erster von zwei Teilen. Gesundheitswerte zeigen ihren Status immer in Worten (im/über/unter dem Normalbereich) und nie nur über Farbe; der Normalbereich ist ein Band mit Markierung. Statusangaben, die von der Uhrzeit abhängen (Medikation fällig/verpasst), setzt die App, damit Server und Client gleich rendern. Die Gesichter der Stimmungsskala, die Flamme der Serie und `heartPulse`, `pill`, `target` kommen aus der Icon-Bibliothek und werden von `life.tsx` selbst registriert. `InsightCard` nutzt die Quellen-Chips des Chats, damit jede KI-Aussage dieselbe Herkunftsangabe hat; `ConsentList` ist bewusst pro Scope schaltbar, weil Gesundheits- und Bankdaten nach DSGVO zweckgebunden freigegeben werden. Teil 2: Geld, Versicherung, Fristen, Dokumente und die Übersicht.

### Phase 24: Life – Geld, Versicherung, Fristen, Dokumente
- [x] `BudgetList`, `SubscriptionList`, `NetWorthCard`
- [x] `DeadlineList` und `DocumentList` (Tage ab `today`, überfällig/bald/später)
- [x] `PolicyCard`, `CoverageMatrix`, `ClaimTimeline`
- [x] Muster Money, Insurance und Life overview; Tests

Notiz: Zweiter Teil. Fristen und Ablaufdaten zählen Kalendertage in UTC ab einem `today`, das die App übergibt, damit Server und Client gleich rendern und die Zeitzone keinen Tag verschiebt. Beträge laufen durch `useFormat()`, Summen von Abos rechnen alle Perioden auf Monat und Jahr um und lassen gekündigte weg. Policennummern lassen sich maskieren („•••• 1938“), weil die Übersicht oft geteilt oder vorgelesen wird. Die Deckungsmatrix ist eine echte Tabelle mit Beschriftung und nennt jeden Status in Worten.

### Phase 25: Life in Glas, mitwachsende Aktionsleisten
- [x] Life-Karten (`VitalTile`, `JournalEntry`, `GoalCard`, `InsightCard`, `ConsentList`, `NetWorthCard`, `PolicyCard`) mit `surface` und als Glasflächen im Glas-Provider
- [x] Muster Health, Habits & journal und Life overview in Glas über `Ambient`
- [x] Aktionsleisten werden in schmalen Boxen voll breit, in sehr schmalen untereinander

Notiz (Robin: „mehr mit Glass machen, perfekt für diese“ und „Buttons sollten in dünneren Karten oder mobil fluider sein“): Die Life-Karten stehen jetzt in derselben Glasliste wie Panel und Card, verschachtelt bleiben sie klar. Eine `InsightCard` setzt `--tint` nach ihrem Ton, auf Glas bekommt sie dadurch einen zarten Farbschleier. Eine Sidebar auf dem Shell-Rahmen (`.shell`) war im Glas-Provider eine zweite Glasschicht auf der Glas-Shell und wirkte deckend weiß; sie bleibt jetzt klar wie Topbar und Rail. Aktionsleisten messen sich selbst (`container: tf-actions`), nicht die Karte: Ein Container auf `.tf-card`/`.tf-panel` ließ breitenlose Karten in Flex-Zeilen auf 0 px schrumpfen (im UserMenu-Beispiel gefunden). Deshalb zählen nur die eigenen Fußleisten der Komponenten und `.tf-row`s mit nur Buttons direkt in einer Spaltenbox (Panel, Card, Dialog, Popover, Form), die immer die volle Breite haben. Die Aktionen der `PolicyCard` stehen neben dem Verlängerungsdatum und sind deshalb ausgenommen. Ein Prüfskript hat auf allen Seiten bei 390 und 1440 px kontrolliert, dass keine Leiste schmaler als ihre Box wird. Der Glas-Test prüft die drei neuen Muster (durchscheinend, Kontrast über Schwarz, Weiß und Grau, Fallbacks) und schaut nur auf oberste Flächen.

### Phase 26: Connectors für einen Life-MCP
- [x] `ServiceMark`, `ConnectorGallery`, `ConnectionList`, `SyncStatus`, `AgentActivity`; Scope-Stufen in `ConsentList`; `formatRelative`
- [x] 72 Markenlogos und 18 Linien-Icons
- [x] Muster Connections, Connect und Agent activity; Doku-Gruppe „Connectors“; Tests

Notiz (Robin: „Life-MCP, damit KI-Agenten beim Organisieren helfen“, mit einer Liste von 42 Diensten): Noch keine App und kein MCP, nur die UI-Bausteine. Logos kommen nur aus offenen Sets (Simple Icons CC0, Font Awesome Free CC BY 4.0). Für Google Fit, Apple Health, Apple Fitness, Apple Home, Scalable Capital, PCCADDIE, Hole19, Trackman, Dyson, eufy, Dreame, Wolt, Careem, Getsafe, ottonova und HanseMerkur gibt es dort kein Logo. Wir zeichnen keine Marken nach; `ServiceMark` zeigt dann ein Monogramm, und die App kann über `logo` die lizenzierte Grafik einsetzen. Berechtigungen haben eine Stufe (lesen, handeln, Geld) und „fragt vorher“, damit sichtbar ist, was ein Agent ohne Rückfrage darf. Relative Zeiten laufen über `Intl.RelativeTimeFormat` mit einem `now`, das die App übergibt (gleiches Rendering auf Server und Client). Teil 2 folgt: Widgets für die Daten der Dienste (Smart Home, Auto, Medien, Training, Anrufe, Reisen und Bestellungen, Golf, Depot).

### Phase 27: Daten der verbundenen Dienste
- [x] `DeviceTile`, `VehicleCard`, `NowPlaying`, `WorkoutCard`, `CallLog`, `ReservationCard`, `Scorecard`, `HoldingsList`
- [x] Muster Home (Glas), Trips & orders, Golf, Investments; Tests

Notiz: Zweiter Teil zum Life-MCP. Jede Karte kann über `service` zeigen, aus welchem Dienst die Daten stammen (kleines `ServiceMark`). Schalter, Schloss und Klima sind echte Umschalter (`role="switch"` bzw. `aria-pressed`) mit gleichbleibender Beschriftung; den Zustand nennt die Karte daneben in Worten. Die Golfkarte nutzt die üblichen Zeichen (Kreis für Birdie, Quadrat für Bogey) und sagt jeden Score für Screenreader in Worten. Einheiten, die `Intl` nicht kennt (kW, kcal, bpm), werden als Text an die formatierte Zahl gehängt. Alle Karten werden im Glas-Provider zu Glas; die Home-Seite ist im Glas-Test.

### Phase 28: Echte Anbieter-Logos
- [x] 23 Logos ohne offene Quelle aus der Originalgrafik der Anbieter (Websites, Apple-Marketingseiten, Wikimedia Commons), Google Fit, Outlook, Teams aus Material Design Icons
- [x] Quellen in `scripts/brands/index.json`, Hinweis in `ICONS-LICENSE` (auch in `elements`), Test dafür
- [x] Breite Wortmarken (`wide`) zeichnet `ServiceMark` größer

Notiz (Robin: „wir wollen alle echten Anbieter-Icons“, Entscheidung: in der Icon-Bibliothek des Kits): Für die 20 Marken gab es in keinem offen lizenzierten Set ein Logo. Jedes Logo stammt aus der Originaldatei des Anbieters (SVG der Website, bei Apple die Marketing-Grafiken, bei Doctolib und WHOOP Wikimedia Commons), wurde in hoher Auflösung gerendert und als einfarbiger Pfad auf das 24-px-Raster gebracht, ohne es nachzuzeichnen oder zu verändern. Wo das Original ein farbiges Feld mit Zeichen ist (Careem, Scalable), ist das Zeichen das Icon. Die Logos sind Marken und Grafiken der Inhaber und nicht von der MIT-Lizenz gedeckt; das steht in `ICONS-LICENSE` und im README, mit dem Angebot, ein Logo auf Wunsch des Inhabers zu entfernen. `@twentyfirstmedia/elements` bündelt die Icons und liefert den Hinweis jetzt mit (vorher fehlte er dort auch für Simple Icons und Font Awesome). Getsafe ist das deutsche Versicherungs-Start-up (hellogetsafe.com), nicht die US-Firma unter getsafe.com.

### Phase 29: CRM-Kern
- [x] `RecordHeader`, `PropertyList`, `RecordTimeline`, `DealCard`, `Pipeline`, `TaskList`, `LeadScore`, `MergeRecords`, `ImportMapper`
- [x] Muster Contact, Company, Deals (Pipeline-Seite) und Tasks; Doku-Gruppe „CRM“; Tests
- [x] Listenzeilen und Organigramm passen sich schmalen Boxen an

Notiz (Robin: „vollständiges CRM für jede Art: Agentur, Real Estate, Kanzlei usw.“): Teil 1 von 3, branchenneutral. Ein Datensatz (Person, Firma, Deal, Akte) hat überall dieselben Teile: Kopf mit Status, Eigentümer, Aktionen und Kennzahlen, Felder mit Bearbeiten an Ort und Stelle (Enter speichert, Escape bricht ab) und einen Verlauf, der nach Tagen gruppiert, Angepinntes oben hält und nach Typ filtert. Die Pipeline zeigt pro Phase Anzahl, Summe und gewichteten Wert; Deals lassen sich ziehen oder über das Menü der Karte verschieben (Tastaturweg), Deals, die zu lange in einer Phase liegen, sind auch in Worten als „Stale“ markiert. Beim Bauen der Muster fiel auf: `ListRow` drückte den Titel in schmalen Spalten auf einen Buchstaben pro Zeile, und ein breites `OrgChart` war links abgeschnitten statt scrollbar. Zeilen in Panels und Karten messen sich jetzt selbst (Container, unter 220 px rückt das Badge unter den Text), das Organigramm zentriert mit `safe center`. Ein Container auf `StatTile` wurde verworfen: in Rastern mit automatischer Spaltenbreite (Deploy-Schritte in `UptimeBar`) ließ er die Kacheln zusammenfallen; das Deals-Muster nutzt stattdessen ein `auto-fit`-Raster. Teil 2 (Angebot, Signatur, Sequenzen, Forecast, Anrufe, Termine, Zeiten, Gantt) und Teil 3 (Makler und Kanzlei) folgen.

### Phase 30: CRM für Vertrieb und Agentur
- [x] `QuoteBuilder`, `SignatureStatus`, `SequenceSteps`, `Forecast`, `CallPanel`, `BookingSlots`, `TimeTracker`, `Timesheet`, `Gantt`
- [x] Muster Quote, Sales forecast, Outreach und Agency project; Tests

Notiz: Teil 2 von 3. Angebote rechnen beim Tippen (Rabatt je Zeile, optionale Posten zum Ankreuzen, Mehrwertsteuer); in schmalen Boxen wird jede Zeile zur Karte mit beschrifteten Feldern. Signaturen zeigen Stand und Reihenfolge, „Erinnern“ nur bei denen, die das Dokument schon haben. Sequenzen rechnen Öffnungs- und Antwortraten aus `sent` und sagen sie in Worten. Der Forecast stapelt Gewonnen (kräftig), Commit und Best Case gegen eine Quotenlinie und nennt Erreichung und Lücke. Anruf, Timer und Zeiterfassung ticken jede Sekunde, mit festem `now` für Server-Rendering und Screenshots. Stundenzettel markieren Tage unter dem Soll auch für Screenreader. Das Gantt-Diagramm liest jede Aufgabe mit Zeitraum und Fortschritt vor und scrollt auf kleinen Bildschirmen in seiner Box. Klassen wurden vorher auf Kollisionen geprüft: `.tf-call` gehört schon `CallLog`, darum heißt der Wählbereich `.tf-dialer`, die Terminwahl `.tf-slots` (neben `.tf-booking`). Die Kacheln auf Forecast und Deals stehen jetzt 2×2, damit lange Beträge passen.

### Phase 31: CRM für Makler und Kanzleien
- [x] `MatchList`, `ViewingList`, `ConflictCheck`
- [x] Muster Broker listing und Law matter; Tests

Notiz: Teil 3 von 3. Damit deckt das Kit ein CRM für Agenturen, Makler und Kanzleien ab. Makler: passende Käufer mit Trefferquote und erfüllten oder fehlenden Kriterien (fehlende werden als „not met“ vorgelesen), Besichtigungen mit Stand und Feedback als Sterne und Zitat; Exposé, Bewertung und Energieklasse kommen aus dem Bestand. Kanzleien: die Kollisionsprüfung vor Mandatsannahme (Beteiligte als Tags, Treffer aus früheren Mandaten mit Grund, Konflikte vor möglichen Treffern, Entscheidung „freigegeben“ oder „abgelehnt“), dazu Fristen (`DeadlineList`), Zeiterfassung und Akte aus Teil 1 und 2. Zeilen und Listen messen sich selbst und stapeln sich in schmalen Spalten. `PropertyList` rundete Prozentwerte auf ganze Zahlen (3,57 % Käuferprovision wurde zu 4 %) und zeigt jetzt bis zu zwei Nachkommastellen.

### Phase 32: Lücken aus der FollowerPilot-Migration (Teil 1)
- [x] Fokusfalle für Overlays, die mit `open` geöffnet werden (CommandPalette, Drawer, Modal, ConfirmDialog, ExportDialog)
- [x] `hideLabel` an allen Feldern, `IconButton` als Link (`href`, `linkAs`), `AppShell fill`
- [x] Icons `volume`, `volumeOff`, `trophy`, `receipt` im eigenen Satz; Doku-Seiten IconButton und AppShell; Tests

Notiz (Robin: FollowerPilot hat den Admin auf 0.9.0 umgestellt und listet, was fehlte): `useTrap` lief nur beim Mounten, als die Ref noch leer war. Jetzt läuft die Falle, sobald `active` wahr wird, und gibt den Fokus beim Schließen zurück. Weil `Portal` seine Kinder einen Render später zeigt (und nur sich selbst neu rendert), wartet die Falle bis zu zehn Frames auf das Element; den Fokus zum Zurückgeben merkt sie sich schon beim Öffnen. `Modal` hatte gar keine Falle; damit die Demos auf der Doku-Seite nicht den Fokus beim Laden schnappen, gibt es `inline` (auch `<tf-modal>` nutzt es, weil sein Rahmen selbst fängt). `IconButton` konnte schon `asChild`, das war nur nicht dokumentiert; dazu kommen `href` und `linkAs`. Drei der vier Icons gab es in der Bibliothek; der Generator lässt Namen des eigenen Satzes dort weg, darum exportiert die Bibliothek `volume`, `trophy` und `receipt` weiter als veraltete Aliase, damit bestehende Imports nicht brechen.

### Phase 33: Lücken aus der FollowerPilot-Migration (Teil 2)
- [x] DataTable: Zeilen als Links (`rowHref`, `linkAs`, `onRowClick`), gesteuerte Sortierung und Auswahl, `stack`, eingebaute Seiten (`pageSize`, `pageSizes`, `rowCount`)
- [x] `@twentyfirstmedia/ui-core/shadcn.css` und Anleitung „Moving from shadcn/ui“
- [x] Tests (DataTable, Brücke ohne Farbliterale und nur unter `[data-kit]`)

Notiz: Die erste Zelle wird zum echten Link der Zeile (Tab, Enter, Mittelklick, Prefetch). Ein Klick auf eine andere Stelle der Zeile löst diesen Link aus, damit ein Router-Link clientseitig navigiert; ⌘/Strg-Klick und Mittelklick öffnen einen neuen Tab, eigene Bedienelemente der Zeile bleiben unberührt. Gesteuerte Sortierung sortiert nicht selbst; die Auswahl hält Schlüssel auch von Zeilen anderer Seiten. Für Serverseiten gibt es `rowCount`. Die gestapelten Karten bekamen für Zellen ohne Spaltennamen ein leeres Label mit Abstand; das fällt jetzt weg. Die shadcn-Brücke nutzt nur Kit-Tokens, steht ohne `@layer` (gewinnt gegen Tailwinds Utilities) und wirkt nur unter `[data-kit]`. Farben brauchen nichts, weil beide Kits shadcns Variablennamen schon definieren. Die Zuordnung von Tailwinds Farbpalette zu den Statusfarben ist mit `data-kit-colors="status"` zuschaltbar, weil Diagramme die Palette auch absichtlich nutzen. Die Vorlage `admin-compat.css` aus FollowerPilot lag nicht im Repo; die Brücke ist nach der Liste aus dem Auftrag gebaut.

### Phase 34: shadcn-Brücke, Felder mit Icon (0.10.1)
- [x] Felder behalten ihr eigenes Innenpolster links und rechts (`pl-*`, `ps-*`, `p-*`, `pr-*`, `pe-*`, auch mit Varianten), Haken `data-icon="leading"`/`"trailing"`
- [x] Test in beiden Kits und beiden Dichten (`e2e/shadcn.spec.ts`), Anleitung ergänzt

Notiz (Meldung aus FollowerPilot): `padding-inline` der Brücke überschrieb das `pl-9` der shadcn-Suchfelder, das Icon lag auf dem Platzhalter. Die Brücke setzt das Polster jetzt je Seite und nur, wenn das Feld diese Seite nicht selbst setzt; die Erkennung läuft über die Klassennamen in `:where()`, damit die Spezifität gleich bleibt.

### Phase 35: AppShell mit Leiste oben im Sidebar-Modus (0.11.0)
- [x] `topbar` mit `topStart`, `topEnd` (und `topExtra`), Marke oben links genau so breit wie die Sidebar (aus- und eingeklappt)
- [x] Rahmen, Leiste und Sidebar als ein L um die Fläche; mit `fill` bleiben Leiste und Sidebar stehen; Handy: Leiste der Sidebar mit Aktionen rechts und Suche hinter einem Icon-Button; Glas
- [x] Beide Kits, hell/dunkel, beide Dichten; Unit-Tests und `e2e/shell-bar.spec.ts`; Doku-Beispiel auf der AppShell-Seite

Notiz (Wunsch aus FollowerPilot): Die Leiste ist ein Subgrid über beide Spalten der Shell. Die Marke steckt in der ersten Spalte mit `contain: inline-size`, trägt also nichts zur Breite bei und ist damit immer genau so breit wie die Sidebar, auch während sie ein- und ausklappt. Den eingeklappten Zustand hält jetzt die Shell (gesteuert, `sidebar.collapsed`/`onCollapsedChange` gehen weiter durch), damit die Marke oben zur Kurzform wechselt. Auf dem Handy bleibt die Leiste der Sidebar (Menü und Marke, Drawer wie bisher); daneben stehen die Aktionen, die Suche öffnet sich über der ganzen Zeile, Escape schließt sie. Halo: Ist die Shell nicht die ganze Seite, behält sie rechts und unten den schmalen Rahmen, sonst zeigt die gerundete Ecke der Fläche eine Kante vom Rahmen. Pro: Leiste und Sidebar auf `--frame` (bg-100), eine Haarlinie unter der Leiste und neben der Sidebar.

### Phase 36: AppShell-Korrekturen aus dem FollowerPilot-Admin (0.11.1)
- [x] Glas mit `fill` und Leiste: Leiste und Sidebar sehen gleich aus (oben und mit Inhalt unter der Leiste), Glaskarten unverändert; Token `--glass-blur`
- [x] Sidebar `storageKey` überschreibt den gespeicherten Zustand nicht mehr (gesteuert, ungesteuert, StrictMode)
- [x] `brandDot={false}` an AppShell und TopBar; Doku-Hinweis `overflow-x: clip` statt `hidden` bei `fill`

Notiz: Ein `backdrop-filter` auf der Shell macht sie zur Backdrop-Root für alles darin. Jeder Filter in ihr (Leiste, Karten) sieht nur die halbtransparente Tönung der Shell und malt sie ein zweites Mal darüber; deshalb war die Leiste fast deckend. Der Vorschlag aus FollowerPilot war, der Shell den Filter ganz zu nehmen und die Farbanhebung auf den Hintergrund (Ambient) zu legen. Dann wäre der Rahmen über Fotos und Karten nicht mehr weichgezeichnet, und Glaskarten in der Shell sähen anders aus. Stattdessen liegt die Glasfläche einer Shell mit `fill` und Leiste auf `::before` hinter dem Inhalt. Die Shell selbst hat keinen Filter, die Leiste blendet nur weich (`--glass-blur`) ohne eigene Tönung. Gemessen über einem flachen Hintergrund: Abstand Leiste zu Sidebar vorher 8 bis 50 Farbstufen, jetzt höchstens 4; Glaskarten weichen höchstens um 1 ab. Ohne `fill` bleibt die Shell, wie sie war. Sidebar: Die Schreib-Wirkung lief im selben Commit wie die Lese-Wirkung und schrieb den Anfangswert, bevor der gespeicherte Wert ankam. Jetzt wartet sie, bis der Zustand den gespeicherten Wert zeigt.

### Phase 37: Sidebar-Eltern, die selbst Seiten sind (0.12.0)
- [x] Eltern mit `items` und `href`: Beschriftung als Link zur Seite, Chevron als eigener Button (`aria-expanded`, `aria-controls`, „Show/Hide … pages“ aus den Strings)
- [x] Aktuell auf der eigenen Seite, „enthält die aktuelle Seite“ bei einem Kind; beim Navigieren aufklappen, ohne vom Leser geöffnete Eltern zu schließen
- [x] Eingeklappt: Klick aufs Icon öffnet die Seite, Hover oder → das Flyout mit der Elternseite zuerst; Handy-Drawer: Beschriftung navigiert und schließt, Chevron klappt nur
- [x] Eltern ohne `href` wie bisher; Tests für beide Arten; Beispiel auf der Sidebar-Seite

Notiz (Wunsch aus FollowerPilot): Bisher war ein Eintrag mit `items` immer ein einziger Button, sein `href` wurde ignoriert. Seiten wie „Orders“ über „SMM Orders“ waren so aus der Sidebar nicht erreichbar. Deutsche Texte liefert das Kit nicht mit (es ist nur Englisch); Apps setzen `showPages`/`hidePages` über `UIProvider messages`. Das Aufklappen beim Navigieren fügt nur hinzu: Ein von Hand zugeklappter Eintrag öffnet sich erst wieder, wenn der Leser auf eine seiner Seiten wechselt.

### Phase 38: shadcn-Brücke, Switch mit der Geometrie des Kits
- [x] `[data-slot="switch"]` und `switch-thumb` bekommen Maße, Einzug und Weg des Kit-Switches (Halo 40×24, Pro 28×16 mit Haarlinie), für shadcn v3 und v4; Knopf ohne Schatten, fest auf Glas
- [x] Test vergleicht die Brücke mit dem echten `.tf-switch` beider Kits; Demo im Leitfaden „Moving from shadcn/ui“

Notiz (Meldung aus FollowerPilot): Die Brücke hat den Switch nur umgefärbt. shadcns Maße blieben, der Knopf saß schief und gequetscht. Gewünscht war 40×24 in beiden Kits. Pro hat aber laut `reference/pro` einen eigenen Switch (28×16, Haarlinie, 10px-Knopf mit 1px Radius); die Brücke folgt in Pro also diesem, sonst sähe ein shadcn-Switch anders aus als der des Kits. Leitfäden können jetzt Live-Demos per Marker `<!-- demo: name -->` einbetten.

### Phase 39: Nacharbeiten zu 0.12.0 (0.12.1)
- [x] shadcn-Brücke: `transform: none` und der Ruheplatz per `translate` stehen in getrennten Regeln; der Test prüft die Brücke auch so, wie Lightning CSS sie verkleinert
- [x] Glas-AppShell auf dem Handy: Die Sidebar-Schublade zeichnet die Seite darunter weich (`--glass-filter`), in beiden Kits
- [x] CI: Die Browser-Tests laufen auf sechs parallelen Runnern statt auf einem (etwa 10 statt 40 Minuten); der Check `e2e` fasst sie zusammen

Notiz (Meldungen aus FollowerPilot): Lightning CSS, der CSS-Optimierer von Next.js, fasst `transform: none` und `translate` einer Regel zu `transform: translate(3px)` zusammen. Das `translate` der Regel für „an“ kam dann obendrauf, der Knopf saß rechts am Rand. Die Schublade hatte auf Glas nur die halbtransparente Füllung des Rahmens ohne Weichzeichnung, der Seiteninhalt schien scharf durch das Menü.

### Phase 40: Vier Verbesserungen aus dem FollowerPilot-Admin (0.13.0)
- [x] DataTable: Bereichsauswahl mit Umschalt-Klick und Umschalt+Leertaste, gesteuert und in `stack`
- [x] shadcn-Brücke: v3- und v4-Karten mit gleichen Abständen; Alerts in den Statusfarben nach Ton, auf Glas als durchscheinende Tönung
- [x] `UIProvider floating="solid"`: Menüs, Popover, Auswahllisten, Hovercards, Navigationsmenü, BulkBar und die Inhalte der Brücke bleiben auf Glas fest
- [x] Tests (Unit, e2e für Brücke und Kits), Demo der Alert-Töne im shadcn-Leitfaden, Doku

Notiz: Die Umschalttaste kommt beim Klick aus dem Mausereignis. Bei Leertaste meldet der Browser einen Klick ohne Umschalttaste, darum merkt sich die Tabelle sie beim Tastendruck. Die Auswahl ändert weiter das native `change`, ohne `preventDefault`, sonst springt das Häkchen einer gesteuerten Checkbox zurück. shadcns Alert setzt kein `data-variant`; „destructive“ wird zusätzlich an der Klasse `text-destructive` erkannt. Die BulkBar nutzt die Rahmenfarbe; durchsichtig wird sie nur in einer Glas-Shell, also wird sie auch nur dort fest gemacht. Inhalte der festen Ebenen bekommen ihre Tokens (`--surface` …) per `inherit` zurück; liegt eine solche Ebene im DOM innerhalb einer Glasfläche statt in einem Portal, erbt sie deren Werte.

### Phase 41: Standard-Rahmen für Apps (0.14.0)
- [x] `AppearanceMenu` (Popover in der Topbar: Stil, Theme, Dichte, Bewegung, Glas) und `AppearanceProvider` mit `useAppearance`, `appearanceScript` gegen Aufblitzen, Speicherung im Gerät oder per `initial`/`onChange` im Konto
- [x] `SearchTrigger`: Suchfeld-Optik als Knopf für die `CommandPalette`, mit ⌘K
- [x] Demos AppShell, Dashboard und SidebarShellScreen im Standard-Rahmen (Sidebar, Topbar mit Suche und Aussehen-Menü); eigene Seiten für AppearanceMenu und SearchTrigger; README-Bilder neu
- [x] Installationsanleitung, `init`-Vorlage der CLI und `build_screen` des MCP-Servers beginnen mit dem Standard-Rahmen; Tests (Unit, e2e)

Notiz (Wunsch aus FollowerPilot): Der Admin von FollowerPilot hatte das Aussehen-Menü oben rechts und die Topbar mit Suche selbst gebaut. Das ist jetzt der Standard des Kits; Apps dürfen weiter ihren eigenen Rahmen bauen. Die Texte kommen aus `APPEARANCE_STRINGS`. Der Suchknopf bekommt seinen Namen aus dem sichtbaren Text (axe `label-content-name-mismatch`), `label` nur, wenn er den Text enthält.

### Phase 42: HQ auf dem Kit, Teil 1: Rahmen, Freigaben, Koordination (0.15.0)
- [x] Grundlagen: `UIProvider linkAs` (ein Router-Link für die ganze App), `BulkActionBar` (auch in DataTable), `DaySeparator`, `Highlight`
- [x] App-Rahmen: `AppearanceMenu` mit Markenfarbe, Vorschau und Sheet auf dem Handy; `AppShell` mit `pathname`, Glocke, Aussehen-Menü, Tab-Leiste mit „Mehr“, Skip-Link und Safe Areas; `NotificationCenter`, `Stepper`, `InputGroup`
- [x] Freigaben: `ChangePreview`, `CommandPreview`, `MessagePreview`, `CampaignPreview`, `DocumentPreview`, `EventPreview`, `MoneyPreview`; `ApprovalCard` mit Passkey-Schritt, Handy-Layout und kompakter Form; `ApprovalInbox` mit Filtern und „Erledigt“; `CommandWhitelist`, `DomainHeader`
- [x] Koordination: `AgentNetwork` (Hierarchie als Live-Graph mit Übergaben, Liste auf dem Handy), `CoordinationTicker`
- [x] Tests (Unit mit deutschen Texten, e2e), Doku-Seiten, Changesets

Notiz (Auftrag aus HQ, 27.11.2026): HQ stellt seine ganze Oberfläche auf das Kit um. Abweichungen vom Auftrag: Texte kommen nicht über eine `labels`-Prop je Komponente, sondern wie im ganzen Kit über `UIProvider messages` (ein deutsches Wörterbuch für die App); Tests prüfen, dass mit deutschen Texten kein Englisch übrig bleibt. Dichte und Bewegung behalten die drei Stufen des Kits. Der Passkey-Schritt ist eine Prop (`stepUp`) statt automatisch je Familie. Befehle haben drei Risikostufen (lesen, ändern, kritisch). Das Handy-Sheet der Popover steckt in `sheet.tsx`, weil DataTable sonst sein Größenbudget reißt.

### Phase 43: HQ auf dem Kit, Teil 2: Chat, Kalender, Mail, Dateien, Finanzen, Mission Control (0.15.0)
- [x] Chat: Aktionen an Nachrichten (Kopieren, Neu erzeugen, Bearbeiten mit `MessageEditor`, `VersionSwitch`, Daumen mit Kommentar), `RichText` mit Tabellen, Aufgabenlisten und sicheren Links, Erwähnungen mit `@` als Chips, Diktat (von der App gesteuert), Sprachnachrichten, Tippen, Mitlesen mit „Einsteigen“; `ChatThread`, `HandoffLine`, `SystemLine`, `VoiceNote`, `VoiceLog`; `ChatList` mit Gruppen, Status und Such-Tokens; `ChatWorkspace` mit Zurück auf dem Handy und verstellbarem Detailbereich; `VoiceMode` mit Unterbrechen und Verlauf
- [x] Kalender: `CalendarView` (Tag, Woche, Monat, Agenda, mehrere Kalender, Ziehen zum Anlegen, Zusagen), `EventInvite`
- [x] Webmail: `MailHtml` (Sandbox, Bilder erst auf Klick), `RecipientInput`, `MailComposer` (Später senden, Rückgängig), `MailFolders`, `MailFilterBar`, `MailRulesEditor`, `AutoReplyEditor`, `MailRouteList`; `InboxList` mit Auswahl und `BulkActionBar`, Abmelden mit einem Klick
- [x] Dateien und Finanzen: `FileBrowser`, `InvoiceEditor` mit `InvoicePreview`, `ExportDialog` für die Buchhaltung (DATEV), `ImportSuggestions`, `PeriodLock`; Brand-Studio: `PaletteSwatches`, `AssetCard`
- [x] Muster `MissionControlScreen`: Chat mit dem Haupt-Agenten in der Mitte, Freigaben, Kosten, `AgentNetwork` und `CoordinationTicker` drumherum, Tabs auf dem Handy, Glas über `Ambient`
- [x] Tests (Unit mit deutschen Texten, e2e), Doku-Seiten, Changesets, README-Zahlen

Notiz: Diktat nutzt nicht die Web Speech API, weil die Audio an Dritte schickt; die App liefert Zustand und Zwischentext. „Rückgängig“ beim Senden zeigt das Kit, die App hält die Mail in der Zeit zurück. Handy-Layouts richten sich nach der Breite der Komponente (Container Queries), nicht nach dem Fenster. Die Buchhaltungs-Ausfuhr ist eine Variante von `ExportDialog` statt einer eigenen DATEV-Komponente. Die Bündelgrenze von `Button` steigt auf 4,5 KB, weil drei Icons (Mikrofon, Mikro aus, Kamera) fest eingebaut sind.

### Phase 44: Nacharbeiten für Apps mit vielen Agents, Mail, Kalender und Dateien (0.16.0)
- [x] Rahmen (HQ-Auftrag 11a): `AppearanceMenu extraRows`, `AppShell tabBar={{ items, more }}`, Marke als Link (`brandHref`) mit Zeichen allein im eingeklappten Sidebar (`brandMark`, `brandLabel`), eigene Filter in `NotificationCenter`/`NotificationList` (`filters`, `kind` an Einträgen)
- [x] Viele Agents (11b): `AgentNetwork` mit einklappbaren Leitungen (`collapsed` am Knoten und als Liste, `defaultCollapsed`, `onCollapsedChange`), Zahl der versteckten Agents an der Leitung, Übergaben an Versteckte laufen zur Leitung, `minZoom` mit Scrollen statt Verkleinern; `Tabs` mit `TabItem` und `count`
- [x] Chat (11c): `ChatList` mit `approvals`, `quickFilters`, einklappbaren Gruppen, zwei Avataren, `badge`; `ChatWorkspace backButton={false}` und `view="both"`; `Composer onVoiceStart`/`onVoiceEnd`, `dictation.lockField`, `onSend` mit `false` oder Promise; `ChatMessage traceHref`, `authorRole`, `domId`
- [x] Freigaben (11d): `ApprovalCard options[].choices`, `.onSelect`, `.sub` und `label`; `ApprovalInbox globalKeys`, `collapseFilters`, `mobileHref`
- [x] Zeitzone, Dateien, Kalender, Mail (11e): `UIProvider timeZone` (mit `toZoned`, `fromZoned`, `useTimeZone`) in `useFormat`, `CalendarView`, `EventInvite`, `EventPreview`, `DaySeparator`, Mail- und Dateidaten; `FileBrowser createActions` und `loadFolders`; `EventInvite calendars`/`calendarId`/`onCalendarChange` und `note`; Slots in `InboxList`, `MailThread`, `MailComposer`, `MailFolders`, `MailRulesEditor`, `AutoReplyEditor` mit Tabelle in der Doku
- [x] Einstellungen, Anmeldung, Fehlerseiten (11f): `StatusScreen`-Texte über die Strings, `AuthCard aside`, `SettingsRow` als Kinder von `SettingsLayout`, `SecretField writeOnly`
- [x] Freigabe-Vorschauen (11g): Tabellen mit Namen (`label`), `ChangeField.id` als `data-field`, `DocumentPreview lines`, `EventPreview facts`, `MoneyBooking net`/`tax`/`meta`, `MessagePreview media.node`, `CommandPreview title`
- [x] Tests (Unit, axe), Doku-Seiten, Changeset

Notiz (Auftrag aus HQ, 29.11.2026): Alles ist optional und abwärtskompatibel. Abweichungen: Die Rolle an `ChatMessage` heißt `authorRole`, weil `role` schon user/assistant/system ist. `minZoom` hat den bisherigen Wert 0,3 als Vorgabe (sonst ändert sich jedes bestehende Netz); HQ setzt z. B. 0,7. J/K gehen mit `globalKeys` überall, A–D bleiben an den Fokus der Liste gebunden (eine Entscheidung soll nicht aus Versehen fallen). Die Zeitzone rechnet im Kalender mit der Wanduhr der Zone; Tage ohne Uhrzeit (Fälligkeit, Ende der Abwesenheitsnotiz) bleiben, wie sie sind. Die Tages-Gruppen von CRM-Zeitleiste, Anrufliste und Agent-Aktivität folgen der Zone ebenfalls, andere Datumsrechnungen (Datumsauswahl, Aufgaben-Fälligkeiten) nicht.

### Phase 45: Nacharbeiten aus Drive und Webmail (0.17.0)
- [x] `"use client"` (0.16.1): `StatusScreen` las seit 0.16 den Kontext ohne die Direktive, ein Server-Component stürzte ab; dazu `foundation`, `inputs`, `qr-code`. Ein Test prüft jedes Modul mit Hooks oder Kontext und die Direktive in `dist`
- [x] Drive (HQ-Auftrag 11h): `Modal` liegt über der Seite (Portal, wie `ConfirmDialog`; `inline` bleibt an Ort und Stelle), damit auch die Dialoge von `FileBrowser`; Rechte je Eintrag (`canRename`, `canMove`, `canTrash`), Wort je Upload (`note`), weitere Spalten (`columns`), eigener Dialog `FilePicker` für Ordner und Dateien (`pick`, `load`, `roots`, `onPick(entry, trail)`)
- [x] Webmail (11i): `MailHtml` streng (`allowCid`, `blockedLabel`), `InboxList` (`highlight`-Bereiche, `snippet` als Node, `density="compact"`, Shift-Bereich mit `onCheckedChange(ids, info)`, ↑/↓/Home/End, `label`, `busy`, `focusId`, `data-id`), `MailThread` (`open`, `defaultOpen`, `onOpenChange`, ankommende Mails öffnen, `label`), `MailFolders` (`count`, `countTone`, `countLabel`, `href` nicht gefolgt mit `onSelect`, Ablehnungen als Rückgabe, `parentPicker`, `canCreateIn`, `confirmMessage`), `MailComposer` (`format="text"`, `quote`, Anhang `note`/`thumb`, `onClose`, `scheduleOptions`, `signatureUnavailable`, ein Absender als ein Feld), `AccountSwitcher` (Tastatur, `shortcut`, `groupByDomain`, `note`/`tone`, `onHighlight`, `id`), `MailFilterBar` (`toggles`, `chips`), `MailRulesEditor` (`fields`, `ops`, `actionTypes`, `stopOption` mit `MailRule.stop`, `reorderable`), `AutoReplyEditor` (`withTime`, `contactsOnly`, `hint`), `SignatureEditor preview`, neu `MailWorkspace`
- [x] Tests (Unit, axe), Doku-Seiten (neu `FilePicker`, `MailWorkspace`), Changeset

Notiz (Auftrag aus HQ, 29.11.2026): Alles optional und abwärtskompatibel, mit zwei bewussten Verhaltensänderungen: `Modal` ohne `inline` rendert jetzt in ein Portal über der Seite (vorher an Ort und Stelle, was mit Fokusfalle und `aria-modal` nie gemeint war), und `MailHtml` erlaubt `cid:` nur noch mit `allowCid` (Browser lösen `cid:` ohnehin nicht auf, sichtbar ändert sich nichts). Abweichungen vom Auftrag: Der Bestätigungstext von `MailFolders` heißt `confirmMessage(folder, kind)`, weil `confirmText` bei `ConfirmDialog` schon „zum Bestätigen eintippen“ heißt. Die Sortierung der Regeln heißt `reorderable`, das Häkchen für `stop` erscheint mit `stopOption`, die Zeit der Abwesenheitsnotiz mit `withTime` (keine Namen im Auftrag). ↑/↓ in `InboxList` bewegen den Fokus zwischen den Zeilen, ohne die Tab-Reihenfolge zu ändern (kein Roving-Tabindex), und Buchstaben bleiben bei der App (J/K). Rechte je Datei: eine Sammelaktion erscheint nur, wenn jeder gewählte Eintrag sie erlaubt. `MailFilterBar` kennt eigene Filter als `chips` mit `onRemove`; „Filter löschen“ entfernt sie mit. Das Schnellwahl-Menü von „Später senden“ hat Vorgaben (morgen früh, morgen Mittag, nächster Montag früh), `scheduleOptions={false}` schaltet es ab. Die Ablehnung des Servers kommt als Rückgabewert von `onCreate`/`onRename` (String oder abgelehntes Promise), nicht als eigener Prop.

### Phase 46: Kleine Nacharbeiten aus Drive und Webmail (0.18.0)
- [x] `Menu`: Einträge als Links (`href`, `target`, `rel`, `download`), damit „In neuem Tab öffnen“ und „Link kopieren“ wie im Browser gehen; `FileBrowser itemMenu(item)` mit eigenen Aktionen je Datei und Ordner
- [x] `MailComposer`: `cc={false}`/`bcc={false}` ohne Feld und Umschalter, `sendLabel`/`sendingLabel`
- [x] `AccountSwitcher`: das Tastenkürzel öffnet nur einen sichtbaren Umschalter (den ersten), `triggerLabel` als Name des Auslösers; `MailRulesEditor matchOption={false}`
- [x] Tests (Unit, e2e für Kürzel und Link-Eintrag, axe), Doku-Seiten (neu `Menu`), Changeset

Notiz (Auftrag aus HQ 11j, 29.11.2026): Alles optional und abwärtskompatibel. Entscheidungen: Die eigenen Aktionen von `itemMenu` stehen nach den eingebauten, mit einem Strich abgesetzt und vor „In den Papierkorb“ (Gefährliches bleibt unten); Striche am Anfang, am Ende und doppelte fallen weg. Ein gesperrter Link-Eintrag ist ein gesperrter Button, damit er nie gefolgt wird; Leertaste löst einen Link-Eintrag aus wie jeden anderen. Mit `cc`/`bcc={false}` bleiben Empfänger, die der Entwurf schon in Cc/Bcc hat, sichtbar, damit niemand die Mail ungesehen bekommt. „Sichtbar“ beim Kürzel heißt: verbunden, nicht in `display: none` oder `inert`, nicht `visibility: hidden` und mit Größe; in jsdom gibt es kein Layout, Tests müssen `getBoundingClientRect` setzen. `triggerLabel` ersetzt den Namen, die Zeile darunter (Domain, Hinweis, Anzahl) hängt mit Komma an: sonst fehlt Sichtbares im Namen (WCAG 2.5.3, axe `label-content-name-mismatch`); dafür steht zwischen den beiden Zeilen ein Leerzeichen, das im Flex-Layout nicht gezeichnet wird. Neu ist der Typ `AccountSwitcherAccount`. `matchOption={false}` zeigt „all of these match“ als Text (bei einer vorhandenen Regel mit `any` deren Wort, nichts wird umgeschrieben). Keine neuen Texte nötig.

### Phase 47: Creator-Gruppe, neues Logo, vollständige Doku (0.19.0)
- [x] Gruppe „Creator“: `CharacterSheet`, `ReferenceBoard`/`ReferenceTile`, `PostCard`, `PostPreview`, `ContentCalendar`, `MaskEditor`, `OverlayEditor`, `JobTray` (auch als Pill für die Topbar), `ModelCompare`, `PromptField`, `ReelPlayer`
- [x] Muster `CreatorStudioScreen` und `ContentPlannerScreen`
- [x] Icons `characterSheet`, `reference`, `maskBrush`, `outpaint`, `reel`, `story`, `wardrobe` in der Bibliothek
- [x] Neues Logo „21ui“ auf Website, Doku, Social-Karten, Favicon, App-Icons und im README (ohne Text daneben)
- [x] Doku-Seiten für alle bisher undokumentierten Komponenten (ModelPicker, ThinkingLine, BudgetStop, Legend, FormField, SignatureEditor, AttachmentPreview, SideRail, FileCard, PermissionMatrix, StatusShape); ein Test hält jede exportierte Komponente auf einer Doku-Seite
- [x] Landingpage: Gruppe Creator, Mission Control und Creator Studio unter den gezeigten Screens; Zahlen in README und Icon-Leitfaden

Notiz: Der Wunsch kam aus einer App für KI-Personen und Social Content. Rollen und Stärke der Referenzen sind kompakte Auswahlen statt Segmente, weil drei Segmente auf eine Kachel von ~160px nicht passen. Variablen im PromptField sind Chips unter dem Feld; im Text bleiben sie `{name}`. Status der Posts laufen über die Badge-Töne des Kits (geplant = info, in Prüfung = signal). Der Kalender zieht mit Pointer-Events statt HTML5-Drag, damit Touch geht. Die Beispiele zeichnen ihre Bilder als SVG-Data-URLs und ein 3-KB-WebM, damit die Doku keine Anfragen macht.

### Phase 48: Nacharbeiten an den Creator-Komponenten aus der App (0.20.0)
- [x] `PostCard`: `showCaptionCount`; mit `onOpen`/`href` ist die ganze Karte klickbar (ein gestreckter Link oder Button, Checkbox und Aktionen darüber)
- [x] `ReferenceBoard`: `groupLayout="columns"` stellt die Rollengruppen ab ca. 960px Boardbreite nebeneinander (Container Query)
- [x] `OverlayEditor`: `squash` und `tilt` im Wert, `perspective` mit zwei Reglern, `showOpacity`, `previewOpacity`; `.tf-overlayed-art` als stabile Klasse dokumentiert
- [x] `MaskEditor`: `outpaintPresets` ersetzen die eingebauten Formate, `snapToPresets` rastet ein und springt per Pfeiltasten, die Preset-`id` kommt in `onPaddingChange` und `onSubmit` mit; `maxPadding` wächst mit den Presets
- [x] `ModelCompare`: `onOpen(resultId)` macht das Bild zur Schaltfläche „View larger: …“ (`enlargeResult`)
- [x] `PromptField`: `libraryMode="replace"` ersetzt den ganzen Text über die Bearbeitung des Browsers, Strg/⌘+Z holt ihn zurück (`promptReplaced`)
- [x] Tests, Beispiele auf den Doku-Seiten, Changesets

Notiz: Alles abwärtskompatibel, ohne neue Props bleibt Verhalten und Markup gleich; einzige sichtbare Änderung: mit `onOpen`/`href` öffnet jetzt die ganze PostCard statt nur das Bild, wie gewünscht. Die Preset-`id` wird nur mitgegeben, wenn `outpaintPresets` oder `snapToPresets` gesetzt ist, damit bestehende Aufrufe exakt gleich bleiben. `squash` und `tilt` werden immer gezeichnet, sobald der Wert sie trägt; `perspective` steuert nur die Regler. Die Perspektive zeichnet `rotate(tilt) scaleY(squash) rotate(−tilt)`.

## Offen (Robin)
- Nach dem ersten Release über Trusted Publishing (0.2.1): je Package „Publishing access“ auf „Require two-factor authentication and disallow tokens“, npm-Token löschen, Secret `NPM_TOKEN` löschen
- Hosting: die Doku läuft auf `ui.twentyfirst.media`; später evtl. `twentyfirst.design`
- `.md`-Dateien sollten mit `Content-Type: text/markdown; charset=utf-8` ausgeliefert werden (Hosting-Einstellung)
