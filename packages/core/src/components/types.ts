import type {
  ChangeEvent,
  CSSProperties,
  ElementType,
  FocusEvent,
  InputHTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  Ref,
} from "react";
import type { IconName } from "../icons.js";
import type { ToastOptions } from "../toast-store.js";
import type { Density, Kit, Motion, Surface, Theme } from "../provider.js";

export type { IconName, ToastOptions, Surface };

/* Props of every component, ported from the reference (design-system/components/index.d.ts). */

/** Every component accepts an extra class and inline style on its root element. */
export interface BaseProps {
  className?: string;
  style?: CSSProperties;
}

export type Tint = "sky" | "mint" | "lilac" | "butter" | "blush";

export interface IconProps extends BaseProps {
  name: IconName;
  size?: number;
  label?: string;
  className?: string;
}
/**
 * Native attributes `Button` and `IconButton` pass to their `<button>` (or, with `asChild`, to the
 * child). Every other attribute of `<button>` (`data-*`, events such as `onKeyDown`, `ref` in
 * React 19) is passed on as well; these are the ones worth knowing.
 */
export interface NativeButtonProps {
  id?: string;
  /** Form field name and value, sent with the form when this button submits it. */
  name?: string;
  value?: string;
  /** The id of the form this button belongs to, when it sits outside it. */
  form?: string;
  title?: string;
  tabIndex?: number;
  autoFocus?: boolean;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  /** For disclosure and menu triggers: whether what the button controls is open. */
  "aria-expanded"?: boolean | "true" | "false";
  "aria-controls"?: string;
  "aria-haspopup"?: boolean | "true" | "false" | "menu" | "listbox" | "tree" | "grid" | "dialog";
  /** For toggle buttons. */
  "aria-pressed"?: boolean | "true" | "false" | "mixed";
  "aria-current"?: boolean | "true" | "false" | "page" | "step" | "location" | "date" | "time";
}
export interface ButtonProps extends BaseProps, NativeButtonProps {
  variant?: "primary" | "secondary" | "soft" | "ghost" | "danger" | "danger-solid";
  size?: "md" | "sm";
  icon?: IconName;
  iconRight?: IconName;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  children?: ReactNode;
  /** Render the single child element (a link, a router Link) with the button's look instead of a <button>. */
  asChild?: boolean;
}
export interface IconButtonProps extends BaseProps, NativeButtonProps {
  icon: IconName;
  /** Accessible name and tooltip (`aria-label` and `title`); `aria-label` or `title` override them. */
  label: string;
  variant?: "soft" | "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "button" | "submit" | "reset";
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  /** Render the single child element (a link) with the button's look; the icon is placed inside it. */
  asChild?: boolean;
  /**
   * Render a link instead of a button (middle-click, ⌘-click, prefetch): `label` stays its
   * accessible name and tooltip. Use `linkAs` for a router link (e.g. Next.js `Link`).
   */
  href?: string;
  /** The link component for `href` (default `a`), e.g. Next.js `Link`. */
  linkAs?: ElementType;
  children?: ReactNode;
}
export interface ChipProps extends BaseProps {
  selected?: boolean;
  icon?: IconName;
  count?: number;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  children?: ReactNode;
}
export interface BadgeProps extends BaseProps {
  tone?: Tone;
  dot?: boolean;
  live?: boolean;
  children?: ReactNode;
}
export interface TintIconProps extends BaseProps {
  icon: IconName;
  tint?: Tint | "plain";
  label?: string;
  size?: number;
}
export interface AvatarProps extends BaseProps {
  name: string;
  src?: string;
  size?: number;
  tint?: Tint | "surface-sunken";
}
export interface AvatarStackProps extends BaseProps {
  names: string[];
  max?: number;
  size?: number;
}
export interface FieldProps extends BaseProps {
  label?: string;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  /** Form field name: the value's key in `Form`, and where its validation message shows. */
  name?: string;
  id?: string;
  required?: boolean;
}
export interface InputProps extends FieldProps, BaseProps {
  type?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}
export interface SelectProps extends FieldProps, BaseProps {
  options: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (e: ChangeEvent<HTMLSelectElement>) => void;
}
export interface TextareaProps extends FieldProps, BaseProps {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  rows?: number;
  disabled?: boolean;
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}
export interface SearchFieldProps extends BaseProps {
  placeholder?: string;
  /** Accessible name (default: the placeholder, or "Search"). */
  label?: string;
  /** Accepted for uniform filter bars; this control never shows its label (it is always the accessible name only). */
  hideLabel?: boolean;
  /** The key hint, e.g. "⌘K" (hidden on touch screens). */
  shortcut?: string;
  /** ⌘/Ctrl + the hint's last key (K for "⌘K") focuses the field, except while typing elsewhere. */
  bindShortcut?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
  onFocus?: (e: FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
  id?: string;
  name?: string;
  autoFocus?: boolean;
  /** For a search with suggestions (combobox): role, aria-controls, aria-activedescendant … */
  inputProps?: InputHTMLAttributes<HTMLInputElement>;
}
export interface CheckboxProps extends BaseProps {
  name?: string;
  value?: string;
  required?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  children?: ReactNode;
  disabled?: boolean;
  label?: string;
}
export interface SwitchProps extends BaseProps {
  name?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  children?: ReactNode;
  spread?: boolean;
  disabled?: boolean;
  label?: string;
}
/** A tab with more than a label: its own value and a count badge. */
export interface TabItem {
  label: string;
  /** What `value`, `onChange` and `panels` use (default the label). */
  value?: string;
  /** A badge after the label, e.g. open approvals; read with the label ("Approvals, 3"). Hidden at 0. */
  count?: number;
  /** `"signal"` draws the count in the signal colour. */
  countTone?: "neutral" | "signal";
}
export interface TabsProps extends BaseProps {
  /** The tabs: labels, or `TabItem`s with a value and a count. */
  items: (string | TabItem)[];
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  block?: boolean;
  /** Content per tab; renders the tab panels under the bar, wired with tab/tabpanel roles. */
  panels?: Record<string, ReactNode>;
  /** Accessible name of the tab list. */
  label?: string;
}
export interface StatTileProps extends BaseProps {
  value: ReactNode;
  label: string;
  tint?: Tint | "surface" | "placeholder";
  delta?: string;
  delay?: number;
}
export interface CardProps extends BaseProps {
  title?: string;
  description?: string;
  meta?: string[];
  corner?: ReactNode;
  status?: ReactNode;
  actions?: ReactNode[];
  tint?: Tint | "surface";
  onClick?: () => void;
  children?: ReactNode;
  eyebrow?: ReactNode;
  /** `"glass"`: translucent glass over what is behind (maps, 3D, video, photos); `"solid"` opts out inside a glass `UIProvider`. */
  surface?: Surface;
}
export interface EventCardProps extends BaseProps {
  kind?: "meeting" | "deadline" | "review" | "launch" | "incident";
  label: string;
  date: string;
  time: string;
  tint?: Tint;
  icon?: IconName;
  actions?: boolean;
  children?: ReactNode;
}
export interface PanelProps extends BaseProps {
  side?: boolean;
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children?: ReactNode;
  /** `"glass"`: translucent glass over what is behind (maps, 3D, video, photos); `"solid"` opts out inside a glass `UIProvider`. */
  surface?: Surface;
}
export interface PageHeaderProps extends BaseProps {
  /** A breadcrumb above the title (see `Breadcrumb`): labels, or items with `href`/`onClick`. */
  crumbs?: (string | Crumb)[];
  /** The element crumb links render as, e.g. Next.js `Link`. */
  crumbLinkAs?: ElementType;
  title: string;
  subtitle?: string;
  actions?: ReactNode[];
}
export interface NavItem {
  /** Stable id (default the label); `active` and `onNavigate` use it. */
  id?: string;
  label: string;
  icon: IconName;
  count?: number;
  /** `"signal"` draws the count in the signal colour (e.g. open approvals). */
  countTone?: "neutral" | "signal";
  /** Renders the item as a link (with `linkAs`, or `UIProvider linkAs`, for a router's link). */
  href?: string;
}
export interface TopBarProps extends BaseProps {
  /** The product name, or a node (a logo mark with the name). */
  brand?: ReactNode;
  /** The status dot after the brand (default `true`). */
  brandDot?: boolean;
  /** Makes the brand a link (with `linkAs`), usually to the home page. */
  brandHref?: string;
  /** Accessible name of the brand link (default: its text). */
  brandLabel?: string;
  tag?: string;
  items: NavItem[];
  /** Id (or label) of the current page. */
  active?: string;
  user?: { name: string; email?: string };
  /** Called with the item's id (or label). */
  onNavigate?: (id: string) => void;
  extra?: ReactNode;
  userOpen?: boolean;
  onUser?: () => void;
  /** The element items with an `href` render as (default `UIProvider linkAs`, else `a`). */
  linkAs?: ElementType;
}
export interface RailItem {
  label: string;
  icon: IconName;
  active?: boolean;
  count?: number;
  onClick?: () => void;
  /** Renders the button as a link (with the rail's `linkAs`). */
  href?: string;
}
export interface SideRailProps extends BaseProps {
  top?: RailItem[];
  bottom?: RailItem[];
  /** Names next to the icons (controlled); every button has a tooltip while collapsed. */
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** A button at the foot that expands and collapses the rail. */
  toggle?: boolean;
  /** Accessible name of the rail (default "Tools"). */
  label?: string;
  /** The element items with an `href` render as (default `UIProvider linkAs`, else `a`). */
  linkAs?: ElementType;
}
export interface FloatingLayoutProps extends BaseProps {
  /** What the UI floats over, filling the layout: a map, a 3D canvas, a video, a photo. */
  background?: ReactNode;
  /** Bar along the top edge (search, filters, title). */
  top?: ReactNode;
  /** Column on the start side (layers, lists, settings). */
  start?: ReactNode;
  /** Column on the end side (details of the selected thing). */
  end?: ReactNode;
  /** Bar along the bottom edge (dock, playback, a summary). */
  bottom?: ReactNode;
  /** Controls of the background (zoom, compass, locate) in the free corner above the bottom bar. */
  controls?: ReactNode;
  /** Source notes of the background (map attribution), under `controls`, clear of every slot. */
  attribution?: ReactNode;
  /** Width of the start column (default 320px) and of the end column (default 340px). */
  startWidth?: number | string;
  endWidth?: number | string;
  /**
   * Below 720px of width the end slot becomes a bottom sheet over the background, with a handle
   * that expands and collapses it (default true). `false` stacks it with the others.
   */
  endSheet?: boolean;
  /**
   * Height of the layout (default 640). Below 720px of width the slots stack: top, start, end,
   * bottom. The layout sets `--floating-safe-top/-start/-end/-bottom` (px) to the space its
   * slots take, so map libraries can keep their own controls clear of them.
   */
  height?: number | string;
  /** Glass for every surface in the slots (default) or solid surfaces. */
  surface?: Surface;
  /** Accessible name of the region. */
  label?: string;
  children?: ReactNode;
}
export interface AmbientProps extends BaseProps {
  /** Colours of the soft fields (any CSS colour); default the kit's `--ambient-1…4`. */
  colors?: string[];
  /** A photo (or, with `video`, a video) instead of the fields, under a scrim that keeps it calm. */
  src?: string;
  /** Treat `src` as a video (muted, looping, still with motion off). */
  video?: boolean;
  /** Let the fields drift slowly (default true). Still with motion off; paused off screen. */
  animate?: boolean;
  /** Cover the window behind the page instead of the nearest container. */
  fixed?: boolean;
  /** Your own layer (a canvas, WebGL, a map) instead of fields or media. */
  children?: ReactNode;
}
export interface DockItem {
  label: string;
  icon: IconName;
  tint?: Tint | "plain";
  onClick?: () => void;
  /** Renders the button as a link (with the dock's `linkAs`). */
  href?: string;
}
export interface DockProps extends BaseProps {
  items: DockItem[];
  label?: string;
  /** The element items with an `href` render as (default `UIProvider linkAs`, else `a`). */
  linkAs?: ElementType;
  /** `"glass"`: translucent glass over what is behind (maps, 3D, video, photos); `"solid"` opts out inside a glass `UIProvider`. */
  surface?: Surface;
}
export interface TableColumn {
  key: string;
  label: string;
  align?: "left" | "right";
  width?: number | string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- rows are app data
  render?: (row: any) => ReactNode;
}
export interface TableProps extends BaseProps {
  columns: TableColumn[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- rows are app data
  rows: Record<string, any>[];
  animate?: boolean;
  /**
   * Cards instead of columns when the table's box is narrow (up to 600px): every row stacks its
   * cells, each with its column label. Without it narrow tables scroll sideways.
   */
  stack?: boolean;
}
export interface ProgressProps extends BaseProps {
  value: number;
  tint?: "sky" | "mint" | "butter";
  label?: string;
}
export interface ToastProps extends BaseProps {
  icon?: IconName;
  tint?: Tint;
  action?: string;
  onAction?: () => void;
  children?: ReactNode;
}
export interface EmptyStateProps extends BaseProps {
  title: string;
  text?: string;
  icon?: IconName;
  tint?: Tint;
  action?: ReactNode;
}
/** A breadcrumb: a plain label, or one with an address or a handler. */
export interface Crumb {
  label: string;
  href?: string;
  onClick?: () => void;
}
export interface BreadcrumbProps extends BaseProps {
  /** The trail; the last one is the current page. Items with `href` are links, with `onClick` buttons. */
  items: (string | Crumb)[];
  /** The element links render as (default `a`), e.g. Next.js `Link`. */
  linkAs?: ElementType;
  /** Makes every crumb but the last a button; receives its index. */
  onNavigate?: (index: number) => void;
  /** Accessible name of the navigation (default "Breadcrumb"). */
  label?: string;
}
export interface PaginationProps extends BaseProps {
  /** Number of pages. */
  total: number;
  /**
   * The current page (1-based). Controlled together with `onChange`; without `onChange` it is
   * only the start page, as in earlier versions (prefer `defaultPage` for that).
   */
  page?: number;
  /** Start page when uncontrolled (default 1). */
  defaultPage?: number;
  /** A page was picked (previous, next or a number); receives the new 1-based page. */
  onChange?: (page: number) => void;
  /** Link mode for server-rendered lists: the address of a page; pages become links. */
  href?: (page: number) => string;
  /** The element links render as (default `a`), e.g. Next.js `Link`. */
  linkAs?: ElementType;
  /** Accessible name of the navigation (default "Pagination"), e.g. "Search results pages". */
  label?: string;
}
/**
 * The app's own tab bar for `AppShell` on phones. Entries are page ids (or labels) from `nav` /
 * `sidebarGroups`, which bring their icon, address and count, or whole `MobileTabBarItem`s.
 */
export interface AppShellTabBar {
  /** The tabs, in order. */
  items: (string | MobileTabBarItem)[];
  /**
   * What "More" lists: page ids or items. Default: every page that is not a tab; `[]` hides "More".
   */
  more?: (string | (MobileTabBarItem & { group?: string }))[];
}
export interface AppShellProps extends BaseProps {
  /** Id (or label) of the current page; or let `pathname` find it. */
  active?: string;
  /**
   * The current path (`usePathname()` in Next.js): the page whose `href` matches it marks itself,
   * the longest match winning, so `/settings/billing` marks "Billing" before "Settings".
   */
  pathname?: string;
  /**
   * The element nav items with an `href` render as everywhere in the shell (top nav, sidebar, tab
   * bar, rail, dock), e.g. Next.js `Link`; default `UIProvider linkAs`, else `a`.
   */
  linkAs?: ElementType;
  /** The bell in the top bar: unread count, a popover (a sheet on phones) with the list. */
  notifications?: NotificationCenterProps;
  /** The look menu (`AppearanceMenu`) in the top bar; `true` for the default one. */
  appearance?: boolean | AppearanceMenuProps;
  /**
   * On phones (up to 760px wide): a tab bar at the bottom with the first pages (default 4) and
   * "More" for the rest. `true` or the number of tabs, or the app's own choice of tabs
   * (`{ items, more }`, see `AppShellTabBar`).
   */
  tabBar?: boolean | number | AppShellTabBar;
  /** A "Skip to content" link before the navigation (default true). */
  skipLink?: boolean;
  /** Id of the `<main>` element the skip link jumps to (default generated). */
  mainId?: string;
  /** The product name, or a node (a logo mark with the name; collapsed sidebars show it whole). */
  brand?: ReactNode;
  /** The status dot after the brand (default `true`); turn it off next to a logo of your own. */
  brandDot?: boolean;
  /** Makes the brand a link (with `linkAs`), usually to the home page. */
  brandHref?: string;
  /**
   * A logo mark shown alone where the brand has no room: in the collapsed sidebar (and the bar
   * above it). Without it a string brand shows its first letter there.
   */
  brandMark?: ReactNode;
  /**
   * Accessible name of the brand while only the mark shows (default: `brand` when it is a string).
   * Also names the brand link.
   */
  brandLabel?: string;
  tag?: string;
  nav?: NavItem[];
  user?: { name: string; email?: string };
  onNavigate?: (label: string) => void;
  topExtra?: ReactNode;
  sheetStyle?: CSSProperties;
  contentKey?: string | number;
  side?: ReactNode;
  dock?: boolean;
  dockItems?: DockProps["items"];
  railTop?: RailItem[];
  railBottom?: RailItem[];
  /**
   * `top` (default): navigation in the top bar, tools in the side rail. `sidebar`: a labelled
   * sidebar on the frame, with groups, nesting and a drawer on phones.
   */
  /**
   * The shell is the whole page: at least the viewport's height (100dvh), no outer radius, the
   * sheet fills the rest; on desktop the sidebar stays in view while the page scrolls, on phones
   * the sheet starts right under the sidebar's bar.
   */
  fill?: boolean;
  navigation?: "top" | "sidebar";
  /** With `navigation="sidebar"`: groups instead of the flat `nav` list. */
  sidebarGroups?: SidebarGroup[];
  /** With `navigation="sidebar"`: more sidebar props (collapsed, storageKey, shortcut, linkAs …). */
  sidebar?: Partial<Omit<SidebarProps, "variant" | "groups">>;
  /** With `navigation="sidebar"`: the workspace switcher at the top instead of the brand. */
  workspaces?: WorkspaceSwitcherProps;
  /** The account menu's entries (with `navigation="sidebar"` at the foot of the sidebar). */
  userMenu?: (MenuItem | "-")[];
  /**
   * With `navigation="sidebar"`: a bar across the top of the frame. The brand (or `workspaces`)
   * moves into its start, as wide as the sidebar below it (expanded or collapsed); `topStart`
   * follows it, `topEnd` sits at the end. Frame, bar and sidebar read as one L around the sheet.
   * Content given here goes between `topStart` and `topEnd`. On phones the bar is the sidebar's
   * bar (menu button and brand) with `topEnd` on the right and `topStart` behind an icon button.
   */
  topbar?: boolean | ReactNode;
  /** With `topbar`: right after the brand, e.g. a search field or a command palette trigger. */
  topStart?: ReactNode;
  /** With `topbar`: at the end of the bar (buttons, menus); `topExtra` goes there too. */
  topEnd?: ReactNode;
  /**
   * With `topbar` on phones: what stands in for `topStart` (default: an icon button that opens
   * `topStart` over the bar).
   */
  topStartCompact?: ReactNode;
  /** The icon of that button (default `search`). */
  topStartIcon?: IconName;
  /** The accessible name of that button (default "Search"). */
  topStartLabel?: string;
  children?: ReactNode;
}
export interface StaggerProps extends BaseProps {
  as?: string;
  className?: string;
  style?: CSSProperties;
  /** Extra delay before the first child, in ms. */
  delay?: number;
  /** Below the fold, wait until the group scrolls into view (default true). */
  reveal?: boolean;
  children?: ReactNode;
}
export interface CountUpProps extends BaseProps {
  value: string | number;
  duration?: number;
  delay?: number;
  className?: string;
  /** `false`: show the value without counting (it is always the value on the server). */
  animate?: boolean;
}
export interface ListRowProps extends BaseProps {
  avatar?: string;
  icon?: IconName;
  tint?: Tint | "plain";
  leading?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  meta?: ReactNode;
  trailing?: ReactNode;
  unread?: boolean;
  active?: boolean;
  onClick?: () => void;
  /** Makes the row a link (with `linkAs` for a router's link). */
  href?: string;
  linkAs?: ElementType;
  /**
   * Buttons of the row's own (rename, remove …), outside the clickable area so nothing interactive
   * is nested. Without `onClick` and `href` the row is not interactive at all.
   */
  actions?: ReactNode;
  /** Lines the title may take before it ends in an ellipsis (default: it wraps freely). */
  titleLines?: number;
  /** Lines the subtitle may take (default 1); badges and facts wrap within them. */
  subtitleLines?: number;
}
export interface TimelineProps extends BaseProps {
  items: {
    avatar?: string;
    icon?: IconName;
    tint?: Tint | "plain";
    text: ReactNode;
    time: string;
  }[];
  delay?: number;
}
export interface FileRowProps extends BaseProps {
  name: string;
  meta: string;
  kind?: "pdf" | "fig" | "sheet" | "doc" | "zip";
}
export interface KanbanColumnProps extends BaseProps {
  title: string;
  dot?: Tint;
  delay?: number;
  children?: ReactNode;
  onAdd?: () => void;
}
export interface ProgressRingProps extends BaseProps {
  value: number;
  tint?: Tint | "ink";
  size?: number;
  stroke?: number;
  caption?: string;
  label?: string;
}
export interface BarChartProps extends BaseProps {
  data: { label: string; value: number; tint?: Tint | "ink" }[];
  tint?: Tint | "ink";
  height?: number;
  width?: number;
  barWidth?: number;
  format?: (v: number) => string;
  label?: string;
}
export interface LineChartProps extends BaseProps {
  labels: string[];
  series: { values: number[]; tint?: Tint | "ink"; area?: boolean }[];
  height?: number;
  width?: number;
  format?: (v: number) => string;
  label?: string;
}
export interface SparklineProps extends BaseProps {
  values: number[];
  tint?: Tint | "ink";
  width?: number;
  height?: number;
  label?: string;
}
export interface DonutProps extends BaseProps {
  data: { label: string; value: number; tint?: Tint | "ink" }[];
  center?: string;
  caption?: string;
  size?: number;
  stroke?: number;
  legend?: boolean;
  label?: string;
}
export interface SkeletonProps extends BaseProps {
  variant?: "text" | "title" | "circle" | "block";
  width?: number | string;
  height?: number | string;
}
export interface MenuItem {
  label: string;
  icon?: IconName;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  /** A checkbox or radio item (shows a check or dot when `checked`). Radio items with the same `group` belong together. */
  type?: "checkbox" | "radio";
  checked?: boolean;
  group?: string;
  /** A submenu; opens on click, hover or →. */
  items?: (MenuItem | "-")[];
  onClick?: () => void;
  /**
   * A link: the item is an `<a>` to this address, so a new tab or "Copy link" work as in the
   * browser ("Open in Google Drive"). `onClick` still runs and the menu closes.
   */
  href?: string;
  /** The link's target, e.g. `"_blank"` (then `rel` defaults to `"noopener noreferrer"`). */
  target?: string;
  rel?: string;
  /** Download the link's file (`true`, or the file name to save it as). */
  download?: boolean | string;
}
export interface MenuProps extends BaseProps {
  items: (MenuItem | "-")[];
  /** Accessible name of the menu. */
  label?: string;
  /** Focus the first item on mount (menus opened from a button or the keyboard). */
  autoFocus?: boolean;
  /** Called after an item runs, and on Escape, so the owner can close the menu. */
  onClose?: () => void;
}
export interface ModalProps extends BaseProps {
  title: string;
  text?: string;
  icon?: IconName;
  tint?: Tint;
  actions?: ReactNode[];
  onClose?: () => void;
  style?: CSSProperties;
  children?: ReactNode;
  /** Optional: with `open` the component stays mounted while it animates out; without it, render it only while open. */
  open?: boolean;
  /**
   * Shown in place, as part of a page or a demo: no focus trap (focus stays where it is, Tab and
   * Escape behave as on the page). Without it the dialog traps focus while open.
   */
  inline?: boolean;
}
/** Mounts a demo page with a "Replay motion" button that re-runs every entrance. */
export interface SubNavItem {
  id?: string;
  label: string;
  icon: IconName;
  count?: number;
}
export interface SubNavProps extends BaseProps {
  eyebrow?: string;
  action?: { label: string; icon?: IconName; onClick?: () => void };
  items: SubNavItem[];
  current?: string;
  onPick?: (id: string) => void;
  children?: ReactNode;
}
export interface DrawerProps extends BaseProps, DrawerSide {
  title: string;
  subtitle?: ReactNode;
  avatar?: string;
  onClose?: () => void;
  width?: number | string;
  inline?: boolean;
  children?: ReactNode;
  /** Optional: with `open` the component stays mounted while it animates out; without it, render it only while open. */
  open?: boolean;
}
export interface PaletteItem {
  id?: string | number;
  group?: string;
  label: string;
  hint?: string;
  icon?: IconName;
  tint?: Tint | "plain";
  run?: () => void;
  searchOnly?: boolean;
}
export interface CommandPaletteProps extends BaseProps {
  items: PaletteItem[];
  onClose?: () => void;
  placeholder?: string;
  inline?: boolean;
  /** Results are on their way (async search): shows a loading row. */
  loading?: boolean;
  /** Shown when nothing matches (default: "Nothing matches …"). */
  empty?: ReactNode;
  /** Called with the query as the user types, for searching on a server. */
  onQueryChange?: (query: string) => void;
  /** Optional: with `open` the component stays mounted while it animates out; without it, render it only while open. */
  open?: boolean;
}
export interface DrawerSide {
  /** Edge the sheet slides in from (default right). */
  side?: "right" | "left" | "top" | "bottom";
}
export interface NotificationItem {
  id: string | number;
  icon: IconName;
  tint?: Tint | "plain";
  title: string;
  text?: string;
  time?: string;
  unread?: boolean;
  /** When it happened: the list groups items by day ("Today", "Yesterday", a date). */
  date?: Date | string | number;
  /** A deep link to what it is about (with `linkAs` for a router's link). */
  href?: string;
  /** Your own kind ("approval", "error" …), for `filters` to match on. */
  kind?: string;
}
export interface NotificationListProps extends BaseProps {
  items: NotificationItem[];
  onOpen?: (n: NotificationItem) => void;
  onReadAll?: () => void;
  /** The element items with an `href` render as (default `UIProvider linkAs`, else `a`). */
  linkAs?: ElementType;
  /** What counts as today for the day groups (default now). */
  now?: Date | string | number;
  /** Hide the "All / Unread" tabs. */
  hideFilter?: boolean;
  /**
   * Filters of the app's own instead of "All / Unread", e.g. by kind (All, Approvals, Errors).
   * The first is the default; `match` decides which items it shows (none: all of them).
   */
  filters?: NotificationFilter[];
  /** Id of the picked filter (controlled, with `onFilterChange`). */
  filter?: string;
  defaultFilter?: string;
  onFilterChange?: (id: string) => void;
}
/** A filter tab of `NotificationList` / `NotificationCenter`. */
export interface NotificationFilter {
  id: string;
  label: string;
  /** Which items the filter shows; without it, all of them (an "All" tab). */
  match?: (item: NotificationItem) => boolean;
  /** A count badge on the tab (e.g. the open approvals). */
  count?: number;
}
export interface FlowStep {
  kind: "trigger" | "condition" | "agent" | "approval" | "action";
  text: string;
}
export interface FlowProps extends BaseProps {
  steps: FlowStep[];
  active?: number | null;
  waiting?: boolean;
  onApprove?: () => void;
  onReject?: () => void;
  tools?: (step: FlowStep, index: number) => ReactNode;
}
export type FileKind = "pdf" | "doc" | "sheet" | "fig" | "img" | "zip";
export interface FileCardProps extends BaseProps {
  name: string;
  kind: FileKind;
  size?: string;
  meta?: string;
  shared?: boolean;
  onClick?: () => void;
}
export interface FileThumbProps extends BaseProps {
  kind: FileKind;
  title?: string;
  big?: boolean;
  entries?: string[];
}
export interface WizardProps extends BaseProps {
  steps: { id?: string; label: string; icon?: IconName }[];
  current?: number;
  done?: Record<string, boolean>;
  onPick?: (i: number) => void;
  footer?: ReactNode;
  brand?: string;
  label?: string;
  children?: ReactNode;
}
export interface PermissionMatrixProps extends BaseProps {
  roles: { name: string; people?: number; locked?: boolean; levels: (0 | 1 | 2 | 3)[] }[];
  areas: string[];
  onChange?: (roleIndex: number, areaIndex: number, nextLevel: number) => void;
}
export interface InvoicePreviewProps extends BaseProps {
  number: string | number;
  from?: string;
  to: string;
  issued: string;
  due: string;
  /** Lines: description, quantity, unit price, VAT rate in percent, optional discount in percent. */
  lines: { d: string; q: number; u: number; v: number; discount?: number }[];
  /** Discount on the whole invoice in percent (shown as subtotal, discount, net). */
  discount?: number;
  note?: string;
  kind?: string;
  brand?: string;
  format?: (n: number) => string;
}
export interface TransactionRowProps extends BaseProps {
  text: string;
  date: string;
  amount: number;
  matched?: boolean;
  matchRef?: string;
  hint?: string;
  onMatch?: () => void;
}
/** Traps keyboard focus inside `ref` while mounted, closes on Escape, and restores focus afterwards. */

/* ── Kit 2: forms, overlays, data table, charts ── */
export type Tone =
  "success" | "info" | "warning" | "danger" | "highlight" | "neutral" | Status | "error";
export interface Option {
  value: string;
  label: string;
  hint?: string;
  icon?: IconName;
  avatar?: boolean;
  disabled?: boolean;
}
export interface FormFieldProps extends BaseProps {
  id?: string;
  /** Field name inside a `Form`: the field shows that name's validation message. */
  name?: string;
  label?: ReactNode;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  required?: boolean;
  optional?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  success?: ReactNode;
  children?: ReactNode;
}
export interface TextFieldProps extends Omit<FormFieldProps, "children"> {
  /** Input type (`"text"` by default): `"email"`, `"number"`, `"tel"`, `"url"`, `"password"` … */
  type?: string;
  icon?: IconName;
  suffix?: ReactNode;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  autoComplete?: string;
  autoFocus?: boolean;
  /** Smallest value for `type="number"`, `"date"` and the like (native `min`). */
  min?: number | string;
  /** Largest value (native `max`). */
  max?: number | string;
  /** Step between valid values (native `step`), e.g. `1` for whole numbers or `"any"`. */
  step?: number | string;
  /** Fewest characters (native `minlength`). */
  minLength?: number;
  /** Most characters (native `maxlength`). */
  maxLength?: number;
  /** Pattern the value must match (native `pattern`). */
  pattern?: string;
  /** Virtual keyboard on touch devices (native `inputmode`), e.g. `"numeric"` or `"decimal"`. */
  inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search";
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
  /**
   * An interactive control at the end of the field (an `IconButton`: clear, copy, locate …). Unlike
   * `suffix` it can be clicked, and it stays when the field shows an error or success mark.
   */
  action?: ReactNode;
  /** For `type="password"`: a button that shows and hides the password (default true). */
  reveal?: boolean;
}
export interface RadioGroupProps extends BaseProps {
  label?: string;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  options: (string | Option)[];
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  cards?: boolean;
  hint?: string;
}
export interface SegmentedProps extends BaseProps {
  options: (string | Option)[];
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  size?: "sm";
  block?: boolean;
  label?: string;
  /** While an option is hovered, before it is picked (`null` when the pointer leaves). */
  onPreview?: (value: string | null) => void;
}
export interface ComboboxProps extends BaseProps {
  label?: string;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  options: (string | Option)[];
  value?: string | string[] | null;
  defaultValue?: string | string[];
  onChange?: (v: string | string[] | null) => void;
  multiple?: boolean;
  creatable?: boolean;
  placeholder?: string;
  hint?: string;
  error?: string;
  required?: boolean;
}
export interface TagInputProps extends BaseProps {
  label?: string;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  value?: string[];
  defaultValue?: string[];
  onChange?: (v: string[]) => void;
  placeholder?: string;
  hint?: string;
  error?: string;
}
export interface DateRange {
  from: Date | null;
  to: Date | null;
}
export interface DatePickerProps extends BaseProps {
  label?: string;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  range?: boolean;
  value?: Date | DateRange | null;
  defaultValue?: Date | DateRange;
  onChange?: (v: Date | DateRange | null) => void;
  presets?: boolean;
  min?: Date;
  max?: Date;
  today?: Date;
  placeholder?: string;
  hint?: string;
  error?: string;
  required?: boolean;
}
export interface CalendarProps extends BaseProps {
  range?: boolean;
  value?: Date | DateRange | null;
  onChange?: (v: Date | DateRange) => void;
  today?: Date;
  min?: Date;
  max?: Date;
  month?: Date;
}
export interface NumberInputProps extends BaseProps {
  label?: string;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  value?: number;
  defaultValue?: number;
  onChange?: (n: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  hint?: string;
  error?: string;
}
export interface SliderProps extends BaseProps {
  label?: string;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  onChange?: (n: number) => void;
  format?: (n: number) => string;
  marks?: boolean;
  hint?: string;
}
export interface OtpInputHandle {
  /** Empties every cell and focuses the first. */
  reset: () => void;
}
export interface OtpInputProps extends BaseProps {
  length?: number;
  onComplete?: (code: string) => void;
  error?: boolean;
  /** Empties the cells when `error` turns on, ready for the next try (default true). */
  clearOnError?: boolean;
  /** `ref.current.reset()` empties the cells on demand. */
  ref?: Ref<OtpInputHandle>;
  label?: string;
}
export interface UploadFile {
  id: string;
  name: string;
  size: number;
  /** Upload progress 0–100: a bar while below 100, "uploaded" at 100. */
  progress: number;
  /** The picked or dropped file (set by FileDrop for files it adds). */
  file?: File;
}
export interface FileDropProps extends BaseProps {
  /** The listed files (controlled); set `progress` per file to show real upload progress. */
  files?: UploadFile[];
  /** The list changed: files added (with their `file`) or removed. */
  onChange?: (f: UploadFile[]) => void;
  /**
   * The person picked or dropped files: the real `File` objects, after `accept` and `multiple`.
   * Upload them yourself. To show progress, control `files` and set each `progress`; an
   * uncontrolled list shows them with their size only. Return `false` to list none of them, or
   * the files to list (for example after checking their size).
   */
  onFiles?: (files: File[]) => void | boolean | File[];
  /** Dropped files that do not match `accept` (show an inline Alert). */
  onReject?: (files: File[]) => void;
  /** A listed file was removed or its upload cancelled. */
  onRemove?: (f: UploadFile) => void;
  /**
   * Animate made-up progress for added files, as a demo of the look. Default: on without
   * `onFiles` (as before), off with it.
   */
  simulateProgress?: boolean;
  title?: string;
  hint?: string;
  /** Accepted types, as for `<input type="file">` ("image/*,.pdf"); also checked on drop. */
  accept?: string;
  multiple?: boolean;
  /** No picking or dropping; the list stays visible. */
  disabled?: boolean;
  /** Takes part in a surrounding form under this name: the listed files are submitted with it. */
  name?: string;
}
export interface TooltipProps extends BaseProps {
  label: ReactNode;
  shortcut?: string;
  side?: "top" | "bottom" | "left" | "right";
  /** Starts open (for demos and onboarding hints); it still closes on blur and Escape. */
  defaultOpen?: boolean;
  children: ReactNode;
}
export interface PopoverProps extends BaseProps {
  trigger: ReactNode | ((s: { open: boolean; toggle: () => void }) => ReactNode);
  open?: boolean;
  onOpenChange?: (o: boolean) => void;
  align?: "start" | "end";
  side?: "top" | "bottom";
  width?: number;
  flush?: boolean;
  block?: boolean;
  role?: string;
  /** Accessible name of the panel (a dialog should have one). */
  label?: string;
  children?: ReactNode | ((s: { close: () => void }) => ReactNode);
}
export interface AlertProps extends BaseProps {
  tone?: Exclude<Tone, "neutral">;
  title?: ReactNode;
  icon?: IconName;
  action?: ReactNode;
  onDismiss?: () => void;
  children?: ReactNode;
}
export interface ConfirmDialogProps extends BaseProps {
  open: boolean;
  title: string;
  text?: string;
  danger?: boolean;
  icon?: IconName;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}
export interface ToasterProps extends BaseProps {
  position?: "bottom" | "top";
}
export interface FilterDef {
  key: string;
  label: string;
  icon?: IconName;
  options: string[];
}
export interface FilterBarProps extends BaseProps {
  filters: FilterDef[];
  value: Record<string, string>;
  onChange: (v: Record<string, string>) => void;
  search?: string;
  query?: string;
  onQuery?: (q: string) => void;
  right?: ReactNode;
}
export interface BulkAction<R> {
  label: string;
  icon?: IconName;
  danger?: boolean;
  onClick: (rows: R[], clear: () => void) => void;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- rows are app data
export interface DataColumn<R = any> {
  key: string;
  label: ReactNode;
  render?: (row: R) => ReactNode;
  align?: "left" | "right";
  sortable?: boolean;
  sortValue?: (row: R) => string | number | Date;
  hideable?: boolean;
  hidden?: boolean;
  width?: number | string;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- rows are app data
export interface DataTableProps<R = any> extends BaseProps {
  columns: DataColumn<R>[];
  rows: R[];
  rowKey?: string;
  selectable?: boolean;
  /**
   * Actions for the selected rows. `onClick` receives the selected rows the table knows (from
   * `rows`); with server-side paging use the keys from `onSelectedChange` for the others.
   */
  bulkActions?: {
    label: string;
    icon?: IconName;
    danger?: boolean;
    onClick: (rows: R[], clear: () => void) => void;
  }[];
  renderExpanded?: (row: R) => ReactNode;
  stickyHeader?: boolean;
  maxHeight?: number | string;
  /** The sort to start with when the table sorts itself (uncontrolled). */
  defaultSort?: { key: string; dir: "asc" | "desc" };
  /**
   * Controlled sort: the table draws this state and the sortable headers but does not sort the
   * rows itself (sort them yourself, e.g. across all pages or on the server). `null` is unsorted.
   */
  sort?: { key: string; dir: "asc" | "desc" } | null;
  /** A sortable header was clicked: ascending, then descending, then `null`. */
  onSortChange?: (sort: { key: string; dir: "asc" | "desc" } | null) => void;
  /**
   * Controlled selection: the keys (`rowKey`) of the selected rows, also of rows on other pages,
   * so a selection survives paging and can be set or cleared from outside.
   */
  selected?: (string | number)[];
  /** The selection changed (a checkbox, select all, Clear, or a bulk action's `clear`). */
  onSelectedChange?: (keys: (string | number)[]) => void;
  /**
   * Rows open as links: the address of a row. A click anywhere on the row opens it (except on
   * checkboxes, links, buttons and inputs inside); ⌘/Ctrl-click and middle-click open it in a new
   * tab. The first column's content becomes the row's link, so Tab reaches it and Enter opens it.
   */
  rowHref?: (row: R) => string;
  /** The link component for `rowHref` (default `a`), e.g. Next.js `Link`. */
  linkAs?: ElementType;
  /**
   * A row was clicked (anywhere except on its own controls) or, without `rowHref`, opened with
   * Enter (the row is then focusable). With `rowHref` it runs before the link opens;
   * `event.preventDefault()` stops the navigation.
   */
  onRowClick?: (row: R, event: MouseEvent | KeyboardEvent) => void;
  /** Up to 600px of its own width, every row becomes a card with its column labels (like `Table`). */
  stack?: boolean;
  /** Rows per page: the table pages itself and shows `Pagination` under it. */
  pageSize?: number;
  /** Offer these page sizes in a menu next to the pages (e.g. `[20, 50, 100]`). */
  pageSizes?: number[];
  /** A page size was picked from `pageSizes`. */
  onPageSizeChange?: (size: number) => void;
  /** The current page (1-based), controlled with `onPageChange`. */
  page?: number;
  /** Start page when uncontrolled (default 1). */
  defaultPage?: number;
  /** A page was picked. */
  onPageChange?: (page: number) => void;
  /**
   * Server-side paging: the number of rows across all pages. `rows` is then the current page and
   * is shown as it is; the pages are counted from `rowCount` and `pageSize`.
   */
  rowCount?: number;
  toolbar?: ReactNode;
  columnToggle?: boolean;
  empty?: ReactNode;
}
export interface Series {
  name: string;
  tint?: Tint | "ink";
  values: number[];
}
export interface StackedBarChartProps extends BaseProps {
  labels: string[];
  series: Series[];
  height?: number;
  width?: number;
  barWidth?: number;
  format?: (v: number) => string;
  legend?: boolean;
  label?: string;
}
export interface AreaChartProps extends BaseProps {
  labels: string[];
  series: Series[];
  stacked?: boolean;
  height?: number;
  width?: number;
  format?: (v: number) => string;
  legend?: boolean;
  label?: string;
}
export interface HeatmapProps extends BaseProps {
  rows: string[];
  cols: string[];
  values: number[][];
  colEvery?: number;
  caption?: string;
  format?: (v: number) => string;
  label?: string;
}
export interface FunnelProps extends BaseProps {
  steps: { label: string; value: number; tint?: Tint }[];
  tint?: Tint;
  format?: (v: number) => string;
}
export interface GaugeProps extends BaseProps {
  value: number;
  max?: number;
  caption?: string;
  format?: (v: number) => string;
  tint?: Tint | "ink";
  thresholds?: [number, number];
  size?: number;
  stroke?: number;
  showRange?: boolean;
  label?: string;
}
export interface LegendProps extends BaseProps {
  items: { name?: string; label?: string; tint?: Tint | "ink" }[];
}

/* ── Kit 3: AI chat & agents ── */
export interface Source {
  title: string;
  /** More about the source in a tooltip: dataset, publisher, date ("Stand") … */
  detail?: ReactNode;
  icon?: IconName;
  url?: string;
  onClick?: () => void;
}
export interface ChatAttachment {
  name: string;
  /** Shown next to the name ("2.4 MB"). */
  size?: string;
  /** `"image"` (or `"img"`) shows a thumbnail; anything else a file chip. */
  kind?: string;
  /** Where the file opens or downloads from. */
  url?: string;
  /** A smaller image for the thumbnail (default `url`). */
  thumb?: string;
}
export interface ChatMessageProps extends BaseProps {
  role: "user" | "assistant" | "system";
  /** Stable id: `ChatThread jumpTo` scrolls to it (rendered as `data-message-id`). */
  id?: string;
  /** The element's DOM `id`, for deep links to the message (e.g. `m-<id>` for `#m-<id>`). */
  domId?: string;
  name?: string;
  /** The author's role or team beside the name ("Lead", "Support"). */
  authorRole?: string;
  /** A "Trace" link next to the time, to the run's trace in your tracing tool. */
  traceHref?: string;
  /** Instead of `traceHref`: opens the trace yourself. */
  onTrace?: () => void;
  /** Text of the trace link (default "Trace"). */
  traceLabel?: string;
  time?: string;
  model?: string;
  text?: string;
  streaming?: boolean;
  tint?: Tint;
  /** Icon of a system line. */
  icon?: IconName;
  sources?: Source[];
  /** Images show as thumbnails, other files as chips with a download link. */
  attachments?: ChatAttachment[];
  /** Mentions in a user's `text` (from `Composer`), drawn as tinted chips. */
  mentions?: Mention[];
  /** Marks the words of a search in the text. */
  highlight?: string;
  /** A voice message instead of text: the player, its length and the transcript. */
  voice?: { src?: string; duration?: number; transcript?: ReactNode; peaks?: number[] };
  /** "Dictated" under the message. */
  dictated?: boolean;
  /** "In voice conversation" under the message. */
  inVoice?: boolean;
  usage?: string;
  /** Regenerate: pass it on the last answer only. */
  onRetry?: () => void;
  /** Thumbs up or down (null when the reader takes it back). */
  onFeedback?: (v: "up" | "down" | null) => void;
  /** The comment after thumbs down (an empty comment for thumbs up). */
  onFeedbackComment?: (v: "up" | "down", comment?: string) => void;
  /** `false` hides the action row; the rest of the props pick which actions show. */
  actions?: boolean;
  /**
   * When the action row shows: "always", or "hover" (on hover and focus; always on touch
   * screens). Default "always" for an answer with `onRetry` (the last one) and for a message with versions,
   * else "hover".
   */
  actionsVisible?: "always" | "hover";
  /** Edit in place on the user's own message: called with the new text. */
  onEdit?: (text: string) => void;
  /** Controls whether the editor is open. */
  editing?: boolean;
  onEditingChange?: (editing: boolean) => void;
  /** Versions of an edited message or a regenerated answer: "‹ 2/3 ›" (0-based index). */
  versionIndex?: number;
  versionCount?: number;
  onVersionChange?: (index: number) => void;
  /** While a version is being made. */
  versionBusy?: boolean;
  /** Content above the bubble: a tool call, the reasoning, an approval card. */
  before?: ReactNode;
  /** Content below the bubble: an approval card, a form, a result. */
  after?: ReactNode;
  children?: ReactNode;
  feedback?: "up" | "down" | null;
  /** Router link for relative links in the text. */
  linkAs?: ElementType;
}
export interface RichTextProps extends BaseProps {
  /**
   * Markdown: paragraphs, headings, **bold**, *italic*, ~~strike~~, `code`, links, bare URLs,
   * nested and task lists, quotes, tables, rules and fenced code blocks with copy.
   */
  text: string;
  streaming?: boolean;
  className?: string;
  /** Marks the words of a search. */
  highlight?: string;
  /** Router link for relative links. */
  linkAs?: ElementType;
}
export interface CodeBlockProps extends BaseProps {
  code: string;
  lang?: string;
  open?: boolean;
}
export interface ToolCallProps extends BaseProps {
  name: string;
  icon?: IconName;
  status?: "running" | "done" | "error" | "waiting";
  summary?: ReactNode;
  duration?: string;
  input?: unknown;
  output?: unknown;
  defaultOpen?: boolean;
  /** A "Trace" link to the run's trace (in your tracing tool). */
  traceHref?: string;
  /** Instead of `traceHref`: opens the trace yourself. */
  onTrace?: () => void;
  /** Text of the trace link (default "Trace"). */
  traceLabel?: string;
  linkAs?: ElementType;
}
export interface ReasoningProps extends BaseProps {
  steps?: string[];
  text?: ReactNode;
  duration?: string;
  streaming?: boolean;
  defaultOpen?: boolean;
}
export interface PromptStartersProps extends BaseProps {
  items: { icon?: IconName; tint?: Tint; title: string; text?: string; prompt?: string }[];
  onPick?: (prompt: string) => void;
}
export interface ModelOption {
  id: string;
  label: string;
  hint?: string;
}
export interface ModelPickerProps extends BaseProps {
  models: ModelOption[];
  value?: string;
  onChange?: (id: string) => void;
  side?: "top" | "bottom";
}
export interface ComposerCommand {
  name: string;
  hint?: string;
  icon?: IconName;
  insert?: string;
}
export interface ComposerProps extends BaseProps {
  value?: string;
  onChange?: (v: string) => void;
  /**
   * Sends text, files and what goes with it (mentions, whether it was dictated). Return `false` to
   * keep the text in the field (sending failed), or a promise: the field waits, and keeps the text
   * when it resolves to `false` or rejects.
   */
  onSend?: (
    text: string,
    files: (File | ComposerAttachment)[],
    meta: ComposerSendMeta,
  ) => void | boolean | Promise<unknown>;
  busy?: boolean;
  onStop?: () => void;
  placeholder?: string;
  label?: string;
  models?: ModelOption[];
  model?: string;
  onModel?: (id: string) => void;
  commands?: ComposerCommand[];
  onCommand?: (c: ComposerCommand) => void;
  /** Files to send: `File`s (images get a thumbnail) or items with progress or an error. */
  attachments?: (File | ComposerAttachment)[];
  /** Turns on attaching by the paperclip, by dropping and by pasting files. */
  onAttach?: (files: FileList | File[]) => void;
  onRemoveAttachment?: (i: number) => void;
  /** A camera button on touch screens (takes a photo as an attachment). */
  camera?: boolean;
  hint?: string;
  left?: ReactNode;
  disabled?: boolean;
  /** Who can be mentioned with `@`: agents and people, grouped by `group`. */
  mentionOptions?: MentionOption[];
  /** Controls the mentions in the text (they move along as the text changes). */
  mentions?: Mention[];
  onMentionsChange?: (mentions: Mention[]) => void;
  /**
   * Dictation, run by your app (speech to text on your server): `active` shows the recording
   * state, `interim` the words heard so far in the field. Put the final words into `value`.
   */
  dictation?: ComposerDictation;
  /** Shows the microphone and starts or stops dictation (also ⌥ Space). */
  onDictate?: () => void;
  /**
   * Hold the microphone to record a voice message, slide away to cancel, let go to send. The
   * recording stays in the browser until you get it here.
   */
  onVoiceMessage?: (audio: Blob, durationMs: number) => void;
  /**
   * Your app records instead (e.g. streaming to speech recognition while it records): the kit runs
   * the hold gesture and calls this when recording should start. Reject to show "microphone
   * unavailable". Use instead of `onVoiceMessage`.
   */
  onVoiceStart?: () => void | Promise<unknown>;
  /** The recording ends: `cancelled` when the person slid away (discard it), else send it. */
  onVoiceEnd?: (cancelled: boolean) => void;
  /** Called while the person types, at most every `typingInterval` ms (default 3000). */
  onTyping?: () => void;
  typingInterval?: number;
  /** Names of the people typing right now, shown above the field. */
  typing?: string[];
  /** Shows the read-along bar instead of the field (watching a conversation). */
  readOnly?: boolean;
  /** "Step in" on the read-along bar. */
  onStepIn?: () => void;
  readOnlyText?: string;
}
export interface AgentStatusProps extends BaseProps {
  status: "Running" | "Thinking" | "Waiting for approval" | "Idle" | "Paused" | "Error" | string;
  step?: string;
}
export interface AgentMarkProps extends BaseProps {
  tint?: Tint;
  icon?: IconName;
  size?: number;
  live?: boolean;
}
export interface TraceStep {
  kind?: "model" | "tool" | "search" | "memory" | "approval" | "message" | "error";
  label: string;
  meta?: string;
  start?: number;
  ms?: number;
  detail?: ReactNode;
  status?: "done" | "running" | "error";
}
export interface RunTraceProps extends BaseProps {
  steps: TraceStep[];
  defaultOpen?: number | null;
  footer?: ReactNode;
}
export interface UsageMeterProps extends BaseProps {
  used: number;
  limit: number;
  label?: string;
  caption?: string;
  format?: (v: number) => string;
}

/* ── Kit 3: commerce ── */
export type ArtKind = "tee" | "mug" | "bottle" | "cap" | "tote" | "sneaker" | "watch" | "lamp";
export interface ProductArtProps extends BaseProps {
  kind: ArtKind;
  tint?: Tint | "plain";
  size?: number;
  label?: string;
}
export interface PriceProps extends BaseProps {
  value: number;
  compareAt?: number;
  currency?: string;
  size?: "lg";
  showSave?: boolean;
}
export interface RatingProps extends BaseProps {
  value: number;
  count?: number;
  size?: number;
}
export interface StockBadgeProps extends BaseProps {
  stock: number;
  low?: number;
  compact?: boolean;
}
export interface ProductCardProps extends BaseProps {
  name: string;
  meta?: string;
  art: ArtKind;
  tint?: Tint;
  price: number;
  compareAt?: number;
  rating?: number;
  reviews?: number;
  badge?: string;
  badgeTone?: Tone;
  stock?: number;
  wished?: boolean;
  onWish?: () => void;
  added?: boolean;
  onAdd?: () => void;
  onClick?: () => void;
}
export interface VariantPickerProps extends BaseProps {
  label: string;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  type?: "color";
  options: (string | { value: string; label?: string; color?: string; disabled?: boolean })[];
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
}
export interface CartLineProps extends BaseProps {
  name: string;
  variant?: string;
  note?: string;
  art: ArtKind;
  tint?: Tint;
  price: number;
  qty: number;
  onQty?: (n: number) => void;
  onRemove?: () => void;
}
export interface Discount {
  code: string;
  pct?: number;
  amount?: number;
  label?: string;
}
export interface OrderSummaryProps extends BaseProps {
  lines: {
    name: string;
    variant?: string;
    art: ArtKind;
    tint?: Tint;
    price: number;
    qty: number;
  }[];
  showLines?: boolean;
  discount?: Discount | null;
  onCoupon?: (code: string | null) => boolean | void;
  shipping?: number | null;
  freeShippingFrom?: number;
  vat?: number;
  title?: string | false;
  action?: ReactNode;
}
export interface CheckoutStepsProps extends BaseProps {
  steps?: string[];
  current?: number;
  onPick?: (i: number) => void;
  /**
   * Numbers only, with the label of the current step (screen readers still hear every label).
   * Narrow containers (up to 560px) get this on their own.
   */
  compact?: boolean;
}
export interface OrderTimelineProps extends BaseProps {
  status: "Placed" | "Paid" | "Packed" | "Shipped" | "Delivered" | "Refunded" | "Cancelled";
  times?: Record<string, string>;
}
export interface PlanCardProps extends BaseProps {
  name: string;
  text?: string;
  /**
   * A number is formatted as money (0 = "Free", null = "Let's talk"); any other node is shown as
   * it is, e.g. a placeholder ("—") or a price the app formatted itself.
   */
  price: number | null | ReactNode;
  /** Before the price, e.g. "from". */
  pricePrefix?: ReactNode;
  /** Under the price: net or gross, billed yearly, VAT note … */
  priceNote?: ReactNode;
  was?: number;
  per?: string;
  features?: string[];
  featured?: boolean;
  flag?: string;
  current?: boolean;
  cta?: string;
  /** Disable the button, e.g. while a checkout starts or when the plan cannot be picked. */
  disabled?: boolean;
  onPick?: () => void;
  /** The action as a link (checkout or sign-up page), with `linkAs` for a router's link. */
  href?: string;
  linkAs?: ElementType;
}

/* ── Kit 3: system screens ── */
export interface StatusScreenProps extends BaseProps {
  code?: "404" | "500" | "403" | "maintenance" | "offline" | string;
  title?: string;
  text?: string;
  icon?: IconName;
  tint?: Tint;
  extra?: ReactNode;
  actions?: ReactNode[];
  onHome?: () => void;
  onContact?: () => void;
  reference?: string;
}
export interface AuthCardProps extends BaseProps {
  title: string;
  text?: string;
  icon?: IconName;
  tint?: Tint;
  brand?: string;
  foot?: ReactNode;
  children?: ReactNode;
  /**
   * A brand panel beside the form (above it on phones): the product name, one sentence, who may
   * sign in. `style` and `className` then go to the pair.
   */
  aside?: ReactNode;
}
/** Formats a number as a price: €32, €4.90. */

/* ── Labels and locale: the kit ships no fixed copy ── */
/** Looks up a visible string. The key is the built-in English text; {placeholders} are filled from vars. */
/** Like L, but placeholders may be React nodes. */
/** Maps built-in English texts to yours. replace: true swaps the whole set (language switch). */
/** BCP 47 tag (undefined = browser). Drives every number, money and date the kit renders. */

/* ── Kit 4: status, approvals, building blocks ── */
export type Status = "ok" | "running" | "signal" | "warn" | "danger" | "idle";
export type RiskFamily = "money" | "infra" | "comms" | "marketing" | "apps" | "legal";
export interface StatusShapeProps extends BaseProps {
  status: Status;
}
export interface StatusIndicatorProps extends BaseProps {
  status: Status;
  label?: ReactNode;
  size?: "sm";
}
export type ApprovalKey = "A" | "B" | "C" | "D";
export interface ApprovalOption {
  key: ApprovalKey;
  label: string;
  input?: string | boolean;
  placeholder?: string;
  /** What the answer does, a second line in the button ("Runs exactly this"). */
  sub?: ReactNode;
  /**
   * Variants to pick from (e.g. B: "send tomorrow 9:00", "send without the attachment"): opening
   * the answer shows them as radios; once one is picked the text is optional. `onDecide` gets the
   * pick as `extra.choice`.
   */
  choices?: string[];
  /**
   * Opens your own editor instead of the inline text field (e.g. the mail composer for a draft).
   * Nothing is decided: call `onDecide` (or set `decision`) when your editor is done.
   */
  onSelect?: () => void;
}
export interface ApprovalDecision {
  key: ApprovalKey;
  by?: string;
  at?: string;
  text?: string;
  /** The variant picked from the answer's `choices`. */
  choice?: string;
}
export interface ApprovalCardProps extends BaseProps {
  title: ReactNode;
  text?: ReactNode;
  children?: ReactNode;
  agent?: string;
  project?: string;
  family?: RiskFamily;
  familyLabel?: string;
  age?: string;
  escalation?: ReactNode;
  trace?: ReactNode;
  note?: ReactNode;
  heading?: string;
  options?: ApprovalOption[];
  approveLabel?: string;
  /**
   * Called with the answer (and the text of B or D). Return a Promise to keep the card busy until
   * it settles: the answer's button spins and every answer is disabled; a rejection shows an error
   * (a rejected string is shown as is) and keeps the card open. Once it resolves, a card without a
   * `decision` prop collapses to its one-line record; with a plain callback, set `decision` yourself.
   */
  onDecide?: (
    key: ApprovalKey,
    text?: string,
    extra?: { choice?: string },
  ) => void | Promise<unknown>;
  /**
   * Accessible name of the card (default the title when it is a string), e.g. "Approval needed:
   * send this mail".
   */
  label?: string;
  /** The decision record: shown as one line instead of the card; `null` keeps the card open. */
  decision?: ApprovalDecision | null;
  /**
   * Side panels: tighter, the answers in a row, the payload folded behind "Show what runs" (one
   * click, never a summary).
   */
  compact?: boolean;
  /**
   * Money, legal and infrastructure decisions: A and B (the answers that run something) need a
   * fresh passkey. They show "Needs your passkey"; while `onDecide` is pending the pressed answer
   * says "Confirm with passkey". Do the WebAuthn step-up in `onDecide` and reject if it fails.
   */
  stepUp?: boolean;
  /** The answer being sent, when you track it yourself (controlled busy state). */
  busy?: ApprovalKey | null;
  /** An error to show above the answers (controlled); a rejected `onDecide` shows one by itself. */
  error?: ReactNode;
  /**
   * Fills its container, e.g. a deep link on a phone: the content scrolls and A–D stay at the
   * bottom, full width, in thumb reach (with the safe area).
   */
  screen?: boolean;
  /** Makes the title a link to the full approval (with `linkAs` for a router's link). */
  href?: string;
  linkAs?: ElementType;
  /** @deprecated */ onApprove?: () => void;
  /** @deprecated */ onDeny?: () => void;
  /** @deprecated */ onEdit?: (text: string) => void;
  /** @deprecated */ state?: "approved" | "denied";
}
export interface ApprovalInboxItem {
  id: string | number;
  title: string;
  agent?: string;
  project?: string;
  family?: RiskFamily;
  familyLabel?: string;
  age?: string;
  ageMin?: number;
  /** Close to its escalation: the age turns into a warning and the inbox warns above the list. */
  urgent?: boolean;
  /** Decided: the row moves to the "Done" view and shows the answer, who and when. */
  decision?: ApprovalDecision;
  /** Opens the approval at this address (with the inbox's `linkAs`) instead of `onSelect`. */
  href?: string;
  /**
   * The approval's deep link on narrow screens only (below 560px, a phone): there the row is a
   * link to it, on wider screens it selects as usual (the card shows beside the list).
   */
  mobileHref?: string;
}
/** Which approvals the inbox shows; empty fields show all. */
export interface ApprovalFilter {
  project?: string;
  family?: RiskFamily;
  agent?: string;
}
export interface ApprovalInboxProps extends BaseProps {
  items: ApprovalInboxItem[];
  selected?: ApprovalInboxItem["id"];
  defaultSelected?: ApprovalInboxItem["id"];
  onSelect?: (id: ApprovalInboxItem["id"]) => void;
  /**
   * A–D while the list has focus answer the selected approval. A and C usually decide at once;
   * B and D open the text field of the card next to the list.
   */
  onDecide?: (id: ApprovalInboxItem["id"], key: ApprovalKey) => void;
  /** Filter selects above the list: `true` for project, family and agent, or the ones you want. */
  filters?: boolean | ("project" | "family" | "agent")[];
  filter?: ApprovalFilter;
  defaultFilter?: ApprovalFilter;
  onFilterChange?: (filter: ApprovalFilter) => void;
  /** "open" (default) or "done": the decided approvals. The switch shows when any item is decided or `showDone`. */
  view?: "open" | "done";
  defaultView?: "open" | "done";
  onViewChange?: (view: "open" | "done") => void;
  showDone?: boolean;
  /** Warns above the list when approvals are close to escalating (default true). */
  escalationWarning?: boolean;
  /**
   * J and K move the selection from anywhere on the page, not only while the list has focus
   * (never while typing in a field). A–D still need the list's focus.
   */
  globalKeys?: boolean;
  /** On narrow screens (below 560px) the filters fold behind a "Filter (n)" button. */
  collapseFilters?: boolean;
  linkAs?: ElementType;
  emptyTitle?: string;
  emptyText?: string;
  label?: string;
}
export interface KbdProps extends BaseProps {
  keys?: string[];
  children?: ReactNode;
}
export type KeyValueItem =
  [ReactNode, ReactNode, boolean?] | { k: ReactNode; v: ReactNode; mono?: boolean };
export interface KeyValueProps extends BaseProps {
  items: KeyValueItem[];
  dense?: boolean;
}
export interface SpinnerProps extends BaseProps {
  size?: "lg";
  label?: string;
}
export interface CollapsibleProps extends BaseProps {
  title: ReactNode;
  meta?: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}
export interface ContextMenuProps extends BaseProps {
  items: (MenuItem | "-")[];
  children: ReactNode;
}
export interface SplitPaneProps extends BaseProps {
  left: ReactNode;
  right: ReactNode;
  defaultSize?: number;
  min?: number;
  max?: number;
  storageKey?: string;
}
export interface TreeItem {
  id: string;
  label: ReactNode;
  icon?: IconName;
  meta?: ReactNode;
  children?: TreeItem[];
}
export interface TreeViewProps extends BaseProps {
  items: TreeItem[];
  defaultOpen?: string[];
  selected?: string;
  onSelect?: (id: string) => void;
  label?: string;
}
export interface InlineEditProps extends BaseProps {
  value: string;
  onSave?: (v: string) => void;
  options?: string[];
  mono?: boolean;
  type?: string;
  display?: (v: string) => ReactNode;
  align?: "left" | "right";
  label?: string;
}
export type LogLine =
  string | { time?: string; text: string; level?: "ok" | "warn" | "err" | "hl"; fresh?: boolean };
export interface LogViewProps extends BaseProps {
  lines: LogLine[];
  title?: ReactNode;
  right?: ReactNode;
  numbers?: boolean;
  follow?: boolean;
  maxHeight?: number;
}
export interface CodeViewerProps extends BaseProps {
  value: string | object;
  lang?: string;
}
export interface SecretFieldProps extends BaseProps {
  prefix?: string;
  last4?: string;
  value?: string;
  meta?: ReactNode;
  onReveal?: () => boolean | Promise<boolean>;
  onCopy?: () => void;
  onRotate?: () => void;
  /**
   * Enter a secret once: a password field and "Save"; afterwards only "Stored" (and "Replace").
   * The value is never shown, revealed or copied (`value`, `onReveal` and `onCopy` are ignored),
   * and the field is emptied after saving.
   */
  writeOnly?: boolean;
  /** With `writeOnly`: a value is stored (controlled); it turns true after a successful save. */
  stored?: boolean;
  /**
   * With `writeOnly`: called with the entered value. Return a promise to keep the field busy; a
   * rejection shows its message (a rejected string as is) and keeps the field open.
   */
  onSave?: (value: string) => void | Promise<unknown>;
  /** Accessible name of the field (default "Secret"). */
  label?: string;
  placeholder?: string;
}
export interface MoneyInputProps extends BaseProps {
  label?: string;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  value?: number | null;
  onChange?: (v: number | null) => void;
  currency?: string;
  vat?: string;
  onVat?: (v: string) => void;
  vatOptions?: { value: string; label: string; rate?: number }[];
  showGross?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  defaultValue?: number | null;
  required?: boolean;
}
/** One row of `SettingsLayout`: the label column and the control. */
export interface SettingsRowProps extends BaseProps {
  id?: string;
  title: ReactNode;
  text?: ReactNode;
  badge?: ReactNode;
  children?: ReactNode;
}
export interface SettingsLayoutProps extends BaseProps {
  /** The rows as data … */
  sections?: Omit<SettingsRowProps, "style" | "className">[];
  /** … or as `SettingsRow` children (after `sections` when both are given). */
  children?: ReactNode;
  footer?: ReactNode;
}
export interface ShortcutsOverlayProps extends BaseProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  groups: { title: string; items: [string, string[]][] }[];
}
export interface StatCellProps extends BaseProps {
  label: ReactNode;
  value: ReactNode;
  delta?: number;
  deltaText?: string;
  compare?: string;
  invert?: boolean;
  spark?: number[];
  icon?: IconName;
  iconTint?: Tint;
  tint?: Tint;
}
export type UptimeDay =
  | "ok"
  | "warn"
  | "danger"
  | "none"
  | { status: "ok" | "warn" | "danger" | "none"; label?: string; note?: string };
export interface UptimeBarProps extends BaseProps {
  days: UptimeDay[];
  uptime?: number;
  caption?: ReactNode;
}
export interface MeterProps extends BaseProps {
  label?: ReactNode;
  value: number | null;
  max?: number;
  text?: ReactNode;
  warn?: number;
  danger?: number;
  tone?: Tint;
}

/* ── Kit 4: agents and chat ── */
export interface AgentCardProps extends BaseProps {
  name: string;
  role?: string;
  tint?: Tint;
  status?: Status;
  statusLabel?: string;
  model?: string;
  cost?: string;
  last?: ReactNode;
  onClick?: () => void;
  onChat?: () => void;
}
export interface AgentDetailsProps extends BaseProps {
  name: string;
  role?: string;
  tint?: Tint;
  status?: Status;
  statusLabel?: string;
  sections?: {
    title: string;
    meta?: ReactNode;
    items?: KeyValueItem[];
    children?: ReactNode;
    open?: boolean;
  }[];
  actions?: ReactNode[];
}
export interface ChatListItem {
  id: string;
  name: string;
  /** The last message (or what the agent is doing). */
  sub?: ReactNode;
  /** When the last message came, as shown ("09:41", "Mon"); see `date`. */
  time?: string;
  /** When the last message came: shown relative when `time` is missing; used by `before:`. */
  date?: Date | string | number;
  tint?: Tint;
  /** A person (avatar with initials) instead of an agent mark. */
  avatar?: boolean;
  /** An avatar picture. */
  avatarSrc?: string;
  /** The agent's state as a status dot. */
  status?: Status;
  unread?: number;
  pinned?: boolean;
  /** Project or team, matched by `in:`. */
  project?: string;
  /** Who writes in it, matched by `from:` (the name counts too). */
  from?: string[];
  /** Opens the conversation as a link (with `linkAs`). */
  href?: string;
  /** Open approvals in the conversation: a count in the signal colour next to the unread one. */
  approvals?: number;
  /** Two marks for a conversation between two agents (or people), drawn as a pair. */
  avatars?: [ChatListAvatar, ChatListAvatar];
  /** A small badge in the line under the name, e.g. `<Badge>Lead</Badge>`. */
  badge?: ReactNode;
}
/** One of the two marks of a `ChatListItem` with `avatars`. */
export interface ChatListAvatar {
  name: string;
  tint?: Tint;
  icon?: IconName;
  /** A person (avatar with initials, or `src`) instead of an agent mark. */
  person?: boolean;
  src?: string;
}
export interface ChatListGroup {
  title: string;
  mark?: Tint;
  items: ChatListItem[];
  /** The title folds the group open and shut (while searching, groups with hits stay open). */
  collapsible?: boolean;
  /** For a collapsible group: starts open (default true). */
  defaultOpen?: boolean;
}
export interface ChatListProps extends BaseProps {
  /** Groups as you sort them: pinned, the agents of each project, people. */
  groups: ChatListGroup[];
  selected?: string;
  onSelect?: (id: string) => void;
  /** Called with the query and its tokens, e.g. to search on your server. */
  onSearch?: (q: string, parsed: ChatQuery) => void;
  /** Controls the search (tokens `from:`, `in:`, `before:`, `after:` and words). */
  query?: string;
  onQueryChange?: (q: string) => void;
  /** `false`: the list does not filter itself (your server does, from `onSearch`). */
  filter?: boolean;
  /**
   * Tabs above the list: "All" and these, each with its count ("Unread" shows conversations with
   * unread messages, "Approvals" those with open approvals). `true` for both.
   */
  quickFilters?: boolean | ("unread" | "approvals")[];
  /** The picked tab (controlled, with `onQuickFilterChange`). */
  quickFilter?: "all" | "unread" | "approvals";
  defaultQuickFilter?: "all" | "unread" | "approvals";
  onQuickFilterChange?: (filter: "all" | "unread" | "approvals") => void;
  filters?: ReactNode;
  searchPlaceholder?: string;
  linkAs?: ElementType;
}
export interface ChatWorkspaceProps extends BaseProps {
  list: ReactNode;
  thread: ReactNode;
  /** A third pane (agent details, search hits); hidden below 1040px. */
  details?: ReactNode;
  className?: string;
  /**
   * Narrow layouts (below 760px) show one pane: the list or the thread. Picking a chat row
   * switches to the thread; the back button returns to the list. Controlled or not; with routes
   * (`/chats` and `/chats/<id>`) pass `view` from the route and `backButton={false}`. `both`
   * shows list and thread one under the other on narrow screens (e.g. the list with search hits
   * while searching); wide screens always show both.
   */
  view?: "list" | "thread" | "both";
  defaultView?: "list" | "thread" | "both";
  onViewChange?: (view: "list" | "thread" | "both") => void;
  /** Text of the back button (default "Back to chats"). */
  backLabel?: string;
  /** The built-in back button on narrow screens (default true); `false` when your page has its own. */
  backButton?: boolean;
  /** Width of the details pane in px (drag or arrow keys on its edge); default 304. */
  detailsWidth?: number;
  defaultDetailsWidth?: number;
  onDetailsWidthChange?: (px: number) => void;
}
export interface SearchHitsProps extends BaseProps {
  /** Hits; `messageId` is what `ChatThread jumpTo` takes. */
  items: {
    id: string | number;
    chat: string;
    time?: string;
    who?: string;
    text: string;
    messageId?: string;
  }[];
  /** Marks each word of the query in the hits. */
  query?: string;
  onOpen?: (item: NonNullable<SearchHitsProps["items"]>[number]) => void;
  emptyText?: string;
}
export interface ThinkingLineProps extends BaseProps {
  text?: string;
}
export interface FeedbackRatingProps extends BaseProps {
  value?: "up" | "down" | null;
  /** Called on every press; `null` when an `inline` rating is taken back. */
  onRate?: (v: "up" | "down" | null) => void;
  onSubmit?: (v: "up" | "down", comment?: string) => void;
  label?: string;
  placeholder?: string;
  thanks?: string;
  askOnUp?: boolean;
  /**
   * For an action row (ChatMessage uses it): the buttons stay and show what was pressed, a second
   * press takes it back, and the comment field opens below the row.
   */
  inline?: boolean;
  /** Accessible names of the buttons (default "Good" and "Not good"). */
  upLabel?: string;
  downLabel?: string;
}
export interface ActivityItem {
  time?: string;
  status?: Status;
  actor?: ReactNode;
  text: ReactNode;
  link?: ReactNode;
}
export interface ActivityFeedProps extends BaseProps {
  groups?: { title?: string; items: ActivityItem[] }[];
  items?: ActivityItem[];
}
export interface DailyBriefingProps extends BaseProps {
  title: string;
  time?: string;
  tint?: Tint;
  summary: ReactNode;
  attention?: { text: ReactNode; status?: Status; onClick?: () => void }[];
  suggestions?: ReactNode[];
  attentionTitle?: string;
  suggestionsTitle?: string;
}
export interface BudgetStopProps extends BaseProps {
  spent: number;
  budget: number;
  title?: string;
  text?: ReactNode;
  paused?: ReactNode;
  running?: ReactNode;
  onRaise?: () => void;
  actionLabel?: string;
}
export interface MemoryViewerProps extends BaseProps {
  items: { id: string | number; scope: string; source?: string; date?: string; text: string }[];
  onEdit?: (item: NonNullable<MemoryViewerProps["items"]>[number]) => void;
  onDelete?: (item: NonNullable<MemoryViewerProps["items"]>[number]) => void;
}
export interface OverrideDiffProps extends BaseProps {
  title?: string;
  versions?: ReactNode;
  by?: ReactNode;
  before: string;
  after: string;
  onDiscard?: () => void;
  onPromote?: () => void;
  discardLabel?: string;
  promoteLabel?: string;
  /** Unchanged lines kept around each change; longer unchanged runs fold into "…" (default: all lines). */
  context?: number;
}
export interface TriggerListProps extends BaseProps {
  items: {
    id: string | number;
    type: "schedule" | "event" | "webhook" | "mail";
    rule: ReactNode;
    agent?: string;
    by?: string;
    next?: string;
    enabled?: boolean;
  }[];
  onToggle?: (item: NonNullable<TriggerListProps["items"]>[number]) => void;
  onRun?: (item: NonNullable<TriggerListProps["items"]>[number]) => void;
}
export interface ScheduleCalendarProps extends BaseProps {
  events: {
    day: number;
    start: number;
    end: number;
    label: string;
    sub?: string;
    tint?: Tint;
    self?: boolean;
  }[];
  from?: number;
  to?: number;
  days?: string[];
  onOpen?: (e: NonNullable<ScheduleCalendarProps["events"]>[number]) => void;
}
export interface OrgNode {
  id?: string | number;
  root?: boolean;
  name: string;
  role?: string;
  tint?: Tint;
  status?: Status;
  avatar?: boolean;
  children?: OrgNode[];
}
export interface OrgChartProps extends BaseProps {
  root: OrgNode;
}
export interface VoiceModeProps extends BaseProps {
  name: string;
  tint?: Tint;
  /**
   * listening, thinking, speaking; "interrupted" right after the person spoke over the agent
   * (barge-in); "connecting" before the first turn; idle.
   */
  state: "listening" | "thinking" | "speaking" | "interrupted" | "connecting" | "idle";
  stateLabel?: string;
  transcript?: ReactNode;
  /** The conversation so far, shown live (the last one may still be `live`). */
  turns?: VoiceTurn[];
  muted?: boolean;
  onMute?: () => void;
  onEnd?: () => void;
  /** While the agent speaks: a button to interrupt it (the person can also just talk). */
  onInterrupt?: () => void;
  /** Covers the whole screen: on phones (default), always or never. */
  fullscreen?: "phone" | "always" | "never";
}

/* ── Kit 4: operations ── */
export interface ConnectionCardProps extends BaseProps {
  name: string;
  icon?: IconName;
  logo?: ReactNode;
  text?: ReactNode;
  status: "connected" | "expiring" | "error" | "missing";
  statusLabel?: string;
  action?: ReactNode;
}
export interface ConnectionBannerProps extends BaseProps {
  state: "reconnecting" | "offline" | "online";
  seconds?: number;
  text?: ReactNode;
  onRetry?: () => void;
}
export interface ServerCardProps extends BaseProps {
  name: string;
  provider?: string;
  address?: string;
  logo?: ReactNode;
  status?: Status;
  statusLabel?: string;
  meters?: {
    label: string;
    value: number | null;
    max?: number;
    text?: ReactNode;
    unknown?: string;
  }[];
  uptime?: UptimeBarProps;
  foot?: ReactNode;
}
export interface DeployPipelineProps extends BaseProps {
  stages: {
    name: string;
    status?: "done" | "running" | "signal" | "danger" | "idle";
    duration?: string;
    action?: ReactNode;
  }[];
}
export interface DnsRecord {
  id: string | number;
  type: string;
  name: string;
  content: string;
  ttl?: string;
  proxy?: boolean | null;
}
export interface DnsRecordTableProps extends BaseProps {
  records: DnsRecord[];
  rowMenu?: (r: DnsRecord) => (MenuItem | "-")[];
  selectable?: boolean;
  bulkActions?: BulkAction<DnsRecord>[];
  toolbar?: ReactNode;
}
export interface DomainListProps extends BaseProps {
  items: {
    name: string;
    registrar?: string;
    dns?: string;
    days?: number;
    ssl?: Status;
    sslLabel?: string;
    /** Opens the domain's page (with `linkAs` for a router's link) instead of `onOpen`. */
    href?: string;
  }[];
  onOpen?: (d: NonNullable<DomainListProps["items"]>[number]) => void;
  linkAs?: ElementType;
}
export interface MailAuthStatusProps extends BaseProps {
  rows: {
    domain: string;
    mx?: { status: Status; label?: string };
    spf?: { status: Status; label?: string };
    dkim?: { status: Status; label?: string };
    dmarc?: { status: Status; label?: string };
  }[];
  columns?: string[];
  onOpen?: (row: NonNullable<MailAuthStatusProps["rows"]>[number], column: string) => void;
}
export interface LedgerRow {
  id: string | number;
  date: string;
  ref?: string;
  text: string;
  category?: string;
  project?: string;
  projectTint?: Tint;
  net: number;
  vat?: number;
  gross: number;
  suggested?: string;
  status?: Status;
  statusLabel?: string;
}
export interface LedgerTableProps extends BaseProps {
  rows: LedgerRow[];
  categories?: string[];
  onEdit?: (row: LedgerRow, change: Partial<LedgerRow>) => void;
  currency?: string;
  selectable?: boolean;
  bulkActions?: BulkAction<LedgerRow>[];
  toolbar?: ReactNode;
  maxHeight?: number;
  columnToggle?: boolean;
}
export interface PnLStatementProps extends BaseProps {
  columns: string[];
  rows: { kind?: "section" | "subtotal" | "total"; label: string; values?: number[] }[];
  currency?: string;
  total?: boolean;
  label?: string;
}
export interface ReceiptSuggestionProps extends BaseProps {
  file: string;
  source?: ReactNode;
  fields: { label: string; value: ReactNode; mono?: boolean; confidence?: number }[];
  suggestion?: ReactNode;
  onConfirm?: () => void;
  onDiscard?: () => void;
  confirmLabel?: string;
  discardLabel?: string;
  children?: ReactNode;
}

/* ── Kit 4: mail, mobile, platform ── */
/** One address of `AccountSwitcher`. */
export type AccountSwitcherAccount = AccountSwitcherProps["accounts"][number];
export interface AccountSwitcherProps extends BaseProps {
  accounts: {
    /** What `value` and `onChange` use for this address (default the address itself). */
    id?: string;
    address: string;
    domain?: string;
    unread?: number;
    /** A word under the address ("Not syncing"), in place of the domain. */
    note?: string;
    /** The note's colour. */
    tone?: "neutral" | "warning" | "danger";
  }[];
  /** The picked address's `id` (or address); `null` for all inboxes. */
  value?: string | null;
  onChange?: (value: string | null) => void;
  unread?: number;
  allLabel?: string;
  /** The addresses under a heading per domain. */
  groupByDomain?: boolean;
  /**
   * ⌘⇧A / Ctrl+Shift+A opens the switcher from anywhere on the page. Only a switcher that can be
   * seen answers (not one in a hidden layout, `inert` or without size); with several, the first.
   */
  shortcut?: boolean;
  /**
   * The trigger's accessible name in place of its text, e.g. `(a) => "Mailbox: " + a.address`
   * (`null`: all inboxes). Keep the shown address (or "All inboxes") in it; the line under it
   * (domain, note, count) follows after a comma.
   */
  triggerLabel?: string | ((account: AccountSwitcherAccount | null) => string);
  /** The entry under the pointer or the arrow keys (`null`: all inboxes), e.g. to load it ahead. */
  onHighlight?: (value: string | null) => void;
  /** Accessible name of the address list (default "Addresses"). */
  label?: string;
}
export interface InboxListItem {
  id: string | number;
  from: string;
  /** When it came, as shown ("09:41", "Mon"); see `date`. */
  time?: string;
  /**
   * When it came: shown as the time today and as the date before (in `UIProvider timeZone`) when
   * `time` is missing.
   */
  date?: Date | string | number;
  /** More in the line under the snippet, after the tags: a badge such as "Draft waiting for you". */
  meta?: ReactNode;
  subject: string;
  /** A line of the text; a string can carry `highlight` ranges, or pass your own marked node. */
  snippet?: ReactNode;
  /**
   * Search hits to mark, as `[start, end)` ranges in `from`, `subject` and a string `snippet`
   * (from your search server).
   */
  highlight?: {
    from?: [number, number][];
    subject?: [number, number][];
    snippet?: [number, number][];
  };
  unread?: boolean;
  to?: string;
  agent?: { label: string; tone?: Tone };
  tags?: string[];
  starred?: boolean;
  /** Shows a paperclip. */
  attachments?: boolean;
  /** Opens the message by link (with `linkAs`). */
  href?: string;
}
export interface InboxListProps extends BaseProps {
  items: InboxListItem[];
  /** The open message. */
  selected?: string | number;
  onOpen?: (m: InboxListItem) => void;
  /** A checkbox per row; the checked ids (controlled) / initially / on change. */
  selectable?: boolean;
  checked?: (string | number)[];
  defaultChecked?: (string | number)[];
  /**
   * The checked ids after a change. Shift-click on a checkbox ticks (or unticks) the range from
   * the row ticked last; `info` says which row was clicked and whether it was a range.
   */
  onCheckedChange?: (
    ids: (string | number)[],
    info?: { id: string | number; checked: boolean; range: boolean },
  ) => void;
  /** Actions for the checked messages, in a `BulkActionBar` above the list. */
  bulkActions?: {
    label: string;
    icon?: IconName;
    danger?: boolean;
    onClick: (ids: (string | number)[]) => void;
  }[];
  /** A star per row. */
  onStar?: (m: InboxListItem, starred: boolean) => void;
  /** A "…" menu per row with your actions (hand to an agent, print, download .eml …). */
  rowMenu?: (m: InboxListItem) => (MenuItem | "-")[];
  /** What counts as now for `date` (default the clock). */
  now?: Date | string | number;
  linkAs?: ElementType;
  /** `"compact"`: sender, subject, tags and time on one line, no snippet (default `"comfortable"`). */
  density?: "comfortable" | "compact";
  /** Accessible name of the list ("Inbox, 24 messages"). */
  label?: string;
  /** The list is loading or updating (`aria-busy`). */
  busy?: boolean;
  /**
   * Focus this row when the value changes (after J/K, a move, a delete); a row that is not there
   * yet is focused when it arrives. Every row also carries `data-id`. ↑/↓, Home and End move
   * between the rows.
   */
  focusId?: string | number;
}
/** An attachment of a message in `MailThread`. */
export interface MailThreadAttachment {
  name: string;
  size?: string;
  /** Opens or downloads the file. */
  href?: string;
}
/** A message in `MailThread`. */
export interface MailThreadMessage {
  id: string | number;
  from: string;
  to?: string;
  /** When it was sent, as shown; see `date`. */
  time?: string;
  /** When it was sent: formatted in `UIProvider timeZone` when `time` is missing. */
  date?: Date | string | number;
  snippet?: string;
  body: ReactNode;
  agent?: boolean;
  tint?: Tint;
  agentNote?: string;
  attachments?: MailThreadAttachment[];
  /**
   * Above the body of the open message: an invitation card (`EventInvite`), a notice that an agent
   * drafted the reply, a receipt detected in it.
   */
  before?: ReactNode;
  /** Below the body (and its attachments): an agent's draft with its `ApprovalCard`, a result. */
  after?: ReactNode;
  /** Buttons in a bar at the top of the open message (reply, "Hand to agent" …). */
  actions?: ReactNode;
  /** A "…" menu on the open message: print, download .eml, save to your drive … */
  menuItems?: (MenuItem | "-")[];
}
export interface MailThreadProps extends BaseProps {
  subject: string;
  messages: MailThreadMessage[];
  /**
   * The open messages' ids (controlled) / initially (default: the newest) / on change. A message
   * that arrives opens.
   */
  open?: (string | number)[];
  defaultOpen?: (string | number)[];
  onOpenChange?: (ids: (string | number)[]) => void;
  /** Names the conversation as a region ("Conversation with 2 messages"). */
  label?: string;
  reply?: ReactNode;
  /** Under the subject, above the messages (e.g. a summary, an agent's hand-over note). */
  before?: ReactNode;
  /** After the messages, above `reply` (e.g. an agent's draft waiting for approval). */
  after?: ReactNode;
  /** A "…" menu next to `actions` for the whole thread (print, download .eml, save to drive …). */
  menuItems?: (MenuItem | "-")[];
  /** A "…" menu on each attachment (save to your drive, hand a receipt to bookkeeping …). */
  attachmentMenu?: (
    attachment: MailThreadAttachment,
    message: MailThreadMessage,
  ) => (MenuItem | "-")[];
  /** A newsletter: one-click unsubscribe under the subject (RFC 8058 List-Unsubscribe-Post). */
  unsubscribe?: { sender?: string; onUnsubscribe: () => void; done?: boolean; busy?: boolean };
  /** Buttons next to the subject (reply, archive …). */
  actions?: ReactNode;
}
export interface SignatureEditorProps extends BaseProps {
  value?: Record<string, string>;
  onChange?: (v: Record<string, string>) => void;
  fields?: { key: string; label: string }[];
  note?: ReactNode;
  extra?: ReactNode;
  defaultValue?: Record<string, string>;
  previewLabel?: string;
  /**
   * The preview as the mail sends it, rendered by your own rule (or a function of the fields);
   * replaces the built-in one.
   */
  preview?: ReactNode | ((value: Record<string, string>) => ReactNode);
}
export interface AttachmentPreviewProps extends BaseProps {
  name: string;
  meta?: ReactNode;
  children?: ReactNode;
  facts?: KeyValueItem[];
  found?: ReactNode;
  actions?: ReactNode;
  onClose?: () => void;
  width?: number | string;
  inline?: boolean;
}
export interface MobileTabBarItem {
  id: string;
  label: string;
  icon: IconName;
  count?: number;
  /** `"signal"` draws the count in the signal colour. */
  countTone?: "neutral" | "signal";
  /** Renders the tab as a link (with `linkAs`). */
  href?: string;
}
export interface MobileTabBarProps extends BaseProps {
  items: MobileTabBarItem[];
  active?: string;
  onPick?: (id: string) => void;
  label?: string;
  /** The element tabs with an `href` render as (default `UIProvider linkAs`, else `a`). */
  linkAs?: ElementType;
  /**
   * Pages that do not fit: a "More" tab at the end opens a sheet listing them (grouped when they
   * carry `group`). It shows as current while one of them is.
   */
  more?: (MobileTabBarItem & { group?: string })[];
  /** Icon of the "More" tab (default `menu`). */
  moreIcon?: IconName;
}
export interface PushNotificationProps extends BaseProps {
  app?: string;
  time?: string;
  title: string;
  text?: ReactNode;
  actions?: { label: string; onClick?: () => void }[];
}
export interface ConfigPRSummaryProps extends BaseProps {
  title: string;
  meta?: ReactNode;
  status?: Status;
  statusLabel?: string;
  summary?: ReactNode;
  items: {
    kind: "project" | "team" | "agent" | "tool" | "trigger" | "file";
    name: string;
    detail?: ReactNode;
    op?: "add" | "change" | "remove";
  }[];
  actions?: ReactNode[];
}
export interface ModuleRegistryProps extends BaseProps {
  items: {
    id: string;
    name: string;
    version?: string;
    text?: ReactNode;
    icon?: IconName;
    core?: boolean;
    enabled?: boolean;
    adds?: string[];
  }[];
  onToggle?: (m: NonNullable<ModuleRegistryProps["items"]>[number]) => void;
  coreLabel?: string;
}

/* ── Kit 5: shared form and data pieces ── */
export interface RangeSliderProps extends BaseProps {
  label?: ReactNode;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  min?: number;
  max?: number;
  step?: number;
  value?: [number, number];
  defaultValue?: [number, number];
  onChange?: (v: [number, number]) => void;
  unit?: string;
  inputs?: boolean;
  openEnd?: boolean;
  format?: (v: number) => string;
  hint?: ReactNode;
}
export interface BarListProps extends BaseProps {
  items: {
    id?: string;
    label: ReactNode;
    mark?: ReactNode;
    value: number;
    share?: number;
    tint?: Tint;
  }[];
  format?: (v: number) => string;
  onPick?: (item: NonNullable<BarListProps["items"]>[number]) => void;
  label?: string;
}
export interface StatusSelectProps extends BaseProps {
  options: { value: string; label: string; status?: Status }[];
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  size?: "sm";
  label?: string;
  /** Accepted for uniform filter bars; this control never shows its label (it is always the accessible name only). */
  hideLabel?: boolean;
  width?: number;
}
export interface TilePickerProps extends BaseProps {
  options: {
    value: string;
    label: ReactNode;
    meta?: ReactNode;
    image?: string;
    icon?: IconName;
    art?: ReactNode;
    tint?: Tint;
    color?: string;
    disabled?: boolean;
  }[];
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (v: string | string[] | null) => void;
  multiple?: boolean;
  min?: number;
  label?: string;
  /** `list`: one compact row per option (small picture or icon beside the label), e.g. on phones. */
  layout?: "grid" | "list";
}
export interface ColorFieldProps extends BaseProps {
  label?: ReactNode;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  against?: string | false;
  hint?: ReactNode;
}
export interface MapPoint {
  id: string | number;
  label: string;
  sub?: ReactNode;
  lat: number;
  lng: number;
  value?: number;
  text?: ReactNode;
  tint?: Tint;
  pulse?: boolean;
}
export interface MapViewProps extends BaseProps {
  points?: MapPoint[];
  bounds?: { n: number; s: number; w: number; e: number };
  background?: ReactNode;
  bubbles?: boolean;
  selected?: MapPoint["id"] | null;
  onSelect?: (id: MapPoint["id"] | null) => void;
  renderPopup?: (p: MapPoint) => ReactNode;
  legend?: ReactNode;
  controls?: ReactNode;
  /** Height in px (default 320) or any CSS length, e.g. "100%" to fill a FloatingLayout. */
  height?: number | string;
  label?: string;
  /** `"glass"`: the legend, controls and popup float as glass over the map (for a live map in `background`). */
  surface?: Surface;
  className?: string;
}

/* ── Kit 5: admin ── */
export interface LiveFeedItem {
  id: string | number;
  type?: string;
  icon?: IconName;
  tint?: Tint;
  title: ReactNode;
  text?: ReactNode;
  amount?: number;
  currency?: string;
  time?: string;
  fresh?: boolean;
}
export interface LiveFeedProps extends BaseProps {
  items: LiveFeedItem[];
  types?: { value: string; label: string }[];
  paused?: boolean;
  onPause?: (paused: boolean) => void;
  maxHeight?: number;
  emptyText?: string;
}
export interface RichTextEditorProps extends BaseProps {
  label?: ReactNode;
  /** Hide the label visually; it stays the editor's accessible name. */
  hideLabel?: boolean;
  defaultValue?: string;
  value?: string;
  onChange?: (html: string) => void;
  placeholder?: string;
  variables?: { key: string; label: string }[];
  maxLength?: number;
  minHeight?: number;
  footer?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
}
export interface EmailPreviewProps extends BaseProps {
  from?: string;
  fromName?: string;
  subject?: string;
  preheader?: string;
  html?: string;
  children?: ReactNode;
  device?: "desktop" | "mobile";
  onDevice?: (d: string) => void;
  checks?: { status: Status; label: ReactNode }[];
}
export interface SearchAdPreviewProps extends BaseProps {
  name?: string;
  domain: string;
  paths?: string[];
  headlines?: string[];
  descriptions?: string[];
  sitelinks?: string[];
  device?: "mobile" | "desktop";
  onDevice?: (d: string) => void;
  sponsoredLabel?: string;
}
export interface BalanceCardProps extends BaseProps {
  name: string;
  sub?: ReactNode;
  logo?: ReactNode;
  icon?: IconName;
  tint?: Tint;
  balance: number;
  currency?: string;
  perDay?: number;
  low?: number;
  spark?: number[];
  status?: Status;
  statusLabel?: string;
  onTopUp?: () => void;
  topUpLabel?: string;
  action?: ReactNode;
}
export interface ServiceMonitorProps extends BaseProps {
  items: {
    id?: string;
    name: string;
    status: Status;
    statusLabel?: string;
    latency?: number | null;
    errorRate?: number | null;
    checked?: string;
    history?: (Status | "none")[];
  }[];
  label?: string;
}
export interface RunHistoryProps extends BaseProps {
  items: {
    id: string | number;
    name: string;
    status: Status;
    started?: string;
    duration?: string;
    by?: string;
    counts?: { value: number; label: string; tone?: Tone }[];
    detail?: ReactNode;
  }[];
  label?: string;
}
export interface WebhookEndpointProps extends BaseProps {
  url: string;
  events?: string[];
  status?: Status;
  statusLabel?: string;
  successRate?: number;
  enabled?: boolean;
  onToggle?: () => void;
  secret?: ReactNode;
  deliveries?: { id: string | number; code?: number; event: string; time?: string; ms?: number }[];
  onRetry?: (d: NonNullable<WebhookEndpointProps["deliveries"]>[number]) => void;
  menu?: MenuProps["items"];
  defaultOpen?: boolean;
}
export interface BackupListProps extends BaseProps {
  items: {
    id: string | number;
    name?: string;
    time?: string;
    kind?: string;
    where?: string;
    retention?: string;
    size?: string;
    status?: Status;
  }[];
  onDownload?: (b: NonNullable<BackupListProps["items"]>[number]) => void;
  onRestore?: (b: NonNullable<BackupListProps["items"]>[number]) => void;
  footer?: ReactNode;
  label?: string;
}
export interface BlockListProps extends BaseProps {
  items: {
    id: string | number;
    value: string;
    kind?: string;
    reason?: string;
    by?: string;
    until?: string;
  }[];
  onAdd?: () => void;
  onRemove?: (b: NonNullable<BlockListProps["items"]>[number]) => void;
  addLabel?: string;
  removeLabel?: string;
  searchPlaceholder?: string;
  emptyText?: string;
}
export interface ReviewCardProps extends BaseProps {
  author: string;
  verified?: boolean;
  product?: string;
  date?: string;
  rating: number;
  title?: string;
  text: string;
  state?: "pending" | "published" | "hidden" | "flagged";
  stateLabel?: string;
  highlight?: string[];
  reply?: string;
  replyLabel?: string;
  onPublish?: () => void;
  onHide?: () => void;
  onReply?: (text: string) => void;
}
export interface CouponCardProps extends BaseProps {
  code: string;
  kind?: "percent" | "fixed";
  value: number;
  currency?: string;
  used?: number;
  limit?: number;
  until?: string;
  min?: number;
  revenue?: number;
  text?: ReactNode;
  status?: Status;
  statusLabel?: string;
  onCopy?: () => void;
  menu?: MenuProps["items"];
}
export interface LocaleFieldProps extends BaseProps {
  label?: ReactNode;
  /** Hide the label visually; it stays the accessible name (screen readers, `htmlFor`), e.g. in a one-row filter bar. */
  hideLabel?: boolean;
  locales: { code: string; label?: string; flag?: string }[];
  value?: Record<string, string>;
  defaultValue?: Record<string, string>;
  onChange?: (v: Record<string, string>) => void;
  source?: string;
  active?: string;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  onTranslate?: (text: string, to: string) => string | Promise<string>;
  hint?: ReactNode;
  error?: ReactNode;
}
export interface LocaleSwitcherProps extends BaseProps {
  languages?: { code: string; label: string; short?: string; flag?: string }[];
  language?: string;
  onLanguage?: (code: string) => void;
  currencies?: string[];
  currency?: string;
  onCurrency?: (c: string) => void;
  variant?: "frame";
}
export interface WorkspaceSwitcherProps extends BaseProps {
  items: { id: string; name: string; sub?: string; tint?: Tint; logo?: ReactNode }[];
  value?: string;
  onChange?: (id: string) => void;
  label?: string;
  footer?: ReactNode;
  variant?: "frame";
  width?: number;
  /** Only the workspace's mark, its name as the accessible name (a collapsed sidebar). */
  compact?: boolean;
}
export interface ExportDialogProps extends BaseProps {
  open?: boolean;
  inline?: boolean;
  onClose?: () => void;
  title?: string;
  text?: ReactNode;
  count?: number;
  formats?: string[];
  format?: string;
  columns?: { key: string; label: string; default?: boolean }[];
  ranges?: boolean;
  range?: { from: Date | null; to: Date | null } | null;
  note?: ReactNode;
  /**
   * Accounting export (e.g. DATEV): the pre-check shown before exporting: the bookings that go
   * in and their sum, drafts left out, and your own lines.
   */
  check?: {
    count: number;
    sum?: number;
    currency?: string;
    /** Drafts that are not exported (shown as a warning). */
    drafts?: number;
    items?: { label: ReactNode; tone?: "ok" | "warning" | "danger" }[];
  };
  /** Settings the export needs and that are missing; while any is listed, Export stays off. */
  missing?: { label: string; href?: string; onClick?: () => void; action?: string }[];
  /** Router link for `missing[].href` (default `a`, or the provider's `linkAs`). */
  linkAs?: ElementType;
  /** Offers "Lock the month with the export" (a string replaces the label); `onExport` gets `lock`. */
  lockPeriod?: boolean | string;
  /** Start with the lock ticked. */
  defaultLock?: boolean;
  onExport?: (
    o: { format: string; columns: string[]; range: DateRange | null; lock?: boolean },
    progress: (pct: number) => void,
  ) => void | Promise<void>;
  onDownload?: () => void;
  download?: ReactNode;
  doneText?: string;
}
export interface TwoFactorSetupProps extends BaseProps {
  qr?: ReactNode;
  /** The otpauth:// link: the kit draws its QR code (instead of `qr`). */
  qrValue?: string;
  /** A "Trust this device" checkbox under the code field; a string replaces its label. */
  trustDevice?: boolean | string;
  /** The trust checkbox changed. */
  onTrustChange?: (trusted: boolean) => void;
  secret: string;
  onVerify?: (code: string) => boolean | Promise<boolean>;
  codes?: string[];
  onDownload?: () => void;
  onDone?: () => void;
  step?: 0 | 1 | 2;
  scanText?: string;
  codesText?: string;
}

/* ── Kit 5: media ── */
export interface ImageVariant {
  id: string | number;
  label: string;
  src?: string;
  size?: string;
  format?: string;
  weight?: string;
  ratio?: string;
  status?: Status;
}
export interface ImageVariantsProps extends BaseProps {
  variants: ImageVariant[];
  selected?: string | number;
  onSelect?: (id: string | number) => void;
  alt?: string;
  tint?: Tint;
  actions?: ReactNode;
}
/** `referrerPolicy` values of `<img>`. */
export type ImageReferrerPolicy =
  | ""
  | "no-referrer"
  | "no-referrer-when-downgrade"
  | "origin"
  | "origin-when-cross-origin"
  | "same-origin"
  | "strict-origin"
  | "strict-origin-when-cross-origin"
  | "unsafe-url";
export interface GalleryItem {
  src?: string;
  alt?: string;
  caption?: string;
  art?: ReactNode;
  tint?: Tint;
}
export interface GalleryProps extends BaseProps {
  items: GalleryItem[];
  /**
   * Loading of the main image: `"lazy"` (default) waits until the gallery is near the viewport;
   * use `"eager"` for a gallery at the top of the page. Thumbnails always load lazily.
   */
  loading?: "lazy" | "eager";
  /** `referrerPolicy` of every image, e.g. `"no-referrer"` for photos from other hosts. */
  referrerPolicy?: ImageReferrerPolicy;
  /** First image when uncontrolled. */
  start?: number;
  /** The shown image (controlled, 0-based), with `onIndexChange`. */
  index?: number;
  onIndexChange?: (index: number) => void;
  /** Accessible name of the gallery (default "Images"), e.g. the listing's title. */
  label?: string;
  ratio?: string;
  thumbs?: boolean;
  fullscreen?: boolean;
  badge?: ReactNode;
}
export interface MediaPane {
  src?: string;
  alt?: string;
  art?: ReactNode;
  tint?: Tint;
}
export interface BeforeAfterProps extends BaseProps {
  before: MediaPane;
  after: MediaPane;
  start?: number;
  ratio?: string;
  beforeLabel?: string;
  afterLabel?: string;
  /** Accessible name of the slider (default "Compare before and after"). */
  label?: string;
  /**
   * What screen readers hear for a position (0–100, the share of "before"). Default:
   * "Before 40%, After 60%", with your `beforeLabel`/`afterLabel`.
   */
  valueText?: (percent: number) => string;
  /** Loading of both images (default `"lazy"`). */
  loading?: "lazy" | "eager";
  /** `referrerPolicy` of both images. */
  referrerPolicy?: ImageReferrerPolicy;
}

/* ── Kit 5: real estate ── */
export interface Listing {
  id: string | number;
  title: string;
  price: number | null;
  rent?: boolean;
  currency?: string;
  pricePerSqm?: number;
  area?: number;
  rooms?: number;
  place?: string;
  image?: string;
  tint?: Tint;
  photos?: number;
  source?: string;
  seller?: "private" | "agent";
  sellerLabel?: string;
  phone?: boolean;
  isNew?: boolean;
  age?: string;
  status?: string;
  wished?: boolean;
}
export interface ListingCardProps extends BaseProps {
  listing: Listing;
  layout?: "card" | "row";
  selected?: boolean;
  onSelect?: (l: Listing) => void;
  onWish?: (l: Listing) => void;
  statusOptions?: StatusSelectProps["options"];
  onStatus?: (l: Listing, status: string) => void;
  onOpen?: (l: Listing) => void;
}
export interface ResultsToolbarProps extends BaseProps {
  title?: string;
  total: number;
  meta?: string;
  selected?: number;
  onSelectAll?: (all: boolean) => void;
  bulkActions?: {
    label: string;
    icon?: IconName;
    variant?: ButtonProps["variant"];
    busy?: boolean;
    busyLabel?: string;
    onClick?: () => void;
  }[];
  sortOptions?: { value: string; label: string }[];
  sort?: string;
  onSort?: (v: string) => void;
  views?: ("grid" | "list" | "map")[];
  view?: string;
  onView?: (v: string) => void;
}
export interface SavedSearchProps extends BaseProps {
  name: string;
  criteria?: ReactNode[];
  lastRun?: string;
  frequency?: string;
  newCount?: number;
  enabled?: boolean;
  onToggle?: () => void;
  onEdit?: () => void;
  onOpen?: () => void;
  openLabel?: string;
  icon?: IconName;
  tint?: Tint;
}
export interface ValuationCardProps extends BaseProps {
  value: number;
  low: number;
  high: number;
  asking?: number;
  perSqm?: number;
  compare?: string;
  currency?: string;
  confidence?: number;
  confidenceLabel?: string;
  facts?: KeyValueItem[];
  note?: ReactNode;
  title?: string;
  action?: ReactNode;
}
export interface EnergyClassProps extends BaseProps {
  value: string;
  kwh?: number;
  kind?: string;
  scale?: string[];
}

/* ── Kit 5: site chrome ── */
export interface ChatLauncherProps extends BaseProps {
  title?: string;
  context?: ReactNode;
  tint?: Tint;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  unread?: number;
  headerAction?: ReactNode;
  children?: ReactNode;
  composer?: ReactNode;
  inline?: boolean;
}
export interface CookieConsentProps extends BaseProps {
  title?: string;
  text?: ReactNode;
  policy?: ReactNode;
  categories?: {
    id: string;
    label: string;
    /** What the category covers; may hold a link to the details. */
    text?: ReactNode;
    required?: boolean;
    default?: boolean;
  }[];
  onSave?: (choices: Record<string, boolean>) => void;
  open?: boolean;
  inline?: boolean;
  /**
   * "Only necessary" and "Accept all" with the same weight (both secondary buttons), as German
   * data protection authorities expect on the first layer.
   */
  equalChoice?: boolean;
  /** Id of the banner (its text is referenced by `aria-describedby`). */
  id?: string;
}
export interface AnnouncementBarProps extends BaseProps {
  children: ReactNode;
  tint?: Tint;
  icon?: IconName | false;
  action?: ReactNode;
  onDismiss?: (() => void) | false;
}

/* ── Primitives (shadcn parity) ── */
export interface AccordionItem {
  /** Stable id (defaults to the index). */
  id?: string;
  title: ReactNode;
  /** Secondary text on the right of the header. */
  meta?: ReactNode;
  icon?: IconName;
  disabled?: boolean;
  content: ReactNode;
}
export interface AccordionProps extends BaseProps {
  items: AccordionItem[];
  /** Several sections open at once (default: one at a time). */
  multiple?: boolean;
  /** Open section ids (controlled). */
  value?: string[];
  defaultValue?: string[];
  onChange?: (open: string[]) => void;
  /** `cards`: each section is a card; `flush`: hairlines only (inside a panel). */
  variant?: "cards" | "flush";
}
export interface SeparatorProps extends BaseProps {
  orientation?: "horizontal" | "vertical";
  /** Text in the middle of the line ("or"). */
  label?: string;
}
export interface AspectRatioProps extends BaseProps {
  /** Width divided by height (default 16 / 9). */
  ratio?: number;
  children?: ReactNode;
}
export interface LabelProps extends BaseProps {
  htmlFor?: string;
  required?: boolean;
  /** Muted text after the label ("optional"). */
  hint?: ReactNode;
  children?: ReactNode;
}
export interface ToggleProps extends BaseProps {
  pressed?: boolean;
  defaultPressed?: boolean;
  onChange?: (pressed: boolean) => void;
  icon?: IconName;
  /** Accessible name; required when the toggle shows only an icon. */
  label?: string;
  size?: "sm" | "md";
  disabled?: boolean;
  children?: ReactNode;
}
export interface ToggleGroupProps extends BaseProps {
  items: (string | Option)[];
  /** `single`: at most one pressed; `multiple`: any number. */
  type?: "single" | "multiple";
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  /** Accessible name of the group. */
  label: string;
  size?: "sm" | "md";
  /** Fills the width and shares it evenly; labels end in an ellipsis when space runs short. */
  block?: boolean;
}
export interface ButtonGroupProps extends BaseProps {
  /** Accessible name of the group. */
  label?: string;
  orientation?: "horizontal" | "vertical";
  children?: ReactNode;
}
export interface ScrollAreaProps extends BaseProps {
  /** Fixed height of the scrolling box. */
  height?: number | string;
  maxHeight?: number | string;
  orientation?: "vertical" | "horizontal" | "both";
  /** Accessible name; the box is a focusable region so it scrolls from the keyboard. */
  label: string;
  children?: ReactNode;
}
export interface HoverCardProps extends BaseProps {
  /** The element that opens the card on hover and keyboard focus. */
  trigger: ReactNode;
  children?: ReactNode;
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
  openDelay?: number;
  closeDelay?: number;
  width?: number;
}
export interface CarouselProps extends BaseProps {
  slides: ReactNode[];
  /** Accessible name of the carousel. */
  label: string;
  /** Slides visible at once on wide screens (1 on phones). */
  perView?: number;
  /** Next on the last slide goes back to the first. */
  loop?: boolean;
  /** Dots under the slides. */
  dots?: boolean;
  index?: number;
  defaultIndex?: number;
  onChange?: (index: number) => void;
}

/* ── Form ── */
export type FormValues = Record<string, string | string[]>;
export interface FormRule {
  /** Must not be empty; a string replaces the default message. */
  required?: boolean | string;
  /** Must look like an email address. */
  email?: boolean;
  minLength?: number;
  maxLength?: number;
  /** For numbers. */
  min?: number;
  max?: number;
  pattern?: RegExp;
  /** Message for `pattern`, `min`/`max`, `minLength`/`maxLength` and `email`. */
  message?: string;
  /** Custom check: return a message when the value is not valid. */
  validate?: (value: string, values: FormValues) => string | null | undefined | false;
}
export interface FormProps extends BaseProps {
  /** Rules by field `name`. Fields show their message under the input. */
  rules?: Record<string, FormRule>;
  /** Called with the values (by `name`) when every rule passes. */
  onSubmit?: (values: FormValues) => void;
  /** Called with the messages when the form is submitted with errors. */
  onInvalid?: (errors: Record<string, string>) => void;
  /** Messages from the server, by field name (for example after a failed save). */
  errors?: Record<string, string>;
  children?: ReactNode;
}

/* ── SelectMenu ── */
export interface SelectMenuOption extends Option {
  /** Options with the same group are listed under that heading. */
  group?: string;
}
export interface SelectMenuProps extends FieldProps, BaseProps {
  options: (string | SelectMenuOption)[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  /** `sm`: a compact trigger, e.g. a sort menu next to a heading. */
  size?: "sm" | "md";
}

/* ── Navigation ── */
export interface MenubarMenu {
  label: string;
  items: (MenuItem | "-")[];
}
export interface MenubarProps extends BaseProps {
  menus: MenubarMenu[];
  /** Accessible name of the bar. */
  label?: string;
}
export interface NavigationMenuLink {
  label: string;
  href?: string;
  description?: string;
  icon?: IconName;
  onClick?: () => void;
}
export interface NavigationMenuItem {
  label: string;
  /** A plain link (no panel). */
  href?: string;
  /** Links in the dropdown panel. */
  links?: NavigationMenuLink[];
  /** Extra content on the left of the panel (a highlighted card). */
  feature?: ReactNode;
}
export interface NavigationMenuProps extends BaseProps {
  items: NavigationMenuItem[];
  /** Accessible name of the navigation. */
  label?: string;
}
export interface SidebarItem {
  id?: string;
  label: string;
  /** Required for pages; options in a filter group usually go without. */
  icon?: IconName;
  count?: number;
  /** `"signal"` draws the count in the signal colour (e.g. open approvals). */
  countTone?: "neutral" | "signal";
  /** A small marker instead of a number: `"dot"` for new activity, or a short word such as "New". */
  badge?: string;
  /** Renders the item as a link to this address (with `linkAs` for a router's link, e.g. Next.js `Link`). */
  href?: string;
  /** Opens `href` in a new tab and says so. */
  external?: boolean;
  disabled?: boolean;
  /** A menu behind a "…" button on the item (rename, share, remove …). */
  actions?: (MenuItem | "-")[];
  /** One level of nested pages, shown when the item is open (as a flyout when the sidebar is collapsed). */
  items?: Omit<SidebarItem, "items">[];
  /**
   * Makes the item a filter option: a checkbox (or a radio in a group with `select: "single"`)
   * with its label and `count`, instead of a page.
   */
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}
export interface SidebarGroup {
  id?: string;
  label?: string;
  items?: SidebarItem[];
  /** Any content instead of (or after) the items: a `RangeSlider`, `DateRangePicker`, chips … */
  content?: ReactNode;
  /** For filter options (items with `checked`): `single` makes them radios (one choice per group). */
  select?: "multiple" | "single";
  /** The label folds the group open and shut. */
  collapsible?: boolean;
  /** For a collapsible group: starts open (default true). */
  defaultOpen?: boolean;
  /** A small button next to the label, e.g. "+" to add a project. */
  action?: { label: string; icon?: IconName; onClick?: () => void };
}
export interface SidebarProps extends BaseProps {
  groups: SidebarGroup[];
  /** Id (or label) of the current page. */
  current?: string;
  onPick?: (id: string) => void;
  /**
   * `floating` (default): a card with rounded corners and a shadow. `attached`: full height, flush
   * with the edge of the screen, divided by a line. `shell`: on the dark frame of `AppShell`.
   */
  variant?: "floating" | "attached" | "shell";
  /** Icons only. */
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Remember the collapsed state in the browser under this key. */
  storageKey?: string;
  /** ⌘B (Ctrl+B) collapses and expands the sidebar, except while typing in a field. */
  shortcut?: boolean;
  /** The element items with an `href` render as (default `a`), e.g. Next.js `Link`. */
  linkAs?: ElementType;
  /** On phones (up to 760px wide): whether the drawer is open (controlled). */
  mobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
  /** Top of the sidebar (brand, `WorkspaceSwitcher`); a function gets the collapsed state. */
  header?: ReactNode | ((state: { collapsed: boolean }) => ReactNode);
  /** Bottom of the sidebar (`UserMenu`, settings); a function gets the collapsed state. */
  footer?: ReactNode | ((state: { collapsed: boolean }) => ReactNode);
  /**
   * `nav` (default) for app navigation. `aside` for filters, settings or other tools beside the
   * content: a complementary region instead of a navigation landmark.
   */
  as?: "nav" | "aside";
  /** Offers the collapse button and the icons-only mode (default true; filters usually set false). */
  collapsible?: boolean;
  /** Accessible name of the navigation (or the aside). */
  label?: string;
}
export interface UserMenuProps extends BaseProps {
  name: string;
  email?: string;
  /** Picture URL; initials otherwise. */
  avatar?: string;
  /** The menu: profile, settings, sign out … */
  items?: (MenuItem | "-")[];
  /** Only the avatar (a collapsed sidebar). */
  compact?: boolean;
  /** Where the menu opens (default `top`, for the foot of a sidebar). */
  side?: "top" | "bottom";
}

/* ── ResizablePanels ── */
export interface ResizablePanelsProps extends BaseProps {
  panels: ReactNode[];
  /** Start sizes in percent (default: equal). */
  defaultSizes?: number[];
  /** Smallest size of a panel in percent (default 10). */
  min?: number;
  orientation?: "horizontal" | "vertical";
  /** Remembers the sizes in localStorage under this key. */
  storageKey?: string;
  /** Accessible names of the panels, used for the resize handles. */
  labels?: string[];
}

/* ── QrCode ── */
export interface QrCodeProps extends BaseProps {
  /** The text to encode: an otpauth:// link, a URL … */
  value: string;
  /** Error correction: L, M (default), Q or H. */
  level?: "L" | "M" | "Q" | "H";
  /** Width and height (default: the width of its container). */
  size?: number | string;
  /** Light modules around the code (default 4, the standard quiet zone). */
  quiet?: number;
  /** Accessible name (default "QR code"). */
  label?: string;
}

/* ── Life: wellbeing, health, goals, AI insights, consent ── */
export interface Habit {
  id: string;
  label: string;
  icon?: IconName;
  tint?: Tint;
  /** One entry per day, oldest first, today last: true done, false missed, null no data. */
  days: (boolean | null)[];
  /** Days in a row (shown as "12-day streak"). */
  streak?: number;
  /** A short target, e.g. "8 glasses" or "3× a week". */
  goal?: string;
}
export interface HabitTrackerProps extends BaseProps {
  habits: Habit[];
  /** Labels of the day columns, oldest first (default: weekday initials ending today). */
  dayLabels?: string[];
  /** Today's box of a habit was toggled. */
  onToggle?: (id: string, done: boolean) => void;
  /** Accessible name of the list (default "Habits"). */
  label?: string;
}
export type MoodLevel = 1 | 2 | 3 | 4 | 5;
export interface MoodPickerProps extends BaseProps {
  value?: MoodLevel | null;
  defaultValue?: MoodLevel | null;
  onChange?: (mood: MoodLevel) => void;
  /** The question (default "How are you feeling?"). */
  label?: ReactNode;
  /** Words for the five levels, lowest first (default Awful, Low, Okay, Good, Great). */
  levels?: [string, string, string, string, string];
  /** Only the faces; the words stay as accessible names. */
  compact?: boolean;
}
export interface VitalTileProps extends BaseProps {
  /** `"glass"`: translucent glass over a backdrop (`Ambient`, a photo, a map); `"solid"` opts out inside a glass `UIProvider`. */
  surface?: Surface;
  label: string;
  value: number;
  unit?: string;
  icon?: IconName;
  /** The healthy range [low, high]; the tile says whether the value is below, in or above it. */
  normal?: [number, number];
  /** The whole scale of the band [min, max] (default: the normal range with room on both sides). */
  scale?: [number, number];
  /** Recent values, oldest first, drawn as a sparkline. */
  trend?: number[];
  /** Under the value: when it was measured, the source … */
  caption?: ReactNode;
  /** Digits after the decimal point (default 0). */
  digits?: number;
}
export interface ActivityRing {
  label: string;
  value: number;
  goal: number;
  unit?: string;
  tint?: Tint;
}
export interface ActivityRingsProps extends BaseProps {
  /** Outer ring first. */
  rings: ActivityRing[];
  /** Diameter of the rings (default 132). */
  size?: number;
  /** Hide the legend beside the rings. */
  legend?: boolean;
  /** Accessible name (default "Activity"). */
  label?: string;
}
export type SleepStage = "awake" | "rem" | "light" | "deep";
export interface SleepSegment {
  stage: SleepStage;
  start: Date | string | number;
  end: Date | string | number;
}
export interface SleepChartProps extends BaseProps {
  /** The night in order, from falling asleep to getting up. */
  segments: SleepSegment[];
  /** Accessible name (default "Sleep stages"). */
  label?: string;
  /** Hide the totals per stage under the chart. */
  summary?: boolean;
}
export interface MedicationItem {
  id: string;
  name: string;
  dose?: string;
  /** When, as shown ("08:00", "With breakfast"). */
  time: string;
  /** Set by the app, which knows the clock: default "taken" when `taken`, else "due". */
  status?: "taken" | "due" | "missed" | "upcoming";
  taken?: boolean;
  note?: string;
  icon?: IconName;
}
export interface MedicationListProps extends BaseProps {
  items: MedicationItem[];
  /** "Mark as taken" was pressed. */
  onTake?: (id: string) => void;
  /** Accessible name (default "Medication"). */
  label?: string;
}
export interface JournalEntryProps extends BaseProps {
  /** `"glass"`: translucent glass over a backdrop (`Ambient`, a photo, a map); `"solid"` opts out inside a glass `UIProvider`. */
  surface?: Surface;
  date: Date | string | number;
  title?: string;
  mood?: MoodLevel;
  tags?: string[];
  children?: ReactNode;
  /** Buttons at the end (edit, share …). */
  actions?: ReactNode;
}
export interface GoalCardProps extends BaseProps {
  /** `"glass"`: translucent glass over a backdrop (`Ambient`, a photo, a map); `"solid"` opts out inside a glass `UIProvider`. */
  surface?: Surface;
  title: string;
  value: number;
  target: number;
  /** How to show value and target (default number). */
  format?: "number" | "money" | "percent";
  /** Unit after numbers ("km", "books"). */
  unit?: string;
  currency?: string;
  due?: Date | string | number;
  icon?: IconName;
  tint?: Tint;
  milestones?: { label: string; done?: boolean }[];
  /** A note under the progress ("€250 a month keeps you on track"). */
  note?: ReactNode;
}
export interface InsightCardProps extends BaseProps {
  /** `"glass"`: translucent glass over a backdrop (`Ambient`, a photo, a map); `"solid"` opts out inside a glass `UIProvider`. */
  surface?: Surface;
  title: string;
  children?: ReactNode;
  icon?: IconName;
  tone?: "info" | "success" | "warning" | "highlight";
  /** Above the title: area and time ("Money · 2 h ago"). */
  meta?: ReactNode;
  /** Where the insight comes from, as chips (like chat sources). */
  sources?: Source[];
  /** Why the assistant shows it; folded away behind "Why am I seeing this?". */
  why?: ReactNode;
  onAccept?: () => void;
  acceptLabel?: string;
  onSnooze?: () => void;
  onDismiss?: () => void;
}
export interface ConsentScope {
  id: string;
  label: string;
  description?: string;
  granted: boolean;
  /** Needed for the connection to work at all: shown, not switchable. */
  required?: boolean;
  /** What the permission allows: reading, acting (sending, booking, switching) or moving money. */
  level?: "read" | "act" | "money";
  /** The assistant asks you before it uses this permission. */
  asksFirst?: boolean;
}
export interface ConsentConnector {
  id: string;
  name: string;
  icon?: IconName;
  /** A logo instead of the icon. */
  logo?: ReactNode;
  /** What the assistant uses it for. */
  purpose?: ReactNode;
  scopes: ConsentScope[];
  lastUsed?: Date | string | number;
}
export interface ConsentListProps extends BaseProps {
  /** `"glass"`: translucent glass over a backdrop (`Ambient`, a photo, a map); `"solid"` opts out inside a glass `UIProvider`. */
  surface?: Surface;
  connectors: ConsentConnector[];
  onScopeChange?: (connectorId: string, scopeId: string, granted: boolean) => void;
  onRevoke?: (connectorId: string) => void;
  /** Accessible name (default "Data access"). */
  label?: string;
}

/* ── Life: money, insurance, deadlines, documents ── */
export interface BudgetCategory {
  id: string;
  label: string;
  icon?: IconName;
  tint?: Tint;
  spent: number;
  limit: number;
}
export interface BudgetListProps extends BaseProps {
  categories: BudgetCategory[];
  currency?: string;
  /** A category was picked (to show its transactions). */
  onSelect?: (id: string) => void;
  /** Accessible name (default "Budgets"). */
  label?: string;
}
export interface Subscription {
  id: string;
  name: string;
  icon?: IconName;
  /** A logo instead of the icon. */
  logo?: ReactNode;
  amount: number;
  period: "week" | "month" | "year";
  /** Next charge. */
  next?: Date | string | number;
  status?: "active" | "trial" | "cancelled";
  category?: string;
}
export interface SubscriptionListProps extends BaseProps {
  items: Subscription[];
  currency?: string;
  /** "Manage" on a subscription (cancel, change plan …). */
  onManage?: (id: string) => void;
  /** Hide the monthly and yearly totals. */
  totals?: boolean;
  /** Accessible name (default "Subscriptions"). */
  label?: string;
}
export interface NetWorthCardProps extends BaseProps {
  /** `"glass"`: translucent glass over a backdrop (`Ambient`, a photo, a map); `"solid"` opts out inside a glass `UIProvider`. */
  surface?: Surface;
  assets: { label: string; value: number; icon?: IconName }[];
  liabilities?: { label: string; value: number; icon?: IconName }[];
  /** Net worth over time, oldest first. */
  history?: number[];
  /** Change over `changeLabel` (e.g. +1,240 "since October"). */
  change?: number;
  changeLabel?: string;
  currency?: string;
  title?: string;
}
export interface DeadlineItem {
  id: string;
  title: string;
  /** What kind: "Contract", "ID card", "Tax" … */
  kind?: string;
  icon?: IconName;
  date: Date | string | number;
  amount?: number;
  done?: boolean;
  note?: string;
}
export interface DeadlineListProps extends BaseProps {
  items: DeadlineItem[];
  /** The day to count from (default: now). Set it for server rendering and stable output. */
  today?: Date | string | number;
  /** Days ahead that count as soon (default 14). */
  soon?: number;
  currency?: string;
  onDone?: (id: string) => void;
  /** Accessible name (default "Deadlines"). */
  label?: string;
}
export interface PolicyCardProps extends BaseProps {
  /** `"glass"`: translucent glass over a backdrop (`Ambient`, a photo, a map); `"solid"` opts out inside a glass `UIProvider`. */
  surface?: Surface;
  /** The kind of insurance: "Household contents", "Liability" … */
  type: string;
  insurer: string;
  icon?: IconName;
  tint?: Tint;
  policyNumber?: string;
  /** Show only the last four characters of the policy number. */
  maskNumber?: boolean;
  /** Sum insured: a number (money) or text ("unlimited"). */
  coverage?: number | ReactNode;
  premium?: { amount: number; period: "month" | "quarter" | "year" };
  deductible?: number;
  renews?: Date | string | number;
  status?: "active" | "pending" | "expiring" | "lapsed";
  currency?: string;
  /** Buttons at the foot (documents, report a claim …). */
  actions?: ReactNode;
}
export interface CoverageRow {
  id: string;
  risk: string;
  status: "covered" | "partial" | "none";
  note?: ReactNode;
  /** Which policy covers it. */
  policy?: string;
}
export interface CoverageMatrixProps extends BaseProps {
  rows: CoverageRow[];
  /** Accessible name and caption (default "Coverage"). */
  label?: string;
}
export interface ClaimStep {
  label: string;
  date?: Date | string | number;
  state: "done" | "current" | "todo" | "failed";
  note?: ReactNode;
}
export interface ClaimTimelineProps extends BaseProps {
  title: string;
  /** Reference and insurer under the title. */
  meta?: ReactNode;
  amount?: number;
  currency?: string;
  steps: ClaimStep[];
}
export interface LifeDocument {
  id: string;
  title: string;
  category?: string;
  icon?: IconName;
  holder?: string;
  expires?: Date | string | number;
  /** "PDF · 240 KB" */
  meta?: string;
}
export interface DocumentListProps extends BaseProps {
  documents: LifeDocument[];
  /** The day to count expiry from (default: now). */
  today?: Date | string | number;
  /** Days ahead that count as expiring soon (default 60). */
  soon?: number;
  onOpen?: (id: string) => void;
  /** Accessible name (default "Documents"). */
  label?: string;
}

/* ── Connectors: services an assistant reads from and acts in ── */
/** The state of a connected service. */
export type ServiceState = "connected" | "syncing" | "error" | "paused" | "off";
export interface ServiceMarkProps extends BaseProps {
  /** The service's name: the accessible name, and the monogram when there is no icon or logo. */
  name: string;
  /** A brand logo (`brandGmail` …) or a line icon. */
  icon?: IconName;
  /** Your own logo (an `<img>` or `<svg>`) instead of the icon. */
  logo?: ReactNode;
  /** Letters for the monogram (default: the initials of `name`). */
  monogram?: string;
  /** 24, 36 (default) or 48 px. */
  size?: "sm" | "md" | "lg";
  tint?: Tint | "plain";
  /** A dot in the corner with the state in words for screen readers. */
  status?: ServiceState;
  /** Hidden from screen readers when the name is written next to it. */
  decorative?: boolean;
}
export interface Connector {
  id: string;
  name: string;
  icon?: IconName;
  logo?: ReactNode;
  /** Letters shown when there is neither icon nor logo (default: the initials of `name`). */
  monogram?: string;
  tint?: Tint | "plain";
  /** The group it is listed under ("Health & fitness", "Money" …). */
  category: string;
  description?: ReactNode;
  /** `available` (default), `connected`, `error` (needs a reconnect) or `soon`. */
  state?: "available" | "connected" | "error" | "soon";
  /** A hint under the description: "Needs the iPhone app", "Import an export file". */
  note?: ReactNode;
  /** The connected account ("mara@gmail.com"). */
  account?: string;
}
export interface ConnectorGalleryProps extends BaseProps {
  connectors: Connector[];
  /** Order of the groups; categories not listed follow in the order they appear. */
  categories?: string[];
  onConnect?: (id: string) => void;
  /** Opens a connected (or failing) connector. */
  onOpen?: (id: string) => void;
  /** A search field and category chips above the grid (default true). */
  filters?: boolean;
  /** Accessible name (default "Connectors"). */
  label?: string;
}
export interface SyncStatusProps extends BaseProps {
  state: "synced" | "syncing" | "error" | "paused" | "never";
  /** The last successful sync. */
  last?: Date | string | number;
  /** The next planned sync. */
  next?: Date | string | number;
  /** "Now" for the relative times; pass it so server and client render the same. */
  now?: Date | string | number;
  /** What the last sync brought: `{ label: "emails", value: 1204 }`. */
  counts?: { label: string; value: number }[];
  /** Why the sync failed. */
  error?: ReactNode;
  onSync?: () => void;
  /** One line: state and time only. */
  compact?: boolean;
}
export interface AgentAction {
  id: string;
  /** The service the action used. */
  service?: { name: string; icon?: IconName; logo?: ReactNode };
  /** Which agent did it ("Assistant", "Money agent"). */
  agent?: string;
  /** What happened, in a sentence: "Moved the dentist to Friday, 10:00". */
  text: ReactNode;
  at: Date | string | number;
  /** `read` (looked something up), `act` (changed something) or `money`. */
  kind?: "read" | "act" | "money";
  /** `done` (default), `waiting` for your approval, `declined`, `undone` or `failed`. */
  state?: "done" | "waiting" | "declined" | "undone" | "failed";
  detail?: ReactNode;
}
export interface AgentActivityProps extends BaseProps {
  items: AgentAction[];
  /** "Now" for the day headings; pass it so server and client render the same. */
  now?: Date | string | number;
  /** Offers "Undo" on finished actions that changed something. */
  onUndo?: (id: string) => void;
  /** Opens an action that waits for your approval. */
  onReview?: (id: string) => void;
  /** Accessible name (default "Agent activity"). */
  label?: string;
}
export interface ConnectionItem {
  id: string;
  name: string;
  icon?: IconName;
  logo?: ReactNode;
  monogram?: string;
  tint?: Tint | "plain";
  /** The connected account ("mara@gmail.com", "Giro ••• 4410"). */
  account?: ReactNode;
  state: ServiceState;
  /** How fresh the data is, shown as a compact `SyncStatus`. */
  sync?: { state: SyncStatusProps["state"]; last?: Date | string | number };
}
export interface ConnectionListProps extends BaseProps {
  items: ConnectionItem[];
  /** "Now" for the relative times; pass it so server and client render the same. */
  now?: Date | string | number;
  onManage?: (id: string) => void;
  /** Shown instead of "Manage" on connections in the `error` state. */
  onReconnect?: (id: string) => void;
  /** Accessible name (default "Connections"). */
  label?: string;
}

/* ── Connected data: home, car, media, workouts, calls, bookings, golf, investments ── */
/** The service a value comes from, shown as a small mark. */
export interface ServiceRef {
  name: string;
  icon?: IconName;
  logo?: ReactNode;
}
export interface DeviceTileProps extends BaseProps {
  name: string;
  room?: string;
  icon?: IconName;
  /** The kind sets the default icon and which controls appear. */
  kind?: "switch" | "light" | "thermostat" | "vacuum" | "purifier" | "camera" | "lock" | "sensor";
  /** On or off; with `onToggle` a switch. */
  on?: boolean;
  onToggle?: (on: boolean) => void;
  /** The main reading: "21.5 °C", "Cleaning", "AQI 12". */
  value?: ReactNode;
  /** A line under the value: "Heating to 22 °C", "Kitchen · 18 m² left". */
  status?: ReactNode;
  /** Thermostat target in °C; with `onTarget` a − / + stepper (steps of `step`, default 0.5). */
  target?: number;
  onTarget?: (value: number) => void;
  step?: number;
  /** Battery in percent (vacuums, sensors, locks). */
  battery?: number;
  /** Quick actions: "Start", "Dock", "Boost". */
  actions?: { label: string; icon?: IconName; onClick?: () => void }[];
  /** The device does not answer. */
  offline?: boolean;
  service?: ServiceRef;
}
export interface VehicleCardProps extends BaseProps {
  name: string;
  model?: string;
  /** Battery (or tank) in percent. */
  battery: number;
  /** Range in km. */
  range?: number;
  /** The charge limit in percent, marked on the bar. */
  limit?: number;
  charging?: "charging" | "complete" | "plugged" | "unplugged";
  /** Charging power in kW while charging. */
  power?: number;
  /** When charging reaches the limit. */
  until?: Date | string | number;
  locked?: boolean;
  /** Inside temperature in °C. */
  inside?: number;
  climateOn?: boolean;
  location?: ReactNode;
  onLock?: (locked: boolean) => void;
  onClimate?: (on: boolean) => void;
  service?: ServiceRef;
}
export interface NowPlayingProps extends BaseProps {
  title: string;
  artist?: string;
  album?: string;
  /** Cover art: an `<img>`. */
  art?: ReactNode;
  /** Position and length in seconds. */
  position?: number;
  duration?: number;
  playing?: boolean;
  /** Where it plays: "Living room speaker". */
  device?: string;
  onPlayPause?: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  service?: ServiceRef;
}
export interface WorkoutCardProps extends BaseProps {
  /** "Run", "Ride", "Strength", "Golf" … */
  type: string;
  icon?: IconName;
  date: Date | string | number;
  /** Minutes. */
  duration: number;
  /** Kilometres. */
  distance?: number;
  calories?: number;
  /** Average heart rate in bpm. */
  heartRate?: number;
  /** Minutes in heart-rate zones 1–5. */
  zones?: number[];
  service?: ServiceRef;
}
export interface CallItem {
  id: string;
  name: string;
  number?: string;
  direction: "incoming" | "outgoing" | "missed";
  at: Date | string | number;
  /** Seconds. */
  duration?: number;
  /** What the call was about (an assistant's summary). */
  summary?: ReactNode;
}
export interface CallLogProps extends BaseProps {
  calls: CallItem[];
  /** "Now" for the day headings. */
  now?: Date | string | number;
  onCall?: (id: string) => void;
  onOpen?: (id: string) => void;
  /** Accessible name (default "Calls"). */
  label?: string;
}
export interface ReservationCardProps extends BaseProps {
  kind: "stay" | "flight" | "train" | "ride" | "order" | "event";
  title: string;
  /** "Hotel Atlantic · 2 nights", "LH 2024 · Seat 14A". */
  subtitle?: ReactNode;
  start: Date | string | number;
  end?: Date | string | number;
  /** Where: an address, airport codes, a restaurant. */
  place?: ReactNode;
  /** Booking or order number. */
  code?: string;
  status?: "confirmed" | "pending" | "cancelled" | "delayed" | "onTheWay" | "delivered";
  /** Extra words for the status: "+25 min", "Arrives 19:40". */
  statusText?: string;
  service?: ServiceRef;
  actions?: ReactNode;
}
export interface GolfHole {
  par: number;
  strokes?: number;
  putts?: number;
}
export interface ScorecardProps extends BaseProps {
  course: string;
  date?: Date | string | number;
  /** 9 or 18 holes. */
  holes: GolfHole[];
  /** Tee and course rating: "Yellow · CR 71.2 / SR 128". */
  tee?: string;
  service?: ServiceRef;
}
export interface Holding {
  id: string;
  name: string;
  /** Ticker or ISIN. */
  symbol?: string;
  value: number;
  /** Change in percent over `period`. */
  change?: number;
  /** Share of the portfolio in percent. */
  weight?: number;
}
export interface HoldingsListProps extends BaseProps {
  holdings: Holding[];
  currency?: string;
  /** The period of `change` ("today", "1 year"). */
  period?: string;
  onSelect?: (id: string) => void;
  /** Accessible name (default "Holdings"). */
  label?: string;
}

/* ── CRM: records, fields, timeline, pipeline, tasks, scoring, merging, import ── */
export interface RecordHeaderProps extends BaseProps {
  /** Sets the default picture: a person's initials, a company's monogram, a deal or matter icon. */
  kind?: "person" | "company" | "deal" | "matter";
  title: string;
  /** "Head of Operations at Nordhafen", "Matter 2026/0412". */
  subtitle?: ReactNode;
  /** Your own picture (a photo, a logo); default from `kind`. */
  avatar?: ReactNode;
  icon?: IconName;
  /** The stage or status as a badge. */
  status?: { label: string; tone?: Tone };
  tags?: string[];
  /** Who looks after the record. */
  owner?: string;
  /** Key facts in a row: value, phone, close date … */
  facts?: { label: string; value: ReactNode }[];
  /** Quick actions: Call, Email, Meeting, Note … The first `primary` one is the main button. */
  actions?: { label: string; icon?: IconName; onClick?: () => void; primary?: boolean }[];
  /** More actions on the right (a menu button). */
  menu?: ReactNode;
  surface?: Surface;
}
export interface PropertyField {
  id: string;
  label: string;
  value: string | number | string[] | Date | null | undefined;
  /** How the value is shown and edited (default `text`). */
  type?:
    | "text"
    | "email"
    | "phone"
    | "url"
    | "number"
    | "money"
    | "percent"
    | "date"
    | "select"
    | "tags"
    | "person";
  /** Choices for `select`. */
  options?: string[];
  currency?: string;
  readOnly?: boolean;
  /** Shown under the label. */
  hint?: string;
}
export interface PropertyListProps extends BaseProps {
  fields: PropertyField[];
  /** Makes every field that is not `readOnly` editable in place. Values arrive as strings (tags comma-separated). */
  onChange?: (id: string, value: string) => void;
  /** Accessible name (default "Details"). */
  label?: string;
}
export type RecordEntryType =
  "email" | "call" | "meeting" | "note" | "task" | "stage" | "document" | "system";
export interface RecordEntry {
  id: string;
  type: RecordEntryType;
  title: ReactNode;
  body?: ReactNode;
  at: Date | string | number;
  /** Who did it. */
  actor?: string;
  /** Extra words for the meta line: "12 min", "Outbound", "Proposal.pdf". */
  meta?: string;
  pinned?: boolean;
}
export interface RecordTimelineProps extends BaseProps {
  entries: RecordEntry[];
  /** "Now" for the day headings; pass it so server and client render the same. */
  now?: Date | string | number;
  /** Chips that filter by type (default true). */
  filters?: boolean;
  /** Adds the composer for a note, a logged call or a task. */
  onAdd?: (type: "note" | "call" | "task", text: string) => void;
  /** Accessible name (default "Activity"). */
  label?: string;
}
export interface Deal {
  id: string;
  title: string;
  company?: string;
  value: number;
  currency?: string;
  /** Win probability in percent. */
  probability?: number;
  closeDate?: Date | string | number;
  owner?: string;
  /** Days the deal has been in its current stage. */
  daysInStage?: number;
  /** The next step: "Send proposal". */
  next?: string;
}
export interface DealCardProps extends BaseProps {
  deal: Deal;
  /** Days in stage after which the deal is marked as stale (default 14). */
  staleAfter?: number;
  onOpen?: (id: string) => void;
  /** Stages offered in the card's "Move to" menu. */
  stages?: { id: string; label: string }[];
  onMove?: (id: string, stageId: string) => void;
  surface?: Surface;
}
export interface PipelineStage {
  id: string;
  label: string;
  /** Default probability of deals in this stage, for the weighted value. */
  probability?: number;
  deals: Deal[];
}
export interface PipelineProps extends BaseProps {
  stages: PipelineStage[];
  currency?: string;
  staleAfter?: number;
  onOpen?: (id: string) => void;
  /** Moving a deal: by drag and drop, or from the card's "Move to" menu with the keyboard. */
  onMove?: (dealId: string, stageId: string) => void;
  /** Accessible name (default "Pipeline"). */
  label?: string;
}
export interface CrmTask {
  id: string;
  title: string;
  due?: Date | string | number;
  done?: boolean;
  assignee?: string;
  priority?: "high" | "normal" | "low";
  /** The record it belongs to: "Deal · Nordhafen renewal". */
  related?: string;
}
export interface TaskListProps extends BaseProps {
  tasks: CrmTask[];
  /** The day that counts as today; pass it so server and client render the same. */
  today?: Date | string | number;
  onToggle?: (id: string, done: boolean) => void;
  onOpen?: (id: string) => void;
  /** Groups: overdue, today, upcoming, no date, done (default true). */
  grouped?: boolean;
  /** Accessible name (default "Tasks"). */
  label?: string;
}
export interface LeadScoreProps extends BaseProps {
  /** 0–100. */
  score: number;
  /** What raised or lowered the score: `{ text: "Opened 3 emails", points: 12 }`. */
  reasons?: { text: string; points: number }[];
  /** Score from which a lead counts as hot (default 70) and warm (default 40). */
  hot?: number;
  warm?: number;
}
export interface MergeRecordsProps extends BaseProps {
  /** Two (or more) records that are the same thing. */
  records: { id: string; title: string; subtitle?: string; values: Record<string, ReactNode> }[];
  fields: { id: string; label: string }[];
  /** Which record's value to keep per field (default: the first record's, or the first that has one). */
  value?: Record<string, string>;
  onChange?: (value: Record<string, string>) => void;
  onMerge?: (value: Record<string, string>) => void;
}
export interface ImportMapperProps extends BaseProps {
  /** The file's columns with a few sample values. */
  columns: { name: string; samples: string[] }[];
  /** The fields records can take. */
  fields: { id: string; label: string; required?: boolean }[];
  /** Column → field id ("" to skip). */
  mapping: Record<string, string>;
  onChange?: (mapping: Record<string, string>) => void;
  /** Rows in the file. */
  rows?: number;
  /** Problems found in the rows. */
  problems?: { row: number; message: string }[];
}

// ── Sales and agency: quotes, signatures, sequences, forecast, calls, booking, time, Gantt ──

/** One line of a quote. Money is per unit; `discount` is in percent. */
export interface QuoteLine {
  id: string;
  name: string;
  description?: string;
  quantity: number;
  /** "h", "month", "seat" … shown after the quantity. */
  unit?: string;
  unitPrice: number;
  /** Line discount in percent. */
  discount?: number;
  /** An optional extra the customer can tick on or off. */
  optional?: boolean;
  /** For optional lines: ticked on (counts towards the total). */
  selected?: boolean;
}
export interface QuoteBuilderProps extends BaseProps {
  lines: QuoteLine[];
  /** Makes quantity, price and discount editable and optional lines tickable. */
  onChange?: (lines: QuoteLine[]) => void;
  /** Shows "Add line". */
  onAdd?: () => void;
  /** Shows a remove button per line. */
  onRemove?: (id: string) => void;
  currency?: string;
  /** VAT or sales tax in percent (e.g. 19); no tax row when unset. */
  taxRate?: number;
  /** Accessible name (default "Quote"). */
  label?: string;
}

export type SignerState = "waiting" | "sent" | "viewed" | "signed" | "declined";
export interface Signer {
  id: string;
  name: string;
  email?: string;
  /** "Client", "Agency", "Witness". */
  role?: string;
  state: SignerState;
  /** When the state was reached. */
  at?: Date | string | number;
}
export interface SignatureStatusProps extends BaseProps {
  /** The document out for signature. */
  document: string;
  signers: Signer[];
  /** Signers sign one after the other (numbers them). */
  ordered?: boolean;
  expiresAt?: Date | string | number;
  /** Shows "Remind" for signers who have it but have not signed. */
  onRemind?: (id: string) => void;
  /** Shows "Void" to withdraw the document. */
  onVoid?: () => void;
}

export type SequenceStepType = "email" | "call" | "linkedin" | "task" | "wait";
export interface SequenceStep {
  id: string;
  type: SequenceStepType;
  /** Day of the sequence the step runs on (1 = the day someone is enrolled). */
  day: number;
  title: string;
  detail?: string;
  /** Counts so far; open and reply rates are worked out from `sent`. */
  stats?: { sent?: number; opened?: number; replied?: number };
}
export interface SequenceStepsProps extends BaseProps {
  steps: SequenceStep[];
  /** Makes each step a button. */
  onSelect?: (id: string) => void;
  selected?: string;
  /** Accessible name (default "Sequence"). */
  label?: string;
}

export interface ForecastRow {
  id: string;
  /** A rep, a team or a month. */
  name: string;
  /** Show an avatar with the name's initials. */
  avatar?: boolean;
  quota: number;
  /** Closed won. */
  won: number;
  /** Expected to close, on top of won. */
  commit: number;
  /** Could close, on top of commit. */
  bestCase: number;
}
export interface ForecastProps extends BaseProps {
  rows: ForecastRow[];
  currency?: string;
  /** Adds a total row (default when there is more than one row). */
  total?: boolean;
  /** Accessible name (default "Forecast"). */
  label?: string;
}

export interface CallPanelProps extends BaseProps {
  name: string;
  /** "Head of Operations · Nordhafen". */
  subtitle?: ReactNode;
  number?: string;
  state: "ringing" | "active" | "hold" | "ended";
  /** When the call was answered; the timer counts from here. */
  startedAt?: Date | string | number;
  /** Fixed "now" for the timer (server rendering, screenshots); ticks every second when unset. */
  now?: Date | string | number;
  muted?: boolean;
  recording?: boolean;
  onAnswer?: () => void;
  onMute?: (muted: boolean) => void;
  onHold?: (hold: boolean) => void;
  onRecord?: (recording: boolean) => void;
  onEnd?: () => void;
  /** Shows a notes field. */
  notes?: string;
  onNotes?: (text: string) => void;
  /** Shows an outcome picker ("Connected", "Voicemail" …). */
  outcomes?: string[];
  outcome?: string;
  onOutcome?: (outcome: string) => void;
}

export interface BookingDay {
  date: Date | string | number;
  /** Free start times, "09:30". */
  slots: string[];
}
export interface BookingSlotsProps extends BaseProps {
  days: BookingDay[];
  value?: { date: Date | string | number; time: string } | null;
  onChange?: (value: { date: Date | string | number; time: string }) => void;
  /** Shows "Confirm" once a time is picked. */
  onConfirm?: (value: { date: Date | string | number; time: string }) => void;
  /** Minutes. */
  duration?: number;
  /** Shown under the times, "Europe/Berlin". */
  timeZone?: string;
  title?: string;
  host?: string;
}

export interface TimeEntry {
  id: string;
  project: string;
  task?: string;
  minutes: number;
  billable?: boolean;
}
export interface TimeTrackerProps extends BaseProps {
  running?: boolean;
  startedAt?: Date | string | number;
  /** Fixed "now" for the timer; ticks every second when unset. */
  now?: Date | string | number;
  task?: string;
  onTask?: (task: string) => void;
  project?: string;
  projects?: string[];
  onProject?: (project: string) => void;
  billable?: boolean;
  onBillable?: (billable: boolean) => void;
  onStart?: () => void;
  onStop?: () => void;
  /** Today's entries under the timer, with their total. */
  entries?: TimeEntry[];
}

export interface TimesheetRow {
  id: string;
  project: string;
  task?: string;
  tint?: Tint;
  /** Hours per day, Monday first (7 values). */
  hours: number[];
  billable?: boolean;
}
export interface TimesheetProps extends BaseProps {
  rows: TimesheetRow[];
  /** The Monday of the week. */
  weekStart: Date | string | number;
  /** Makes each cell an input. */
  onChange?: (rowId: string, day: number, hours: number) => void;
  /** Hours a day should reach; day totals below it are marked. */
  target?: number;
  /** Accessible name (default "Timesheet"). */
  label?: string;
}

export interface GanttTask {
  id: string;
  name: string;
  start: Date | string | number;
  /** Last day (inclusive); a milestone uses `start` only. */
  end?: Date | string | number;
  /** 0–100. */
  progress?: number;
  tint?: Tint;
  milestone?: boolean;
  owner?: string;
}
export interface GanttProps extends BaseProps {
  tasks: GanttTask[];
  /** First and last day shown (default: the tasks' range). */
  from?: Date | string | number;
  to?: Date | string | number;
  /** Draws the today line. */
  today?: Date | string | number;
  /** Makes each task a button. */
  onOpen?: (id: string) => void;
  /** Accessible name (default "Timeline"). */
  label?: string;
}

// ── Industry CRM: buyer matching and viewings (real estate), conflict checks (law firms) ──

export interface MatchCriterion {
  /** "3+ rooms", "Budget €650,000", "Balcony". */
  label: string;
  met: boolean;
}
export interface Match {
  id: string;
  /** A buyer, a tenant, or a property when matching the other way round. */
  name: string;
  subtitle?: ReactNode;
  /** Show an avatar with the name's initials. */
  avatar?: boolean;
  /** 0–100. */
  score: number;
  criteria?: MatchCriterion[];
}
export interface MatchListProps extends BaseProps {
  matches: Match[];
  /** Makes the name a button. */
  onOpen?: (id: string) => void;
  /** Shows the contact action per match ("Send exposé"). */
  onContact?: (id: string) => void;
  /** Text of the contact action (default "Contact"). */
  contactLabel?: string;
  /** Accessible name (default "Matches"). */
  label?: string;
}

export type ViewingState = "requested" | "confirmed" | "done" | "cancelled" | "noshow";
export interface Viewing {
  id: string;
  at: Date | string | number;
  /** Who views: "Familie Kaya", "Jonas and Pia Stein". */
  name: string;
  subtitle?: ReactNode;
  state: ViewingState;
  /** People coming. */
  attendees?: number;
  /** After the viewing: 1–5 and a note. */
  feedback?: { rating: number; note?: string };
}
export interface ViewingListProps extends BaseProps {
  viewings: Viewing[];
  /** Shows "Confirm" on requested viewings. */
  onConfirm?: (id: string) => void;
  /** Shows "Add feedback" on done viewings without feedback. */
  onFeedback?: (id: string) => void;
  /** Accessible name (default "Viewings"). */
  label?: string;
}

export type ConflictLevel = "possible" | "conflict";
export interface ConflictHit {
  id: string;
  /** The name found in your records. */
  party: string;
  /** "Opposing party", "Former client", "Managing director of the client". */
  role: string;
  /** The matter it was found in, "2024/118 Elbe Logistik ./. Hartmann". */
  matter?: string;
  level: ConflictLevel;
  /** Why it matched: "Same name", "Same company register number". */
  reason?: string;
}
export interface ConflictCheckProps extends BaseProps {
  /** The names to check: client, opposing party, related people and companies. */
  parties: string[];
  /** Makes the parties editable. */
  onParties?: (parties: string[]) => void;
  hits: ConflictHit[];
  /** When the check last ran; no result is shown before. */
  checkedAt?: Date | string | number;
  /** Shows "Run check". */
  onCheck?: () => void;
  /** Shows "Clear to proceed" and "Decline matter". */
  onDecide?: (decision: "cleared" | "declined") => void;
  decision?: "cleared" | "declined";
}

/** What a reader can choose about the look of an app (see `AppearanceMenu`). */
export interface Appearance {
  /** Only matters when both kits are loaded (`themes.css`). */
  kit?: Kit;
  theme: Theme;
  /** `"auto"`: the kit's own density (Halo comfortable, Pro compact). */
  density: Density | "auto";
  surface: Surface;
  motion: Motion;
  /**
   * Brand colour: a key of `THEME_PRESETS` (`"blue"`, `"violet"` …) or a hex colour (`"#0f766e"`)
   * that goes through `brandTheme`. Unset: the kit's own primary.
   */
  brand?: string;
}
export type AppearanceRow = "kit" | "theme" | "brand" | "density" | "motion" | "surface";
/** A row of the app's own in the `AppearanceMenu` (e.g. a layout choice), drawn like the kit's rows. */
export interface AppearanceExtraRow {
  /** Stable key; put it into `rows` to place the row there (otherwise it comes after the kit's rows). */
  id: string;
  /** The row's label, as the kit's rows have ("Theme", "Density" …). */
  label: string;
  /** The control: a `Segmented`, a `Switch`, a `Select` … */
  node: ReactNode;
}
export interface AppearanceMenuProps extends BaseProps {
  /** The current look; without it the menu reads and writes the nearest `AppearanceProvider`. */
  value?: Appearance;
  onChange?: (patch: Partial<Appearance>) => void;
  /** Kits to choose from; with two or more the menu shows the Style row. */
  kits?: Kit[];
  /**
   * The rows to show (default: style when there are kits, theme, colour, density, motion and
   * glass). Leave `"brand"` out for an app with a fixed brand colour. Ids of `extraRows` place
   * those rows among the kit's.
   */
  rows?: (AppearanceRow | (string & {}))[];
  /**
   * Rows of the app's own, drawn like the kit's (label above the control). They follow the kit's
   * rows unless their id is listed in `rows`.
   */
  extraRows?: AppearanceExtraRow[];
  /**
   * While the reader hovers a choice (or drags the custom colour), before it is picked; `null` when
   * the pointer leaves. Without it the menu previews through the nearest `AppearanceProvider`.
   */
  onPreview?: (patch: Partial<Appearance> | null) => void;
  /** On phones the menu opens as a bottom sheet (default true). */
  sheet?: boolean;
  /** Under the title, e.g. "Saved for your account" (default "Saved on this device"). */
  hint?: ReactNode;
  /** Which edge of the trigger the menu lines up with (default `end`, for the top bar's end). */
  align?: "start" | "end";
  /** Opens below the trigger (default) or above it. */
  side?: "top" | "bottom";
  /** Controls whether the menu is open (e.g. to show it open in a tour). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}
export interface SearchTriggerProps extends BaseProps {
  /** The text in the field (default "Search"). */
  placeholder?: string;
  /** Accessible name instead of the visible text (keep the visible text in it). */
  label?: string;
  /** The key hint, e.g. "⌘K" (hidden on touch screens). */
  shortcut?: string;
  /** ⌘/Ctrl + the hint's last key opens it too, except while typing in a field. */
  bindShortcut?: boolean;
  /** Opens your search, e.g. a `CommandPalette`. */
  onClick?: () => void;
}

/* ── Shared pieces (common.tsx) ── */
export interface BulkActionBarAction {
  /** Stable key (default the label). */
  id?: string;
  label: string;
  icon?: IconName;
  /** Draws the action in the danger colour (delete, cancel …). */
  danger?: boolean;
  disabled?: boolean;
  onClick: () => void;
}
export interface BulkActionBarProps extends BaseProps {
  /** How many items are selected; the bar hides at 0 (unless `keepOpen`). */
  count: number;
  actions?: BulkActionBarAction[];
  /** Shows "Clear" and is called by it. */
  onClear?: () => void;
  /** Accessible name of the toolbar (default "Bulk actions"). */
  label?: string;
  /** Stays visible with 0 selected (e.g. while an exit animation runs in your list). */
  keepOpen?: boolean;
  /**
   * Default: the bar floats, sticky at the bottom of its scroll area (as in DataTable). `false`
   * keeps it in the flow, e.g. at the top of a mail list.
   */
  floating?: boolean;
  /** More controls after the actions (a menu, a select). */
  children?: ReactNode;
}
export interface DaySeparatorProps extends BaseProps {
  /** The day: shows "Today", "Yesterday" or the weekday and date in the provider's locale. */
  date?: Date | string | number;
  /** Text instead of the date (e.g. "New messages"). */
  label?: string;
  /** "accent" for the "new messages" line (the signal colour). */
  tone?: "neutral" | "accent";
  /** What counts as today (default now), for stable tests and server rendering. */
  now?: Date | string | number;
}
export interface HighlightProps extends BaseProps {
  text: string;
  /** Search input: each word is marked (or the whole input with `exact`). */
  query?: string;
  /** The terms to mark, instead of `query`. */
  terms?: string[];
  /** Marks `query` as one phrase instead of word by word. */
  exact?: boolean;
}

/* ── Coordination (coordination.tsx) ── */
export interface AgentNetworkNode {
  id: string;
  name: string;
  /** Project or team, shown under the name. */
  project?: string;
  role?: string;
  /** State in the kit's vocabulary: idle, running (working), signal (waiting for approval), warn, danger (error), ok. */
  status?: Status;
  /** Word for the status instead of the built-in one. */
  statusLabel?: string;
  /** Open approvals: a beacon with the count on the node. */
  approvals?: number;
  tint?: Tint;
  icon?: IconName;
  /** A person instead of an agent mark: the photo URL, or "" for initials. */
  avatar?: string;
  /** Short text in the details card (current task, last run …). */
  detail?: ReactNode;
  /** The agent's page, linked from the details card. */
  href?: string;
  children?: AgentNetworkNode[];
  /**
   * A lead starts folded: its agents are hidden and the lead shows how many (uncontrolled; see
   * `AgentNetworkProps.collapsed` to control it).
   */
  collapsed?: boolean;
}
export interface AgentNetworkHandoff {
  /** Unique per handoff: each new id sends one packet. */
  id: string;
  from: string;
  to: string;
  /** What is handed over, shown on the packet. */
  label?: string;
}
export interface AgentNetworkProps extends BaseProps {
  /** The orchestrator, with its leads and their agents as children. */
  root: AgentNetworkNode;
  /** Handoffs from your event stream; each new id animates a packet from `from` to `to`. */
  handoffs?: AgentNetworkHandoff[];
  /** Also animates the handoffs present at mount (default: only later ones). */
  animateInitial?: boolean;
  /** "auto" (default): the graph, or a list when narrower than 560px. */
  layout?: "auto" | "graph" | "list";
  /** Height of the graph viewport (default 440). */
  height?: number;
  /** Selected node id (controlled); `null` for none. */
  selected?: string | null;
  defaultSelected?: string | null;
  onSelect?: (node: AgentNetworkNode | null) => void;
  /** More content for the details card of the selected node. */
  renderDetails?: (node: AgentNetworkNode) => ReactNode;
  /** Text of the details card's link (default "Open"). */
  openLabel?: string;
  /** Accessible name of the graph (default "Agent network"). */
  label?: string;
  linkAs?: ElementType;
  /**
   * Ids of the folded leads (controlled, with `onCollapsedChange`). A folded lead hides its agents
   * in graph and list and shows their number; handoffs to a hidden agent travel to its lead.
   */
  collapsed?: string[];
  /** Every lead (each node below the root with children) starts folded, unless it says otherwise. */
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: string[]) => void;
  /**
   * The smallest zoom, also for "Fit to view" (default 0.3). Set e.g. 0.7 to keep names readable
   * in a large network: what does not fit is panned to (drag, scroll, or focus a node) instead.
   */
  minZoom?: number;
}
export interface CoordinationEvent {
  id: string;
  kind: "handoff" | "run" | "approval" | "message" | "error" | "done";
  /** Who passed it on or started it. */
  from?: string;
  /** Who received it. */
  to?: string;
  text?: ReactNode;
  time: Date | string | number;
  icon?: IconName;
  href?: string;
}
export interface CoordinationTickerProps extends BaseProps {
  /** Newest first. */
  items: CoordinationEvent[];
  /** Shows at most this many. */
  max?: number;
  /** Announces new lines to screen readers (default true). */
  live?: boolean;
  /** Reference time for "2 min ago" (default now). */
  now?: Date | string | number;
  emptyText?: string;
  label?: string;
  linkAs?: ElementType;
}

/* ── App frame (frame.tsx) ── */
export interface NotificationCenterProps
  extends Omit<NotificationListProps, "style" | "className">, BaseProps {
  /** Unread count on the bell (default: the unread items). */
  unread?: number;
  /** Whether the list is open (controlled). */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Which edge of the bell the panel lines up with (default `end`). */
  align?: "start" | "end";
  /** Opens below the bell (default) or above it. */
  side?: "top" | "bottom";
  /** On phones the list opens as a bottom sheet (default true). */
  sheet?: boolean;
}
export type StepState = "done" | "current" | "upcoming" | "error";
export interface StepperStep {
  id?: string;
  label: string;
  /** A second line under the label (desktop). */
  description?: string;
  /** Overrides the state `current` gives the step (e.g. `"error"`). */
  state?: StepState;
}
export interface StepperProps extends BaseProps {
  steps: StepperStep[];
  /** Index of the current step: earlier steps are done, later ones upcoming. */
  current?: number;
  /** Makes done steps (and error steps) buttons that go back to them. */
  onStepClick?: (index: number) => void;
  /** Accessible name of the steps (default "Steps"). */
  label?: string;
  /**
   * `auto` (default): the row of steps on wide screens, "Step 2 of 5" with a progress bar on
   * phones. `compact` always shows the short form.
   */
  variant?: "auto" | "compact";
}
export interface InputGroupProps extends Omit<TextFieldProps, "suffix" | "icon" | "action"> {
  /**
   * Before the input: text ("https://", "€") is read with the field; an `Icon`, a `Select` or a
   * `Button` sits in the group as it is.
   */
  start?: ReactNode;
  /** After the input: text ("@acme.com", "kg"), an icon or a control (copy, unit select …). */
  end?: ReactNode;
  /** Your own control instead of the built-in input (it should carry `className="tf-input"`). */
  children?: ReactNode;
}

/* ── Approval previews (approval-previews.tsx) ── */
/** One line of a line diff: `+` added, `-` removed, ` ` unchanged. */
export interface DiffLine {
  op: "+" | "-" | " ";
  text: string;
}
export interface LineDiffProps extends BaseProps {
  /** Compare two texts … */
  before?: string;
  after?: string;
  /** … or pass the lines yourself. */
  lines?: DiffLine[];
  /** Unchanged lines kept around each change; longer runs fold into "…" (default 3; `Infinity` keeps all). */
  context?: number;
  /** Accessible name (default "Line changes"). */
  label?: string;
}
export interface ChangeField {
  /** Stable key, rendered as `data-field` on the row (for your app and tests). */
  id?: string;
  label: ReactNode;
  /** `null` or omitted: the field is empty before (created) or after (deleted). */
  before?: string | null;
  after?: string | null;
  /** Monospace values (records, ids, commands). */
  mono?: boolean;
}
export interface ChangePreviewProps extends BaseProps {
  /** What changes, in one line ("Update TXT record ops-test · example.com"). */
  title?: ReactNode;
  /** Context above the table: provider, account, region, target. */
  facts?: KeyValueItem[];
  fields: ChangeField[];
  /** Heading of the first column (default "Field"). */
  fieldHeading?: string;
  /** Only the changed rows. */
  onlyChanged?: boolean;
  /** A line diff below the table (config files, long texts), folded around the changes. */
  diff?: { before: string; after: string; context?: number };
  /** Worded by you; shown as warnings under the change. */
  warnings?: ReactNode[];
  /** Accessible name of the table (default the `title` when it is a string). */
  label?: string;
}
export type CommandRisk = "read" | "change" | "critical";
export interface CommandPreviewProps extends BaseProps {
  /** What runs, in one line ("Restart the web service on app-1"). */
  title?: ReactNode;
  /** The command exactly as it runs. */
  command: string;
  /** The same command word by word, when it runs without a shell (argv). */
  argv?: string[];
  server: ReactNode;
  /** Host, user and port ("deploy@203.0.113.7:22"). */
  host?: string;
  risk?: CommandRisk;
  /** Seconds until it is stopped. */
  timeout?: number;
  /** What was read before asking (status, a log excerpt), verbatim. */
  stateBefore?: string;
  /** When `stateBefore` was read ("09:41"). */
  stateAt?: ReactNode;
  /** More facts: host key, whitelist entry, parameters. */
  facts?: KeyValueItem[];
  warnings?: ReactNode[];
}
export interface MessagePreviewContext {
  /** `in`: from the customer, `out`: from you. */
  from: "in" | "out";
  /** Who wrote it (default "Customer" / "You"). */
  author?: string;
  at?: Date | string | number;
  text: string;
}
export interface MessagePreviewProps extends BaseProps {
  /** One line: "Reply to Erika M. on WhatsApp". */
  title?: ReactNode;
  /** The channel's name ("WhatsApp", "Instagram", "SMS"). */
  channel: string;
  /** The channel's icon (default `send`); register brand icons to show the logo. */
  channelIcon?: IconName;
  /** Already masked, or pass it through `maskRecipient`. */
  recipient?: string;
  /** The account it is sent from. */
  sender?: string;
  /** Messaging windows (e.g. 24 hours after the customer's last message). */
  window?: { state: "open" | "closing" | "closed"; until?: Date | string | number };
  /** The last messages, oldest first. */
  context?: MessagePreviewContext[];
  /** Exactly what goes out. */
  text?: string;
  /** A pre-approved template instead of free text. */
  template?: { name: string; category?: string; language?: string; params?: string[] };
  /**
   * The image or video of a post: `src` is a URL; `node` is your own element instead (a player,
   * an image from your media pipeline).
   */
  media?: {
    kind: "image" | "video";
    src?: string;
    alt?: string;
    poster?: string;
    node?: ReactNode;
  };
  warnings?: ReactNode[];
  facts?: KeyValueItem[];
}
export interface CampaignContact {
  name: string;
  /** Already masked ("…5678"). */
  phone?: string;
  source?: string;
}
export interface CampaignPreviewProps extends BaseProps {
  title?: ReactNode;
  contacts: CampaignContact[];
  /** All contacts when `contacts` shows only the first ones. */
  total?: number;
  /** The first sentence the caller says. */
  opening: string;
  /** The whole script (folded). */
  script?: string;
  /** Worded by you ("Mon–Fri, 9:00–17:00"). */
  hours?: ReactNode;
  budget?: { minutes?: number; amount?: number; currency?: string };
  /** The calendar appointments are booked into. */
  calendar?: ReactNode;
  facts?: KeyValueItem[];
  warnings?: ReactNode[];
}
export interface DocumentPreviewProps extends BaseProps {
  /** The document's name. */
  title: ReactNode;
  /** Text documents: a line diff of `before` and `after` … */
  before?: string;
  after?: string;
  /** … or the lines of a diff you already have. */
  lines?: DiffLine[];
  /** Accessible name of the cells table (default the `title` when it is a string). */
  label?: string;
  /** Spreadsheets: the cells that change. */
  cells?: { cell: string; before?: string | null; after?: string | null }[];
  /** The sheet range ("Budget!B4:D9"). */
  range?: string;
  /** Opens the document (new tab, or `linkAs`). */
  href?: string;
  linkAs?: ElementType;
  context?: number;
  warnings?: ReactNode[];
}
export interface EventPreviewGuest {
  name?: string;
  email: string;
  status?: "accepted" | "declined" | "tentative" | "open";
}
export interface EventPreviewProps extends BaseProps {
  title: ReactNode;
  start: Date | string | number;
  end?: Date | string | number;
  allDay?: boolean;
  /** IANA time zone for the times (default the browser's). */
  timeZone?: string;
  location?: ReactNode;
  calendar?: ReactNode;
  guests?: EventPreviewGuest[];
  /** Events at the same time. */
  conflicts?: { title: string; start: Date | string | number; end?: Date | string | number }[];
  /** The invitation or description text. */
  text?: string;
  /** More facts after when, place and calendar (organizer, video link, reminder). */
  facts?: KeyValueItem[];
  warnings?: ReactNode[];
}
export interface MoneyBooking {
  id: string | number;
  date?: ReactNode;
  text: ReactNode;
  account?: ReactNode;
  /** The gross amount of the booking. */
  amount: number;
  /** Net and tax: with either on any booking the table shows Net and Tax columns, summed too. */
  net?: number;
  tax?: number;
  /** A line under the text: category, project, cost centre. */
  meta?: ReactNode;
}
export interface MoneyPreviewProps extends BaseProps {
  title?: ReactNode;
  /** In the currency's units (12.5 = €12.50); negative for money going out of a booking. */
  amount: number;
  /** ISO code (default EUR). */
  currency?: string;
  /** Already masked ("DE89 …3000", "…4242"). */
  recipient?: string;
  reference?: ReactNode;
  account?: ReactNode;
  /** The bookings this writes, with their sum below. */
  bookings?: MoneyBooking[];
  /** A refund: the payment it goes back to. */
  refund?: { payment: ReactNode; paidAt?: ReactNode; original?: number };
  /** Shows "Needs a fresh passkey" (default true). */
  stepUp?: boolean;
  facts?: KeyValueItem[];
  warnings?: ReactNode[];
  /** Accessible name of the bookings table (default the `title` when it is a string, else "Bookings"). */
  label?: string;
}

/* ── Infrastructure (infra.tsx) ── */
export interface WhitelistParam {
  name: string;
  /** What values pass: a pattern or a short description ("[a-z0-9-]+"). */
  pattern?: string;
  /** Or the fixed values that pass. */
  values?: string[];
}
export interface WhitelistCommand {
  id: string;
  /** The command with its parameters in braces: "systemctl restart {service}". */
  template: string;
  description?: ReactNode;
  params?: WhitelistParam[];
  risk: CommandRisk;
  /** Needs an approval before it runs (default: unless the risk is `read`). */
  approval?: boolean;
}
export interface WhitelistServer {
  id: string;
  name: ReactNode;
  host?: string;
  commands: WhitelistCommand[];
}
export interface CommandWhitelistProps extends BaseProps {
  servers: WhitelistServer[];
  /** Patterns refused on every server, whatever the list says. */
  blocked?: string[];
  /** Row actions (edit, remove), e.g. IconButtons or a Menu. */
  actions?: (command: WhitelistCommand, server: WhitelistServer) => ReactNode;
}
export interface DomainHeaderCheck {
  status: Status;
  label?: string;
}
export interface DomainHeaderProps extends BaseProps {
  name: string;
  registrar?: ReactNode;
  dns?: ReactNode;
  /** Expiry date (formatted in the provider's locale). */
  expires?: Date | string | number;
  /** Days until expiry; worked out from `expires` when omitted. Under 30 warns, under 7 is danger. */
  days?: number;
  autoRenew?: boolean;
  ssl?: DomainHeaderCheck & { expires?: Date | string | number; issuer?: ReactNode };
  /** The mail lights. */
  mail?: {
    mx?: DomainHeaderCheck;
    spf?: DomainHeaderCheck;
    dkim?: DomainHeaderCheck;
    dmarc?: DomainHeaderCheck;
  };
  onOpenCheck?: (check: "mx" | "spf" | "dkim" | "dmarc" | "ssl" | "expiry") => void;
  /** Buttons on the right (renew, add record). */
  actions?: ReactNode;
  /** What counts as today for `days` (default now). */
  now?: Date | string | number;
}

/* ── Chat: mentions, composer extras, thread pieces (chat.tsx, chat-thread.tsx, agents.tsx) ── */
/** A mention in a text: the `@Name` from `start` to `end` (UTF-16 offsets). */
export interface Mention {
  id: string;
  label: string;
  start: number;
  end: number;
  tint?: Tint;
}
/** Who can be mentioned in a `Composer`. */
export interface MentionOption {
  id: string;
  label: string;
  /** "agent" draws an agent mark, "person" an avatar. */
  kind?: "agent" | "person";
  /** Heading of the group in the suggestions ("Agents · Northwind", "People"). */
  group?: string;
  /** A second line: the role or team. */
  role?: string;
  tint?: Tint;
  avatarSrc?: string;
  /** More words that find it ("atlas", "support"). */
  keywords?: string;
}
export interface ComposerAttachment {
  name: string;
  size?: string;
  /** An image to show as the thumbnail. */
  thumb?: string;
  /** Upload progress from 0 to 1. */
  progress?: number;
  /** An upload error, shown on the chip. */
  error?: string;
}
export interface ComposerSendMeta {
  mentions: Mention[];
  /** Whether dictation filled some of the text. */
  dictated: boolean;
}
export interface ComposerDictation {
  active: boolean;
  /** The words heard so far, shown greyed after the text. */
  interim?: string;
  state?: "starting" | "listening" | "stopping";
  /** Why dictation stopped ("No microphone"), shown as the hint. */
  error?: string;
  /** The field is read-only while dictation is active (your app writes the words into `value`). */
  lockField?: boolean;
}
export interface ChatThreadProps extends BaseProps {
  children?: ReactNode;
  /** Scrolls to the message with this `id` (a search hit) and marks it for a moment. */
  jumpTo?: string;
  /** Change it to jump to the same message again. */
  jumpKey?: string | number;
  /** Follows the newest message while it grows, unless the reader scrolled up (default true). */
  stickToBottom?: boolean;
  /** Accessible name (default "Conversation"). */
  label?: string;
}
export interface MessageEditorProps extends BaseProps {
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  /** Enter (or the button) sends the new text. */
  onSubmit?: (text: string) => void;
  /** Esc (or the button) cancels. */
  onCancel?: () => void;
  /** The line under the field (default "The conversation runs again from here"). */
  hint?: string;
  submitLabel?: string;
  label?: string;
  busy?: boolean;
  /** Focuses the field with the caret at the end (default true). */
  autoFocus?: boolean;
}
export interface VersionSwitchProps extends BaseProps {
  /** How many versions there are. */
  count: number;
  /** The version shown, 0-based (default the newest). */
  index?: number;
  defaultIndex?: number;
  onChange?: (index: number) => void;
  /** While a new version is being made: the arrows wait. */
  busy?: boolean;
  label?: string;
}
export interface HandoffParty {
  name: string;
  tint?: Tint;
  icon?: IconName;
  kind?: "agent" | "person";
  avatar?: string;
}
export interface HandoffLineProps extends BaseProps {
  /** Who hands the work over. */
  from: HandoffParty;
  /** Who takes it. */
  to: HandoffParty;
  /** Why, in a few words. */
  reason?: ReactNode;
  time?: string;
  id?: string;
  /** Opens the conversation between the two. */
  href?: string;
  onClick?: () => void;
  linkAs?: ElementType;
}
export interface SystemLineProps extends BaseProps {
  children?: ReactNode;
  icon?: IconName;
  time?: string;
  id?: string;
  tone?: "neutral" | "warning" | "danger";
}
export interface VoiceNoteProps extends BaseProps {
  /** The recording (any URL the browser can play). */
  src?: string;
  /** Length in seconds (default: read from the file). */
  duration?: number;
  /** The words, behind "Show transcript". */
  transcript?: ReactNode;
  transcriptOpen?: boolean;
  onTranscriptOpenChange?: (open: boolean) => void;
  /** Loudness per moment, 0 to 1, for the bars (default: a steady pattern). */
  peaks?: number[];
  /** Drawn as the user's own (on the primary colour). */
  mine?: boolean;
  label?: string;
}
export interface VoiceTurn {
  id?: string | number;
  who: "user" | "agent";
  name?: string;
  text: ReactNode;
  /** Still being spoken (shows a caret). */
  live?: boolean;
}
export interface VoiceLogProps extends BaseProps {
  /** Default "Voice conversation". */
  title?: string;
  /** Length as shown ("4:12"). */
  duration?: string;
  time?: string;
  turns: VoiceTurn[];
  /** The recording, if it was kept. */
  audio?: string;
  audioDuration?: number;
  id?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}
export interface TypingIndicatorProps extends BaseProps {
  /** Who is typing (renders nothing when empty). */
  names: string[];
  /** Your own text instead of "Lena is typing…". */
  text?: string;
}
export interface ReadOnlyBarProps extends BaseProps {
  /** Default "You are reading along". */
  text?: string;
  /** Default "Step in". */
  actionLabel?: string;
  onAction?: () => void;
  children?: ReactNode;
}
/** A chat search split into its tokens: `from:`, `in:`, `before:`, `after:` and the words. */
export interface ChatQuery {
  text: string;
  tokens: { key: "from" | "in" | "before" | "after"; value: string; raw: string }[];
}
/* ── Calendar (calendar.tsx) ── */
export type CalendarViewMode = "day" | "week" | "month" | "agenda";
/** A guest's answer, or your own: accepted, tentative ("maybe"), declined or still open. */
export type CalendarRsvp = "accepted" | "tentative" | "declined" | "open";
export interface CalendarDef {
  id: string;
  label: string;
  /** The calendar's colour (events take it unless they set their own). */
  tint?: Tint;
  /** Shown but not editable, e.g. public holidays: no reply, no actions. */
  readOnly?: boolean;
}
export interface CalendarGuest {
  name: string;
  email?: string;
  status?: CalendarRsvp;
  organizer?: boolean;
}
export interface CalendarEvent {
  id: string;
  title: string;
  start: Date | string | number;
  end: Date | string | number;
  /** All day (events of 24 hours or more show in the all-day row too). */
  allDay?: boolean;
  /** The `CalendarDef` id it belongs to. */
  calendar?: string;
  tint?: Tint;
  location?: string;
  description?: ReactNode;
  guests?: CalendarGuest[];
  /** Your own answer: shows "Going?" with Yes, Maybe, No in the details (with `onRsvp`). */
  rsvp?: CalendarRsvp;
  /** Cancelled: struck through. */
  cancelled?: boolean;
  readOnly?: boolean;
}
export interface CalendarViewProps extends BaseProps {
  events: CalendarEvent[];
  /** Calendars with colour and a visibility toggle each. */
  calendars?: CalendarDef[];
  /** Ids of hidden calendars (controlled) / initially hidden / on toggle. */
  hidden?: string[];
  defaultHidden?: string[];
  onHiddenChange?: (ids: string[]) => void;
  /** Day, week, month or agenda (default week). On phones a week or month shows as a list. */
  view?: CalendarViewMode;
  defaultView?: CalendarViewMode;
  onViewChange?: (view: CalendarViewMode) => void;
  /** The day the view shows (controlled) / initially (default today). */
  date?: Date;
  defaultDate?: Date;
  onDateChange?: (date: Date) => void;
  /** The visible range changed (also on mount): load its events. `end` is exclusive. */
  onRangeChange?: (range: { start: Date; end: Date; view: CalendarViewMode }) => void;
  /** The views offered in the switcher (default all four). */
  views?: CalendarViewMode[];
  /** Click or drag on an empty slot (or Enter on a focused slot): the new event's time. */
  onCreate?: (slot: { start: Date; end: Date; allDay: boolean }) => void;
  /** The event whose details are open (controlled) / initially / on open and close. */
  selected?: string | null;
  defaultSelected?: string | null;
  onSelectedChange?: (id: string | null) => void;
  /** Called when an event's details open. */
  onOpenEvent?: (event: CalendarEvent) => void;
  /** Your answer from the details (Yes, Maybe, No) for events with `rsvp`. */
  onRsvp?: (event: CalendarEvent, rsvp: CalendarRsvp) => void;
  /** Buttons at the bottom of the details (Edit, Delete, Open). */
  eventActions?: (event: CalendarEvent) => ReactNode;
  /** First and last hour of the day and week grid (default 7 to 21; widened to fit events). */
  hours?: [number, number];
  /** 1 = Monday (default), 0 = Sunday. */
  weekStartsOn?: 0 | 1;
  /** Most events per day in the month (default 3, then "+2 more"). */
  maxPerDay?: number;
  /** Heading instead of the date range. */
  title?: string;
  /** More controls at the end of the toolbar (a "New event" button). */
  toolbar?: ReactNode;
  /** What counts as now (default the clock), for stable tests and server rendering. */
  now?: Date | string | number;
}
export interface EventInviteProps extends BaseProps {
  title: string;
  start: Date | string | number;
  end: Date | string | number;
  allDay?: boolean;
  location?: string;
  organizer?: { name: string; email?: string };
  /** Number of guests. */
  guests?: number;
  /** What else is in the calendar at that time; `[]` says the time is free. */
  others?: {
    title: string;
    start: Date | string | number;
    end: Date | string | number;
    allDay?: boolean;
    tint?: Tint;
  }[];
  /** "updated" (the organizer changed it) or "cancelled". */
  status?: "new" | "updated" | "cancelled";
  /** What changed, for an update ("New time: 15:00"). */
  changes?: ReactNode;
  /** Your answer (controlled) / initially / when a button is pressed. */
  response?: CalendarRsvp | null;
  defaultResponse?: CalendarRsvp | null;
  onRespond?: (response: CalendarRsvp) => void;
  /** Shows "Add to calendar"; with `added` it says "In your calendar". */
  onAddToCalendar?: () => void;
  added?: boolean;
  /** For a cancelled event that is in the calendar: "Remove from calendar". */
  onRemove?: () => void;
  /** A reply is being sent: buttons wait. */
  busy?: boolean;
  /**
   * The calendars "Add to calendar" can put it in; with two or more (not read-only) a picker
   * shows beside the button.
   */
  calendars?: CalendarDef[];
  /** The picked calendar (controlled, with `onCalendarChange`). */
  calendarId?: string;
  defaultCalendarId?: string;
  onCalendarChange?: (id: string) => void;
  /** A hint line under the time, e.g. "The time zone was guessed from the sender". */
  note?: ReactNode;
}

/* ── Webmail (webmail.tsx) ── */
export interface MailHtmlProps extends BaseProps {
  /** The mail's HTML. Sanitise it on the server; the frame still runs nothing and loads nothing. */
  html: string;
  /** The frame's accessible name (default "Message"). */
  title?: string;
  /** Remote images loaded (controlled) / initially / when the reader loads them. */
  images?: boolean;
  defaultImages?: boolean;
  onImagesChange?: (images: boolean) => void;
  /** "Load images" was pressed (e.g. to remember the sender). */
  onLoadImages?: () => void;
  /** How many remote images are blocked (default: counted in `html`). */
  blockedImages?: number;
  /**
   * The note above blocked images in your words (say why: the sender would see the mail opened);
   * default "n remote images blocked".
   */
  blockedLabel?: (count: number) => ReactNode;
  /**
   * Allow `cid:` image references in the frame's CSP. Off by default: only data images load,
   * remote ones after "Load images" (browsers do not resolve `cid:` themselves; inline parts
   * should be data URIs).
   */
  allowCid?: boolean;
  /**
   * `"paper"` (default): the mail keeps its own light paper in every theme, as senders design it.
   * `"theme"`: the page's surface and text colours, dark in the dark theme (for plain mails).
   */
  appearance?: "paper" | "theme";
  /** Smallest height in px while it loads (default 120). */
  minHeight?: number;
}
export interface MailRecipient {
  address: string;
  name?: string;
}
export interface RecipientInputProps extends BaseProps {
  label: string;
  hideLabel?: boolean;
  id?: string;
  /** The addresses (controlled) / initially / on change. */
  value?: MailRecipient[];
  defaultValue?: MailRecipient[];
  onChange?: (value: MailRecipient[]) => void;
  /** Known addresses, filtered while typing. */
  suggestions?: MailRecipient[];
  /** Or ask your server while typing (debounced). */
  suggest?: (typed: string) => MailRecipient[] | Promise<MailRecipient[]>;
  /** Your own address check (default: a plain e-mail pattern). */
  validate?: (address: string) => boolean;
  placeholder?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
}
export interface MailComposerAttachment {
  id: string;
  name: string;
  size?: string;
  /** 0–1 while uploading. */
  progress?: number;
  error?: string;
  /** A word on its state ("Being checked …"), beside the progress or in place of the size. */
  note?: string;
  /** A small image (your URL), in place of the paperclip. */
  thumb?: string;
}
export interface MailDraft {
  from?: string;
  to: MailRecipient[];
  cc: MailRecipient[];
  bcc: MailRecipient[];
  subject: string;
  /** The body as HTML (from the kit's RichTextEditor). */
  html: string;
  /** The body as plain text, with `format="text"`. */
  text?: string;
  /** Include the signature (default true). */
  signature?: boolean;
  attachments?: MailComposerAttachment[];
}
export interface MailComposerProps extends BaseProps {
  /** Addresses you may send from; a select when there are several. */
  senders?: { address: string; name?: string }[];
  /** The draft (controlled) / initially / on every change (save it as a draft). */
  value?: MailDraft;
  defaultValue?: Partial<MailDraft>;
  onChange?: (draft: MailDraft) => void;
  suggestions?: MailRecipient[];
  suggest?: (typed: string) => MailRecipient[] | Promise<MailRecipient[]>;
  /** The signature shown under the text, with a switch to leave it out. */
  signature?: ReactNode;
  /** Send (also ⌘/Ctrl+Enter); on only with valid recipients and no upload running. */
  onSend?: (draft: MailDraft) => void;
  /**
   * Shows "Message sent" with Undo in a toast (needs a `<Toaster/>`). Hold the mail for
   * `undoSeconds` and drop it when this is called.
   */
  onUndoSend?: (draft: MailDraft) => void;
  /** How long Undo stays (default 10 s). */
  undoSeconds?: number;
  /** "Send later" with a date and time. */
  onSchedule?: (draft: MailDraft, at: Date) => void;
  /** Files picked on this device (add them to `attachments` and upload). */
  onFiles?: (files: File[]) => void;
  /** More places to attach from, e.g. "From Drive" (opens your picker). */
  attachSources?: { label: string; icon?: IconName; onClick: () => void }[];
  onRemoveAttachment?: (id: string) => void;
  /** Draft state: saving, saved (at `savedAt`) or failed. */
  saved?: "saving" | "saved" | "error" | null;
  savedAt?: Date;
  onDiscard?: () => void;
  sending?: boolean;
  /** Heading (default "New message"). */
  title?: string;
  placeholder?: string;
  minHeight?: number;
  autoFocus?: boolean;
  /** More controls in the footer. */
  footer?: ReactNode;
  /**
   * Above the fields: e.g. the `ApprovalCard` of an agent's draft (the draft is in the composer,
   * A–D sit above it), or a note on where the reply goes.
   */
  before?: ReactNode;
  /** A "…" menu in the head: print, download as .eml, save to your drive … */
  menuItems?: (MenuItem | "-")[];
  /**
   * `"text"`: a plain text field (the draft's `text`) for mail sent as text/plain, where bold or
   * a list would be lost; default `"html"` with the RichTextEditor.
   */
  format?: "html" | "text";
  /** The quoted original under the text and the signature, folded until opened. */
  quote?: ReactNode;
  /** A close button that keeps the draft (beside `onDiscard`, which throws it away). */
  onClose?: () => void;
  /**
   * Quick choices before the date and time of "Send later" (default tomorrow morning, tomorrow
   * afternoon and next Monday morning, in `UIProvider timeZone`); `false` shows only the fields.
   */
  scheduleOptions?: { label: string; at: Date }[] | false;
  /** Why this address has no signature: the switch is off and disabled with this word. */
  signatureUnavailable?: string;
  /**
   * `false` leaves out the Cc field and its toggle (your server or this kind of mail has none);
   * recipients already in the draft's `cc` still show, so nobody gets the mail unseen.
   */
  cc?: boolean;
  /** `false` leaves out the Bcc field and its toggle, like `cc`. */
  bcc?: boolean;
  /** The send button's words (default "Send"), e.g. "Send for approval". */
  sendLabel?: string;
  /** The send button's words while `sending` (default "Sending…"). */
  sendingLabel?: string;
}
export interface MailFolder {
  id: string;
  label: string;
  /** Standard folders get their icon and their menu (empty for trash and junk); own folders can be renamed and deleted. */
  role?:
    "inbox" | "drafts" | "sent" | "scheduled" | "starred" | "archive" | "junk" | "trash" | "outbox";
  unread?: number;
  /**
   * A count that is not unread mail (drafts waiting, planned mails): shown in place of `unread`,
   * read out as `countLabel` (default the number).
   */
  count?: number;
  /** `"signal"`: the count in the signal colour (something waits for a person). */
  countTone?: "neutral" | "signal";
  countLabel?: string;
  icon?: IconName;
  /** A link to the folder; with `onSelect` the pick is yours and the link is not followed (a new tab still is). */
  href?: string;
  children?: MailFolder[];
}
export interface MailFoldersProps extends BaseProps {
  folders: MailFolder[];
  /** The open folder (controlled) / initially / on pick. */
  selected?: string | null;
  defaultSelected?: string | null;
  onSelect?: (id: string | null) => void;
  /** Folders with children open at first. */
  defaultOpen?: string[];
  /**
   * New folder (at the top level or inside `parent`). Return (or resolve) a string to refuse the
   * name with that message (the server cannot take it); the editor stays open. A rejection shows
   * its message.
   */
  onCreate?: (name: string, parent: string | null) => void | string | Promise<void | string>;
  /** Rename an own folder; a returned string refuses it like `onCreate`. */
  onRename?: (id: string, name: string) => void | string | Promise<void | string>;
  /** Where a new folder goes, picked beside its name (the top level or any folder `canCreateIn` allows). */
  parentPicker?: boolean;
  /** Folders a new folder may go into (default all); the others offer no "New folder inside". */
  canCreateIn?: (folder: MailFolder) => boolean;
  /** The text of the delete and empty confirmations ("12 mails go to the trash"). */
  confirmMessage?: (folder: MailFolder, kind: "delete" | "empty") => string;
  /** Delete an own folder (after a confirmation). */
  onDelete?: (id: string) => void;
  /** Empty trash or junk (after a confirmation). */
  onEmpty?: (id: string) => void;
  /** More items in a folder's "…" menu (rules for this folder, out-of-office reply …). */
  folderMenu?: (folder: MailFolder) => (MenuItem | "-")[];
  /** Under the folders: a status line ("Out-of-office reply on"), a storage meter … */
  footer?: ReactNode;
  linkAs?: ElementType;
  /** Accessible name of the navigation (default "Folders"). */
  label?: string;
}
export interface MailFilters {
  account?: string | null;
  domain?: string | null;
  agent?: string | null;
  unread?: boolean;
  starred?: boolean;
  attachments?: boolean;
}
export interface MailFilterBarProps extends BaseProps {
  value?: MailFilters;
  defaultValue?: MailFilters;
  onChange?: (filters: MailFilters) => void;
  accounts?: Option[];
  domains?: Option[];
  /** Agents mail can be filtered by (mail an agent handled or drafted). */
  agents?: Option[];
  /** Messages matching, shown at the end. */
  count?: number;
  label?: string;
  /** The toggles your server can filter by, in this order of choice (default all three). */
  toggles?: ("unread" | "starred" | "attachments")[];
  /**
   * Filters of your own (a project, an address) as removable chips; "Clear filters" removes them
   * too.
   */
  chips?: { id: string; label: string; onRemove: () => void }[];
}
export interface MailRuleCondition {
  field: "from" | "to" | "subject" | "body";
  op: "contains" | "notContains" | "is" | "startsWith" | "endsWith";
  value: string;
}
export interface MailRuleAction {
  type: "move" | "archive" | "markRead" | "star" | "forward" | "handoff" | "delete";
  /** Folder for move, address for forward, agent for handoff. */
  value?: string;
}
export interface MailRule {
  id: string;
  name?: string;
  enabled?: boolean;
  /** All conditions must match (default) or any. */
  match?: "all" | "any";
  conditions: MailRuleCondition[];
  actions: MailRuleAction[];
  /** No further rule runs after this one matched (with `stopOption`). */
  stop?: boolean;
}
export interface MailRulesEditorProps extends BaseProps {
  value?: MailRule[];
  defaultValue?: MailRule[];
  onChange?: (rules: MailRule[]) => void;
  /** Folders for "Move to". */
  folders?: Option[];
  /** Agents for "Hand to agent" (the action shows only with agents). */
  agents?: Option[];
  /** The fields, operators and actions your mail server knows, in this order (default all). */
  fields?: MailRuleCondition["field"][];
  ops?: MailRuleCondition["op"][];
  actionTypes?: MailRuleAction["type"][];
  /** A checkbox per rule: no further rule after this one (`MailRule.stop`). */
  stopOption?: boolean;
  /** Up and down buttons per rule: rules run in their order. */
  reorderable?: boolean;
  /**
   * `false` leaves out the choice between all and any conditions (your server knows only "all"):
   * the rule reads "If all of these match" and new rules get `match: "all"`.
   */
  matchOption?: boolean;
  /** Shows "Save rules". */
  onSave?: (rules: MailRule[]) => void;
  saving?: boolean;
  /** Above the rules (a note on what rules do, the mailbox they belong to). */
  before?: ReactNode;
  /** More controls next to "Save rules". */
  footer?: ReactNode;
}
export interface AutoReplyValue {
  enabled: boolean;
  start?: Date | string | null;
  end?: Date | string | null;
  subject?: string;
  message: string;
  contactsOnly?: boolean;
}
export interface AutoReplyEditorProps extends BaseProps {
  value?: AutoReplyValue;
  defaultValue?: AutoReplyValue;
  onChange?: (value: AutoReplyValue) => void;
  /**
   * Start and end with a time of day: moments, picked and shown in `UIProvider timeZone`
   * (default: whole days, as they are on the calendar).
   */
  withTime?: boolean;
  /** `false` leaves out "Only reply to my contacts" (your server cannot do it). */
  contactsOnly?: boolean;
  /** The hint under the fields in place of the built-in one; `null` leaves it out. */
  hint?: ReactNode;
  onSave?: (value: AutoReplyValue) => void;
  saving?: boolean;
  /** Above the fields (the mailbox it is for, a note). */
  before?: ReactNode;
  /** More controls next to "Save". */
  footer?: ReactNode;
}
export interface MailWorkspaceProps extends BaseProps {
  /** The folders pane (e.g. `MailFolders` and `AccountSwitcher`); omitted: list and reader only. */
  folders?: ReactNode;
  /** The list pane (e.g. `MailFilterBar` and `InboxList`). */
  list: ReactNode;
  /** The open mail (e.g. `MailThread`); omitted: an empty state (`empty`). */
  reader?: ReactNode;
  /** Shown in the reader while no mail is open (default "No message open"). */
  empty?: ReactNode;
  /**
   * The pane narrow screens (below 760px) show: folders, list or the open mail. Picking a folder
   * shows the list, opening a mail shows the reader, the back buttons go back. Controlled or not;
   * with routes pass `view` from the route and `backButton={false}`. Wide screens show all panes.
   */
  view?: "folders" | "list" | "reader";
  defaultView?: "folders" | "list" | "reader";
  onViewChange?: (view: "folders" | "list" | "reader") => void;
  /** The built-in back buttons on narrow screens (default true). */
  backButton?: boolean;
  /** Text of the way back to the list (default "Back to the list"). */
  listLabel?: string;
  /** Text of the way from the list to the folders (default "Folders"). */
  foldersLabel?: string;
  /** Names the workspace as a region ("Mail"). */
  label?: string;
}
export interface MailRoute {
  address: string;
  targets: string[];
  kind?: "alias" | "forward";
  active?: boolean;
  note?: ReactNode;
}
export interface MailRouteListProps extends BaseProps {
  routes: MailRoute[];
  /** The domain new addresses belong to ("example.com"). */
  domain?: string;
  /** Shows "Add address" with a small form. */
  onAdd?: (route: { address: string; targets: string[]; kind: "alias" | "forward" }) => void;
  /** Delete (after a confirmation). */
  onDelete?: (address: string) => void;
  /** Mailboxes suggested as targets. */
  suggestions?: MailRecipient[];
  busy?: boolean;
  label?: string;
}

/* ── Files, finance and brand studio (files.tsx, finance.tsx, brand-studio.tsx) ── */
export interface FileBrowserItem {
  id: string;
  name: string;
  /** `"folder"` or a file kind; without it the kind comes from `mime` or the extension. */
  kind?: FileKind | "folder";
  mime?: string;
  /** Bytes (formatted as KB, MB …) or your own text. */
  size?: number | string;
  modified?: Date | string | number;
  /** Folders: how many items are inside. */
  count?: number;
  shared?: boolean;
  /** Your own meta line instead of size and date. */
  meta?: string;
  /** A small image for the grid (your URL). */
  thumbnail?: string;
  /** URL of an image or PDF shown in the preview drawer (your URL; the kit loads nothing else). */
  preview?: string;
  /** Alt text of an image preview (default: the name). */
  alt?: string;
  /** Address of the file in your app ("Open" in the preview, with `linkAs`). */
  href?: string;
  /**
   * What the account may do with this item (your storage says so per file): `false` leaves the
   * action out of its menu, the keys and the bulk bar (default: allowed).
   */
  canRename?: boolean;
  canMove?: boolean;
  canTrash?: boolean;
}
/** An extra column of `FileBrowser`'s list view (owner, status …). */
export interface FileBrowserColumn {
  id: string;
  /** The column heading. */
  label: string;
  /** The cell for an item. */
  value: (item: FileBrowserItem) => ReactNode;
  /** Width in px (default 120). */
  width?: number;
}
export interface FileBrowserFolder {
  id: string;
  name: string;
  children?: FileBrowserFolder[];
  /** With `loadFolders`: `false` when it has no subfolders (no "Open" step in the picker). */
  hasChildren?: boolean;
}
/** A "New" entry of `FileBrowser` beside "New folder" (a document, a sheet, from a template). */
export interface FileBrowserCreateAction {
  label: string;
  icon?: IconName;
  onSelect: () => void;
}
export interface FileBrowserUpload {
  id: string;
  name: string;
  /** 0–100. */
  progress: number;
  size?: number;
  /** Large files uploaded in parts: the current part and how many. */
  part?: number;
  parts?: number;
  /** Why it failed (shows the row in the danger colour). */
  error?: string;
  /** A word on the step it is in ("Being checked", "Going to the drive"), shown instead of the percent. */
  note?: string;
}
export interface FileBrowserProps extends BaseProps {
  /** `"glass"` for a translucent surface over a map, photo or video; `"solid"` opts out inside a glass provider. */
  surface?: Surface;
  /** The current folder's folders and files. */
  items: FileBrowserItem[];
  /** Breadcrumbs from the root to the current folder (`href` makes them links). */
  path?: { id: string; name: string; href?: string }[];
  /** A folder or a breadcrumb was opened. */
  onNavigate?: (folderId: string) => void;
  /** A file was opened (files with an image or PDF `preview` also open the preview drawer). */
  onOpen?: (item: FileBrowserItem) => void;
  /** Set `false` to open files only through `onOpen`. */
  previewOnOpen?: boolean;
  /** Router link for breadcrumbs and "Open" (default `a`, or the provider's `linkAs`). */
  linkAs?: ElementType;
  view?: "grid" | "list";
  defaultView?: "grid" | "list";
  onViewChange?: (view: "grid" | "list") => void;
  selected?: string[];
  defaultSelected?: string[];
  onSelectedChange?: (ids: string[]) => void;
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (query: string) => void;
  /** Filters `items` by name as you type (default); `false` when your server searches. */
  localSearch?: boolean;
  /** `false` hides the search field. */
  search?: boolean;
  searchPlaceholder?: string;
  /** The id of the file shown in the preview drawer. */
  preview?: string | null;
  defaultPreview?: string | null;
  onPreviewChange?: (id: string | null) => void;
  /** Shows Upload and accepts dropped files; upload them yourself and pass `uploads`. */
  onUpload?: (files: File[]) => void;
  /** File types for the picker (`accept`). */
  accept?: string;
  uploads?: FileBrowserUpload[];
  onCancelUpload?: (id: string) => void;
  onCreateFolder?: (name: string) => void | Promise<void>;
  onRename?: (id: string, name: string) => void | Promise<void>;
  /** With `folders` or `loadFolders`: Move opens a folder picker. */
  onMove?: (ids: string[], folderId: string) => void | Promise<void>;
  /** The folder tree for the move picker. */
  folders?: FileBrowserFolder[];
  /**
   * The move picker loads folders on demand instead (a shared drive with thousands): the top
   * level with `null`, then the subfolders of each folder opened. Wins over `folders`.
   */
  loadFolders?: (parentId: string | null) => Promise<FileBrowserFolder[]> | FileBrowserFolder[];
  /**
   * More ways to create beside "New folder" ("New document", "New sheet", a template): the
   * toolbar shows one "New" menu with them.
   */
  createActions?: FileBrowserCreateAction[];
  onTrash?: (ids: string[]) => void | Promise<void>;
  onDownload?: (ids: string[]) => void;
  /** Folders before files (default true). */
  foldersFirst?: boolean;
  loading?: boolean;
  emptyText?: string;
  /** Accessible name (default "Files"). */
  label?: string;
  /** More controls in the toolbar. */
  actions?: ReactNode;
  /** More columns in the list view, between the name and the date (hidden on narrow screens). */
  columns?: FileBrowserColumn[];
  /**
   * Your own actions in an item's "…" menu (files and folders), after the built-in ones and
   * before "Move to trash": e.g. "Open in Google Drive" as a link item (`href`, `target`).
   */
  itemMenu?: (item: FileBrowserItem) => (MenuItem | "-")[];
}
/** A folder or file `FilePicker` lists. */
export interface FilePickerEntry {
  id: string;
  name: string;
  /** `"folder"` (default) or a file kind; without it a file's kind comes from `mime` or the extension. */
  kind?: FileKind | "folder" | "file";
  mime?: string;
  /** Folders: `false` when it has no subfolders (no "Open" step). */
  hasChildren?: boolean;
  /** A short line beside the name (size, date, owner). */
  meta?: string;
  /** Shown but not pickable. */
  disabled?: boolean;
}
export interface FilePickerProps extends BaseProps {
  /** Pick a folder (default; files are not listed) or a file (folders only open). */
  pick?: "folder" | "file";
  /**
   * The entries of a level: the top level with `null`, then the inside of each folder opened, with
   * the picked `root`. Loaded on demand and kept while the picker is open.
   */
  load: (parentId: string | null, root?: string) => Promise<FilePickerEntry[]> | FilePickerEntry[];
  /**
   * Places to start from (a shared folder, a project's folder): a segmented switch above the list.
   * In folder mode the place itself is picked while nothing inside it is.
   */
  roots?: { id: string; label: string }[];
  defaultRoot?: string;
  /** What was picked, with the folders above it from the top level. */
  onPick: (entry: FilePickerEntry, trail: FilePickerEntry[]) => void;
  /** Ids that cannot be picked or opened (the folders being moved). */
  skip?: string[];
  /** Shown while open (controlled); without it, render the picker only while open. */
  open?: boolean;
  onClose?: () => void;
  /** In place, as part of a page or a demo (see `Modal inline`). */
  inline?: boolean;
  /** Heading (default "Choose a folder" / "Choose a file"). */
  title?: string;
  /** A line under the heading. */
  text?: string;
  /** The confirming button (default "Choose"). */
  confirmLabel?: string;
}

/** A line for `invoiceTotals`: quantity, unit price, VAT rate and discount in percent. */
export interface InvoiceTotalsLine {
  quantity: number;
  price: number;
  vat: number;
  discount?: number;
}
export interface InvoiceTotals {
  /** Each line's net after its discount, rounded to cents. */
  lines: number[];
  /** Sum of the lines. */
  subtotal: number;
  /** The invoice discount as an amount. */
  discount: number;
  net: number;
  /** Per VAT rate, highest first: its net and its VAT, each rounded once. */
  rates: { rate: number; net: number; vat: number }[];
  vat: number;
  total: number;
}
export interface InvoiceDraftLine extends InvoiceTotalsLine {
  id: string;
  description: string;
  unit?: string;
}
export interface InvoiceDraft {
  /** The picked customer's id. */
  customer?: string | null;
  lines: InvoiceDraftLine[];
  /** Discount on the whole invoice in percent. */
  discount?: number;
  /** The note printed on the invoice. */
  note?: string;
}
export interface InvoiceEditorProps extends BaseProps {
  value?: InvoiceDraft;
  defaultValue?: InvoiceDraft;
  onChange?: (value: InvoiceDraft) => void;
  /** The customer picker's options. */
  customers?: { id: string; name: string; detail?: string }[];
  /** Beside the picker, e.g. a "New customer" button. */
  customerAction?: ReactNode;
  /** More fields at the top: dates, payment terms, number. */
  head?: ReactNode;
  /** The VAT rates to pick from, in percent (default 19, 7 and 0). Your country's rates are data. */
  vatRates?: { value: number; label?: string }[];
  /** Units to pick per line (hours, days, pieces …); omitted: no unit column. */
  units?: string[];
  /** Currency for amounts (default the provider's, euros). */
  currency?: string;
  /** Discount per line (default true). */
  lineDiscounts?: boolean;
  /** Discount on the whole invoice (default true). */
  invoiceDiscount?: boolean;
  /** The note field (default true). */
  notes?: boolean;
  /** A new line (e.g. with your id); default an empty line with the first VAT rate. */
  newLine?: () => InvoiceDraftLine;
  /**
   * The live InvoicePreview beside the form (its number, from, dates …); `false` hides it. `to`
   * defaults to the picked customer, the lines and the note come from the editor.
   */
  preview?: Partial<Omit<InvoicePreviewProps, "lines">> | false;
  /** Below this width (default 1100px) the preview moves under the form; below 640px they become tabs. */
  stackBelow?: number;
  /** Under the totals: save, issue. */
  actions?: ReactNode;
  /** Small print beside the totals ("The number is given when the invoice is issued"). */
  footnote?: ReactNode;
  readOnly?: boolean;
}
export interface ImportSuggestionLine {
  id: string;
  date: Date | string | number;
  /** The booking text from the statement. */
  text: string;
  counterparty?: string;
  /** Signed: income positive, spending negative. */
  amount: number;
  currency?: string;
  suggestion?: {
    category: string;
    /** The booking, e.g. "6815 Office supplies ← 1200 Bank". */
    booking?: string;
    /** 0–1. */
    confidence?: number;
    /** Why (shown as its tooltip). */
    reason?: string;
  };
  /** `"duplicate"` and `"booked"` lines are shown but cannot be picked (default `"new"`). */
  state?: "new" | "duplicate" | "booked";
}
export interface ImportSuggestionsProps extends BaseProps {
  /** `"glass"` for a translucent surface over a map, photo or video; `"solid"` opts out inside a glass provider. */
  surface?: Surface;
  lines: ImportSuggestionLine[];
  /** Default: every new line with a suggestion. */
  selected?: string[];
  defaultSelected?: string[];
  onSelectedChange?: (ids: string[]) => void;
  /** Books the picked lines in one step; a Promise shows the pending state, a rejection its message. */
  onConfirm?: (ids: string[]) => void | Promise<void>;
  /** With `onCategoryChange`: a category picker per line. */
  categories?: string[];
  onCategoryChange?: (id: string, category: string) => void;
  onEdit?: (id: string) => void;
  currency?: string;
  title?: string;
  busy?: boolean;
}
export interface PeriodLockProps extends BaseProps {
  /** `"glass"` for a translucent surface over a map, photo or video; `"solid"` opts out inside a glass provider. */
  surface?: Surface;
  /** The period's name ("October 2026"), or `month` to format it in the provider's locale. */
  period?: string;
  month?: Date | string | number;
  locked?: boolean;
  defaultLocked?: boolean;
  onLockedChange?: (locked: boolean) => void;
  /** A Promise shows the pending state (e.g. while a passkey is asked); a rejection its message. */
  onLock?: () => void | Promise<void>;
  onUnlock?: () => void | Promise<void>;
  lockedAt?: Date | string | number;
  lockedBy?: string;
  /** The line under an open period. */
  note?: string;
  /** Ask before locking and unlocking (default true). */
  confirm?: boolean;
  /** The confirm button says "Confirm with passkey". */
  stepUp?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
}

export interface PaletteColor {
  name: string;
  /** `#rrggbb`: the palette's colour (data, shown as it is). */
  value: string;
  /** "Primary", "Accent" … */
  role?: string;
  note?: ReactNode;
}
export interface PaletteSwatchesProps extends BaseProps {
  /** `"glass"` for a translucent surface over a map, photo or video; `"solid"` opts out inside a glass provider. */
  surface?: Surface;
  colors: PaletteColor[];
  /** Accessible name (default "Palette"). */
  label?: string;
  /** Background for the light contrast (default white). */
  light?: string;
  /** Background for the dark contrast (default near black). */
  dark?: string;
  /** `false` hides the contrast rows. */
  contrast?: boolean;
  /** Small chips with name and values only. */
  compact?: boolean;
}
export type AssetState = "queued" | "generating" | "done" | "failed";
export interface AssetVersion {
  id: string;
  /** The image (your URL; with a watermark if the asset is not bought yet). */
  src?: string;
  prompt?: string;
  state?: AssetState;
  error?: string;
  /** The file to download for this version. */
  downloadHref?: string;
}
export interface AssetCardProps extends BaseProps {
  /** `"glass"` for a translucent surface over a map, photo or video; `"solid"` opts out inside a glass provider. */
  surface?: Surface;
  title: string;
  alt?: string;
  versions: AssetVersion[];
  /** The version shown (0-based); default the current one. */
  version?: number;
  defaultVersion?: number;
  onVersionChange?: (index: number) => void;
  /** The version in use (badge "Current"). */
  current?: number;
  onMakeCurrent?: (index: number) => void;
  /** The state of a new generation (overrides the shown version's). */
  state?: AssetState;
  /** A badge on the image: `true` for "Watermark" or your text. */
  watermark?: boolean | string;
  /** "1024 × 1024 · €0.04". */
  meta?: ReactNode;
  /** Shows Regenerate with a prompt field (prefilled with the version's prompt). */
  onRegenerate?: (prompt: string) => void;
  prompt?: string;
  /** Without a version's `downloadHref`: Download calls this. */
  onDownload?: (index: number) => void;
  /** Width / height of the image area (default 1). */
  ratio?: number;
  error?: string;
  /** More buttons in the action row. */
  actions?: ReactNode;
}

/* ── Creator studio (creator-studio.tsx) ── */
/** Where a generated picture is: waiting, being made, done or failed. */
export type CreatorJobState = "queued" | "generating" | "ready" | "failed";
/** One view of a person on a character sheet (front, three-quarter, side, back …). */
export interface CharacterPanel {
  id: string;
  /** What the view shows, e.g. "Front". */
  label: string;
  src?: string;
  alt?: string;
  /** Default: ready with a `src`, otherwise the sheet's state. */
  state?: CreatorJobState;
  error?: string;
}
export interface CharacterVersion {
  id: string;
  panels: CharacterPanel[];
  /** Default: worked out from the panels. */
  state?: CreatorJobState;
  error?: string;
  /** Name of the version in the comparison (default "Version 3"). */
  label?: string;
  /** A line under the panels: date, model, cost. */
  meta?: ReactNode;
}
/** keep: the same person, new pictures · evolve: the same face, the rest may change · fresh: a new person from the prompt. */
export type RegenerateMode = "keep" | "evolve" | "fresh";
export interface CharacterSheetProps extends BaseProps {
  /** The person's name, the sheet's title. */
  name: string;
  versions: CharacterVersion[];
  /** The version shown (controlled; default the newest). */
  version?: number;
  defaultVersion?: number;
  onVersionChange?: (index: number) => void;
  /** Index of the version in use; "Make current" shows on the others. */
  current?: number;
  onMakeCurrent?: (index: number) => void;
  /** Shows "Regenerate" with the modes; called with the chosen one. */
  onRegenerate?: (mode: RegenerateMode) => void;
  /** Modes offered (default keep, evolve, fresh). */
  regenerateModes?: RegenerateMode[];
  defaultMode?: RegenerateMode;
  /** Switching versions is busy (disables the stepper). */
  versionBusy?: boolean;
  /** Two versions side by side (controlled); `null` shows one. */
  compare?: [number, number] | null;
  defaultCompare?: [number, number] | null;
  onCompareChange?: (pair: [number, number] | null) => void;
  /** Makes each ready view a button, e.g. to open it large. */
  onPanelOpen?: (panel: CharacterPanel, versionIndex: number) => void;
  /** Width / height of a view (default 3 / 4). */
  ratio?: number;
  /** More buttons after the built-in ones. */
  actions?: ReactNode;
  surface?: Surface;
}
/** What a reference image is for; apps add their own roles. */
export type ReferenceRole =
  "face" | "body" | "hair" | "outfit" | "pose" | "location" | "lighting" | "style" | (string & {});
/** How closely the result follows the reference. */
export type ReferenceStrength = "loose" | "normal" | "exact";
export interface ReferenceItem {
  id: string;
  src?: string;
  alt?: string;
  role: ReferenceRole;
  /** Default "normal". */
  strength?: ReferenceStrength;
  /** Default true; off keeps the image but leaves it out of the next generation. */
  enabled?: boolean;
  /** A name instead of the role's. */
  label?: string;
  /** While the app uploads it. */
  state?: "uploading" | "ready" | "failed";
  /** Upload progress 0–100. */
  progress?: number;
  error?: string;
}
export interface ReferenceTileProps extends BaseProps {
  item: ReferenceItem;
  /** Roles in the role menu (default face, body, hair, outfit, pose, location, lighting, style). */
  roles?: ReferenceRole[];
  /** Names of your own roles (the built-in ones come from the strings). */
  roleLabels?: Record<string, string>;
  onChange?: (item: ReferenceItem) => void;
  onRemove?: () => void;
  readOnly?: boolean;
}
export interface ReferenceBoardProps extends BaseProps {
  /** The references in order (controlled). */
  items?: ReferenceItem[];
  defaultItems?: ReferenceItem[];
  /** Order, role, strength or on/off changed, or one was removed. */
  onChange?: (items: ReferenceItem[]) => void;
  roles?: ReferenceRole[];
  roleLabels?: Record<string, string>;
  /** One section per role, each with its own upload tile. */
  groupByRole?: boolean;
  /**
   * With `groupByRole`: `"stack"` (default) puts the role sections under each other; `"columns"`
   * puts them side by side in equal columns (top-aligned, at most four) once the board is about
   * 960px wide (a container query on the board, not the window), and stacks them below that.
   */
  groupLayout?: "stack" | "columns";
  /** Shows the upload tile; the app uploads and adds the items (with `state: "uploading"`). */
  onUpload?: (files: File[], role?: ReferenceRole) => void;
  /** Default "image/*". */
  accept?: string;
  /** Called instead of removing the item from the list yourself. */
  onRemove?: (id: string) => void;
  /** Drag and keyboard sorting (default true). */
  sortable?: boolean;
  readOnly?: boolean;
  /** Accessible name (default "References"). */
  label?: string;
  surface?: Surface;
}
export interface ModelResult {
  id: string;
  /** The model's name. */
  model: string;
  src?: string;
  alt?: string;
  /** The picture before (e.g. the input of an edit): a before/after slider in the cell. */
  before?: string;
  beforeAlt?: string;
  durationMs?: number;
  cost?: number;
  currency?: string;
  /** "1024 × 1024". */
  size?: string;
  /** Default ready with a `src`. */
  state?: CreatorJobState;
  error?: string;
  meta?: ReactNode;
}
export interface ModelCompareProps extends BaseProps {
  /** The prompt all results share, shown above them. */
  prompt?: ReactNode;
  /** 2 to 8 results. */
  results: ModelResult[];
  /** The chosen result (controlled); `null` for none. */
  winner?: string | null;
  defaultWinner?: string | null;
  onWinnerChange?: (id: string | null) => void;
  /**
   * Opens a result larger (your full-screen view). The picture becomes a button ("View larger:
   * <model>"); with `before`, the before/after area outside the handle does, and the handle keeps
   * dragging.
   */
  onOpen?: (resultId: string) => void;
  /** Default currency of the costs. */
  currency?: string;
  /** Most columns on wide screens (default as many as fit). */
  columns?: number;
  /** Width / height of the pictures (default 1). */
  ratio?: number;
  readOnly?: boolean;
  /** Accessible name without a prompt (default "Results"). */
  label?: string;
  surface?: Surface;
}
export interface PromptVariable {
  /** Inserted as `{name}`. */
  name: string;
  label?: string;
  hint?: string;
}
export interface PromptLibraryEntry {
  id: string;
  title: string;
  text: string;
}
export interface PromptFieldProps extends BaseProps {
  /** Default "Prompt". */
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  rows?: number;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  /** A counter turns red past it (typing is not blocked). */
  max?: number;
  /** "Avoid": things the result must not show, as chips (shown when any avoid prop is set). */
  avoid?: string[];
  defaultAvoid?: string[];
  onAvoidChange?: (v: string[]) => void;
  /** Chips that insert `{name}` at the cursor; used ones are ticked. */
  variables?: PromptVariable[];
  /** Saved prompts: "Insert from library" lists them and inserts one at the cursor. */
  library?: PromptLibraryEntry[];
  onInsert?: (entry: PromptLibraryEntry) => void;
  /** "Insert from library" opens your own picker; call `insert(text)` with the choice. */
  onLibrary?: (insert: (text: string) => void) => void;
  /**
   * What a library entry does (`library` and the `insert` callback of `onLibrary`): `"insert"`
   * (default) puts it at the cursor, `"replace"` replaces the whole text. Replacing goes through
   * the browser's editing, so Ctrl/⌘+Z brings the old text back.
   */
  libraryMode?: "insert" | "replace";
  /** The hint "Used word for word" (default true). */
  verbatim?: boolean;
}

/* ── Creator: posts (creator-posts.tsx) ── */
/** The formats of a social post: feed 4:5, square 1:1, story and reel 9:16. */
export type PostFormat = "feed" | "square" | "story" | "reel";
/** Where a post stands: draft, waiting for review, scheduled, being published, live, failed. */
export type PostStatus = "draft" | "review" | "scheduled" | "publishing" | "live" | "failed";
export interface CreatorPost {
  id: string;
  /** Default "feed" (4:5). */
  format?: PostFormat;
  /** Default "draft". */
  status?: PostStatus;
  /** The image, or the poster of a reel or story video. */
  media?: string;
  alt?: string;
  caption?: string;
  scheduledAt?: Date | string | number;
  /** When it went live (shown instead of the scheduled time once live). */
  publishedAt?: Date | string | number;
  /** Ad or paid-partnership disclosure: `true` for "Paid partnership", or your own text. */
  ad?: boolean | string;
  /** The channel it goes to: a name and an icon (e.g. a brand icon from the library). */
  channel?: { label: string; icon?: IconName };
  /** Why publishing failed. */
  error?: string;
}
export interface PostCardProps extends BaseProps {
  post: CreatorPost;
  /** Most characters the channel allows in a caption (default 2200); more turns the counter red. */
  maxCaption?: number;
  /**
   * Shows the caption counter ("33/2,200"; default true). Turn it off in overview grids, where
   * it is noise; keep it in editors.
   */
  showCaptionCount?: boolean;
  /**
   * The post's page: the whole card becomes a link (with `linkAs` or `UIProvider linkAs`), as one
   * link stretched over the card; the checkbox, links and `actions` stay clickable above it.
   */
  href?: string;
  linkAs?: ElementType;
  /**
   * Opens the post (a drawer with `PostPreview`, an editor) on a click anywhere on the card: one
   * button stretched over it; the checkbox, links and `actions` stay clickable above it.
   */
  onOpen?: () => void;
  /** Shows a checkbox on the media for bulk actions. */
  selectable?: boolean;
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** Buttons under the post (edit, schedule, publish …). */
  actions?: ReactNode;
  surface?: Surface;
}
export interface PostPreviewAccount {
  name: string;
  avatar?: string;
  /** Under the name in the profile grid ("Travel · Lisbon"). */
  subtitle?: string;
  /** Shows the channel's verified mark. */
  verified?: boolean;
}
export interface PostPreviewProps extends BaseProps {
  post: CreatorPost;
  /** The account that posts it. */
  account: PostPreviewAccount;
  /** The profile's other posts for the grid (newest first); `post` comes first and is marked. */
  posts?: CreatorPost[];
  /** "post" (as the channel shows it) or "grid" (the profile's grid, 3 columns). */
  view?: "post" | "grid";
  defaultView?: "post" | "grid";
  onViewChange?: (view: "post" | "grid") => void;
  /** Hides the Post/Grid switch (e.g. when your drawer has its own tabs). */
  showViewSwitch?: boolean;
  /** Characters of the caption shown before "more" (default 90). */
  captionPreview?: number;
}
export interface ContentEntry {
  id: string;
  /** When it goes out; the time of day is kept when the entry is moved to another day. */
  date: Date | string | number;
  /** Thumbnail of the post. */
  media?: string;
  /** Short name for screen readers and the agenda (first words of the caption). */
  title?: string;
  status?: PostStatus;
  format?: PostFormat;
}
export interface ContentCalendarProps extends BaseProps {
  entries: ContentEntry[];
  /** Any day of the month shown (controlled). */
  month?: Date;
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  /** The selected entry (controlled); clicking a thumbnail selects it. */
  selected?: string | null;
  defaultSelected?: string | null;
  onSelect?: (id: string | null) => void;
  /**
   * Drag a thumbnail to another day, or press Space on it, move with the arrow keys and drop with
   * Enter. Gets the new moment (same time of day). Without it entries cannot be moved.
   */
  onMove?: (id: string, date: Date) => void;
  /** Shows "+" on empty days (and a "New post" button in the agenda). */
  onCreate?: (date: Date) => void;
  /** The "+n" of a full day. */
  onDayOpen?: (date: Date) => void;
  /** Thumbnails per day before "+n" (default 2). */
  maxPerDay?: number;
  /** 0 Sunday … 6 Saturday; default from the locale. */
  weekStartsOn?: number;
  /** "auto" (default): the month grid, or the agenda narrower than 640px. */
  view?: "auto" | "month" | "agenda";
  /** What counts as now (default the current time), for stable tests and screenshots. */
  now?: Date | string | number;
  /** Text of an agenda without entries. */
  emptyText?: string;
}
/** A video while it is made: like `AssetCard`'s states, with "ready" for a finished video. */
export type ReelState = "queued" | "generating" | "ready" | "failed";
export interface ReelPlayerProps extends BaseProps {
  title: string;
  src?: string;
  poster?: string;
  /** Default "ready" with `src`, else "queued". */
  state?: ReelState;
  error?: string;
  /** Length in seconds (else read from the video). */
  duration?: number;
  /** Starts muted (default); the reader can unmute. */
  muted?: boolean;
  defaultMuted?: boolean;
  onMutedChange?: (muted: boolean) => void;
  /** Plays on its own, only muted and never with reduced motion. */
  autoPlay?: boolean;
  /** Default true. */
  loop?: boolean;
  onPlay?: () => void;
  /** `true` for "Preview", or your own text, on the video. */
  watermark?: boolean | string;
  /** A line under the title (model, size, cost). */
  meta?: ReactNode;
  actions?: ReactNode;
}

/* ── Creator: editing tools (creator-edit.tsx) ── */
export type MaskMode = "inpaint" | "outpaint";
export type MaskTool = "brush" | "eraser" | "rect";
/** One mask stroke in image pixels: a brush or eraser line, or a rectangle (two corners). */
export interface MaskStroke {
  tool: MaskTool;
  /** Brush width in image pixels (0 for a rectangle). */
  size: number;
  points: { x: number; y: number }[];
}
/** How far each side of the image is extended for outpainting, in image pixels. */
export interface OutpaintPadding {
  top: number;
  right: number;
  bottom: number;
  left: number;
}
export type OutpaintPreset = "zoom-1.5" | "zoom-2" | "square" | "portrait" | "story" | "landscape";
/** A frame preset of your own for `MaskEditor`: each side as a share of the image's side. */
export interface OutpaintFramePreset {
  id: string;
  label: string;
  frame: OutpaintPadding;
}
/** What `MaskEditor` hands to `onSubmit`. */
export interface MaskEditorResult {
  mode: MaskMode;
  prompt: string;
  /** Inpaint: the mask as a PNG data URL at the image's size, white where it should change. */
  mask?: string;
  /** Inpaint: the strokes behind the mask (image pixels). */
  strokes?: MaskStroke[];
  /** Outpaint: how far each side grows. */
  padding?: OutpaintPadding;
  /** The size of the result in pixels (the image plus padding). */
  size?: { width: number; height: number };
  /** Outpaint with `outpaintPresets` or `snapToPresets`: the id of the preset the padding matches. */
  preset?: string;
}
/** Methods on `MaskEditor`'s `ref`. */
export interface MaskEditorHandle {
  /** The current mask as a PNG data URL (white = change), or null before the image loaded. */
  toDataURL: () => string | null;
  toBlob: () => Promise<Blob | null>;
  undo: () => void;
  redo: () => void;
  clear: () => void;
}
export interface MaskEditorProps extends BaseProps {
  /** The image to edit (a URL or data URL of your own; the kit loads nothing else). */
  src: string;
  alt: string;
  /** The image's size in pixels, when known before it loads (the mask uses this size). */
  width?: number;
  height?: number;
  mode?: MaskMode;
  defaultMode?: MaskMode;
  onModeChange?: (mode: MaskMode) => void;
  /** The modes offered (default both; one hides the switch). */
  modes?: MaskMode[];
  prompt?: string;
  defaultPrompt?: string;
  onPromptChange?: (prompt: string) => void;
  promptLabel?: string;
  promptPlaceholder?: string;
  tool?: MaskTool;
  defaultTool?: MaskTool;
  onToolChange?: (tool: MaskTool) => void;
  /** Brush size in screen pixels (default 40). */
  brushSize?: number;
  defaultBrushSize?: number;
  onBrushSizeChange?: (size: number) => void;
  minBrushSize?: number;
  maxBrushSize?: number;
  /** The mask (controlled), e.g. to keep it while the editor closes. */
  strokes?: MaskStroke[];
  defaultStrokes?: MaskStroke[];
  onStrokesChange?: (strokes: MaskStroke[]) => void;
  padding?: OutpaintPadding;
  defaultPadding?: OutpaintPadding;
  /** `presetId` (with `outpaintPresets` or `snapToPresets`): the preset the padding matches, if any. */
  onPaddingChange?: (padding: OutpaintPadding, presetId?: string) => void;
  /**
   * Largest extension per side, as a share of that side (default 1 = 100 %). With
   * `outpaintPresets` it grows on its own to fit the largest preset.
   */
  maxPadding?: number;
  /** Frame presets offered in outpaint mode. */
  presets?: OutpaintPreset[];
  /**
   * Your own frame presets instead of the built-in ones (`presets`), e.g. exactly what your
   * server can extend: each side as a share of the image's side (`{ left: 0.5 }` adds half the
   * width on the left).
   */
  outpaintPresets?: OutpaintFramePreset[];
  /**
   * The frame only takes preset sizes: a dragged side snaps to the nearest preset (or back to no
   * extension) when let go, and the arrow keys on a handle jump to the next preset that way. The
   * chosen preset's `id` comes with `onPaddingChange` and `onSubmit`.
   */
  snapToPresets?: boolean;
  /** "Apply": gets the mask or padding; return a Promise to show a busy state until it settles. */
  onSubmit?: (result: MaskEditorResult) => void | Promise<unknown>;
  submitLabel?: string;
  onCancel?: () => void;
  cancelLabel?: string;
  /** More buttons before Cancel and Apply. */
  actions?: ReactNode;
  busy?: boolean;
  ref?: Ref<MaskEditorHandle>;
}
/** Where an overlay sits on the image: centre (0–1 of the image), width as a share of the image's width, degrees, opacity 0–1. */
export interface OverlayTransform {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  opacity: number;
  /**
   * Perspective: the overlay's size along its foreshortened axis, 0.1–1 (default 1 = flat on).
   * A round dial seen at an angle is an ellipse whose short axis is `squash` of its long one.
   */
  squash?: number;
  /**
   * Perspective: which way the overlay is foreshortened, −90…90° from its vertical axis (default
   * 0 = squashed top to bottom). The preview draws `rotate(tilt) scaleY(squash) rotate(−tilt)` on
   * `.tf-overlayed-art`, an affine stand-in for a surface turned away from the camera.
   */
  tilt?: number;
}
export interface OverlayEditorProps extends BaseProps {
  /** The image the overlay goes on. */
  src: string;
  alt: string;
  /** The overlay: a logo, a product face, a watch dial (transparent PNG or SVG). */
  overlay: string;
  /** Accessible name of the overlay (default "Overlay"). */
  overlayAlt?: string;
  value?: OverlayTransform;
  defaultValue?: Partial<OverlayTransform>;
  onChange?: (value: OverlayTransform) => void;
  /** How sure the placement is, 0–1 (e.g. from a detector), shown as a percentage. */
  confidence?: number;
  /** Below this confidence the overlay needs review (default 0.7). */
  reviewThreshold?: number;
  /** Marks it for review whatever the confidence. */
  needsReview?: boolean;
  /** Why it needs review, shown next to the badge. */
  reviewReason?: ReactNode;
  /** "Apply": return a Promise to show a busy state until it settles. */
  onApply?: (value: OverlayTransform) => void | Promise<unknown>;
  applyLabel?: string;
  /** Called after "Reset" put the overlay back to its start. */
  onReset?: () => void;
  actions?: ReactNode;
  busy?: boolean;
  /**
   * Shows the "Squash" and "Tilt" sliders (the value's `squash` and `tilt`), for overlays on
   * surfaces seen at an angle such as a watch face (default false). The preview always draws
   * `squash` and `tilt` when the value carries them.
   */
  perspective?: boolean;
  /** Shows the opacity slider (default true). */
  showOpacity?: boolean;
  /**
   * With `showOpacity={false}`: the overlay's opacity in the preview, 0–1 (default 1). The value's
   * `opacity` is left as it is.
   */
  previewOpacity?: number;
}
export type CreatorJobStatus = "queued" | "running" | "done" | "failed" | "cancelled";
export interface CreatorJob {
  id: string;
  /** What runs ("Character sheet · Mara"). */
  title: string;
  status: CreatorJobStatus;
  /** 0–1; leave out while the share is unknown (an indeterminate bar). */
  progress?: number;
  /** The current step ("Rendering side view"). */
  step?: string;
  /** A second line, e.g. the model. */
  subtitle?: string;
  /** Estimated cost in `currency`. */
  cost?: number;
  currency?: string;
  /** Why it failed. */
  error?: string;
  /** The result (or the job's page): makes the title a link. */
  href?: string;
  /** A small preview instead of the status icon. */
  thumbnail?: string;
  /** Set false where a job cannot be cancelled or retried. */
  canCancel?: boolean;
  canRetry?: boolean;
}
export interface JobTrayProps extends BaseProps {
  jobs: CreatorJob[];
  /** "panel" (default): a collapsible list; "pill": a button with the count for the top bar that opens the list. */
  variant?: "panel" | "pill";
  /** Heading (default "Jobs"). */
  title?: string;
  /** Panel: collapsed to its header (controlled). */
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Panel: fixed at the bottom right of the window, over the page. */
  floating?: boolean;
  /** Pill: the list is open (controlled). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Pill: which edge the list lines up with (default end). */
  align?: "start" | "end";
  /** Pill: render nothing while there are no jobs. */
  hideWhenEmpty?: boolean;
  onCancel?: (id: string) => void;
  onRetry?: (id: string) => void;
  /** Removes one finished job from the list. */
  onDismiss?: (id: string) => void;
  /** Shows "Clear finished" while some are done, failed or cancelled. */
  onClearFinished?: () => void;
  /** Default currency of the costs (default EUR). */
  currency?: string;
  emptyText?: string;
  /** Height of the list before it scrolls (CSS length). */
  maxHeight?: number | string;
  linkAs?: ElementType;
}
