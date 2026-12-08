"use client";
/**
 * Creator: posts for apps that make social content. PostCard (a post in its format with status,
 * caption counter, schedule and disclosure), PostPreview (the post in a phone frame as the channel
 * shows it, or the profile grid), ContentCalendar (a month of thumbnails, drag to reschedule) and
 * ReelPlayer (a 9:16 video tile with the generation states of AssetCard).
 */
import * as React from "react";
import { cx } from "../cx.js";
import { useFormat, useLinkAs, useStrings, useTimeZone } from "../context.js";
import { fromZoned, toZoned } from "../format.js";
import { CREATOR_POSTS_STRINGS } from "../strings.js";
import { Icon } from "../Icon.js";
import { registerIcons, type IconName } from "../icons.js";
import { badgeCheck, bookmark, gripVertical, messageCircle, reel, story } from "../icon-library.js";
import { useControlled, useId, useWidth } from "../hooks.js";
import { useMotion } from "../motion.js";
import { Avatar, Badge, IconButton } from "./foundation.js";
import { Segmented } from "./forms.js";
import { Checkbox } from "./inputs.js";
import { Spinner } from "./building-blocks.js";
import { calendarRange } from "./calendar.js";
import type {
  ContentCalendarProps,
  ContentEntry,
  CreatorPost,
  PostCardProps,
  PostFormat,
  PostPreviewProps,
  PostStatus,
  ReelPlayerProps,
  ReelState,
} from "./types.js";

// icons of these components that come from the icon library
registerIcons({ badgeCheck, bookmark, gripVertical, messageCircle, reel, story });

/* ── Shared ── */
const FORMAT_ICON: Record<PostFormat, IconName> = {
  feed: "image",
  square: "grid",
  story: "story",
  reel: "reel",
};
const STATUS_TONE: Record<PostStatus, "neutral" | "signal" | "info" | "running" | "ok" | "danger"> =
  {
    draft: "neutral",
    review: "signal",
    scheduled: "info",
    publishing: "running",
    live: "ok",
    failed: "danger",
  };

function useStatusWord() {
  const t = useStrings(CREATOR_POSTS_STRINGS);
  return (s: PostStatus) =>
    ({
      draft: t.postDraft,
      review: t.postReview,
      scheduled: t.postScheduled,
      publishing: t.postPublishing,
      live: t.postLive,
      failed: t.postFailed,
    })[s];
}
function useFormatWord() {
  const t = useStrings(CREATOR_POSTS_STRINGS);
  return (f: PostFormat) =>
    ({ feed: t.postFeed, square: t.postSquare, story: t.postStory, reel: t.postReel })[f];
}

/** Counts what a person sees as one character (emoji and accents count once). */
export function captionLength(text: string): number {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    let n = 0;
    for (const _ of new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)) n++;
    return n;
  }
  return Array.from(text).length;
}

function PostMedia(p: { post: CreatorPost; label: string }) {
  const f = p.post.format || "feed";
  return p.post.media ? (
    <img src={p.post.media} alt={p.post.alt ?? ""} loading="lazy" draggable={false} />
  ) : (
    <span className="tf-post-empty" aria-hidden>
      <Icon name={FORMAT_ICON[f]} size={22} />
      <span>{p.label}</span>
    </span>
  );
}

/* ── PostCard ── */
export function PostCard(p: PostCardProps) {
  const t = useStrings(CREATOR_POSTS_STRINGS);
  const { formatDate, formatNumber } = useFormat();
  const statusWord = useStatusWord();
  const formatWord = useFormatWord();
  const Link = useLinkAs(p.linkAs);
  const uid = useId("post");
  const post = p.post;
  const format = post.format || "feed";
  const status = post.status || "draft";
  const max = p.maxCaption ?? 2200;
  const caption = post.caption ?? "";
  const len = captionLength(caption);
  const over = len > max;
  const [selected, setSelected] = useControlled<boolean>(
    p.selected,
    p.defaultSelected ?? false,
    p.onSelectedChange,
  );
  const ad = post.ad === true ? t.postAd : post.ad || null;
  const when = post.status === "live" ? (post.publishedAt ?? post.scheduledAt) : post.scheduledAt;
  const whenText =
    when !== undefined
      ? formatDate(when, {
          weekday: "short",
          day: "numeric",
          month: "short",
          hour: "numeric",
          minute: "2-digit",
        })
      : null;
  const name = `${formatWord(format)}, ${statusWord(status)}`;
  const media = <PostMedia post={post} label={formatWord(format)} />;
  const opener = p.href ? (
    <Link href={p.href} className="tf-postcard-open" aria-labelledby={uid + "-t"} />
  ) : p.onOpen ? (
    <button
      type="button"
      className="tf-postcard-open"
      aria-labelledby={uid + "-t"}
      onClick={p.onOpen}
    />
  ) : null;
  return (
    <article
      className={cx(
        "tf-postcard",
        "fmt-" + format,
        "is-" + status,
        selected && "selected",
        opener && "clickable",
        p.surface && "tf-" + p.surface,
        p.className,
      )}
      style={p.style}
      aria-labelledby={uid + "-t"}
    >
      {/* the whole card opens the post: one link or button stretched over it (no nesting), the
          checkbox, links and actions sit above it */}
      {opener}
      <div className="tf-postcard-media">
        {media}
        <span className="tf-postcard-format" aria-hidden>
          <Icon name={FORMAT_ICON[format]} size={14} />
          {formatWord(format)}
        </span>
        {p.selectable && (
          <span className="tf-postcard-select">
            <Checkbox
              label={t.postSelect}
              checked={selected}
              onChange={(e) => setSelected(e.target.checked)}
            />
          </span>
        )}
        {status === "publishing" && (
          <span className="tf-postcard-busy">
            <Spinner label={statusWord(status)} />
          </span>
        )}
      </div>
      <div className="tf-postcard-body">
        <div className="tf-postcard-head">
          <span id={uid + "-t"} className="tf-sr-only">
            {name}
          </span>
          {post.channel && (
            <span className="tf-postcard-channel">
              {post.channel.icon && <Icon name={post.channel.icon} size={14} />}
              <span>{post.channel.label}</span>
            </span>
          )}
          <Badge tone={STATUS_TONE[status]} dot>
            {statusWord(status)}
          </Badge>
        </div>
        {caption ? (
          <p className="tf-postcard-caption">{caption}</p>
        ) : (
          <p className="tf-postcard-caption empty">{t.postNoCaption}</p>
        )}
        <div className="tf-postcard-meta">
          {whenText && (
            <span className="tf-postcard-when">
              <Icon name="clock" size={14} />
              <span>
                {status === "live" ? t.postPublishedAt(whenText) : t.postScheduledFor(whenText)}
              </span>
            </span>
          )}
          {ad && <span className="tf-postcard-ad">{ad}</span>}
          {p.showCaptionCount !== false && (
            <span
              className={cx("tf-postcard-count", over && "over")}
              aria-label={t.postCaptionCount(formatNumber(len), formatNumber(max))}
            >
              {formatNumber(len)}/{formatNumber(max)}
            </span>
          )}
        </div>
        {status === "failed" && post.error && (
          <p className="tf-postcard-error" role="alert">
            {post.error}
          </p>
        )}
        {p.actions && <div className="tf-postcard-actions">{p.actions}</div>}
      </div>
    </article>
  );
}

/* ── PostPreview ── */
function useCaptionFold(caption: string, limit: number) {
  const [open, setOpen] = React.useState(false);
  const long = captionLength(caption) > limit;
  const shown = !long || open ? caption : Array.from(caption).slice(0, limit).join("").trimEnd();
  return { open, setOpen, long, shown };
}

export function PostPreview(p: PostPreviewProps) {
  const t = useStrings(CREATOR_POSTS_STRINGS);
  const formatWord = useFormatWord();
  const post = p.post;
  const format = post.format || "feed";
  const tall = format === "story" || format === "reel";
  const [view, setView] = useControlled<"post" | "grid">(
    p.view,
    p.defaultView ?? "post",
    p.onViewChange,
  );
  const caption = post.caption ?? "";
  const fold = useCaptionFold(caption, p.captionPreview ?? 90);
  const ad = post.ad === true ? t.postAd : post.ad || null;
  const account = p.account;
  const grid = React.useMemo(() => {
    const rest = (p.posts || []).filter((x) => x.id !== post.id);
    return [post, ...rest];
  }, [p.posts, post]);

  const head = (
    <div className="tf-postpv-head">
      <Avatar name={account.name} src={account.avatar} size={28} />
      <span className="tf-postpv-who">
        <b>
          {account.name}
          {account.verified && (
            <span className="tf-postpv-verified" role="img" aria-label={t.postVerified}>
              <Icon name="badgeCheck" size={14} />
            </span>
          )}
        </b>
        {ad ? <small>{ad}</small> : account.subtitle ? <small>{account.subtitle}</small> : null}
      </span>
      <Icon name="more" size={18} className="tf-postpv-more" />
    </div>
  );
  const captionBlock = caption ? (
    <p className="tf-postpv-caption">
      <b>{account.name}</b> {fold.shown}
      {fold.long && !fold.open && "… "}
      {fold.long && (
        <button
          type="button"
          className="tf-linkbtn"
          aria-expanded={fold.open}
          onClick={() => fold.setOpen(!fold.open)}
        >
          {fold.open ? t.postLess : t.postMore}
        </button>
      )}
    </p>
  ) : null;
  const actionsRow = (
    <div className="tf-postpv-actions" aria-hidden>
      <Icon name="heart" size={20} />
      <Icon name="messageCircle" size={20} />
      <Icon name="send" size={20} />
      <span className="tf-postpv-spacer" />
      {!tall && <Icon name="bookmark" size={20} />}
    </div>
  );

  return (
    <div className={cx("tf-postpv", p.className)} style={p.style}>
      {p.showViewSwitch !== false && (
        <Segmented
          size="sm"
          block
          label={t.postPreviewView}
          value={view}
          onChange={(v) => setView(v as "post" | "grid")}
          options={[
            { value: "post", label: t.postPreviewPost },
            { value: "grid", label: t.postPreviewGrid },
          ]}
        />
      )}
      <div
        className={cx("tf-postpv-phone", tall && view === "post" && "tall")}
        role="group"
        aria-label={
          view === "grid" ? t.postProfileGrid(account.name) : t.postPreviewOf(formatWord(format))
        }
      >
        {view === "grid" ? (
          <div className="tf-postpv-profile">
            <div className="tf-postpv-profile-head">
              <Avatar name={account.name} src={account.avatar} size={48} />
              <span className="tf-postpv-who">
                <b>{account.name}</b>
                {account.subtitle && <small>{account.subtitle}</small>}
              </span>
            </div>
            <ul className="tf-postpv-grid">
              {grid.map((x) => (
                <li
                  key={x.id}
                  className={cx("tf-postpv-cell", x.id === post.id && "current")}
                  aria-current={x.id === post.id ? "true" : undefined}
                >
                  {x.media ? (
                    <img src={x.media} alt={x.alt ?? ""} loading="lazy" draggable={false} />
                  ) : (
                    <span className="tf-post-empty" aria-hidden>
                      <Icon name={FORMAT_ICON[x.format || "feed"]} size={16} />
                    </span>
                  )}
                  {(x.format === "reel" || x.format === "story") && (
                    <span className="tf-postpv-cell-kind" aria-hidden>
                      <Icon name={FORMAT_ICON[x.format]} size={12} />
                    </span>
                  )}
                  {x.id === post.id && <span className="tf-sr-only">{t.postThisPost}</span>}
                </li>
              ))}
            </ul>
          </div>
        ) : tall ? (
          <div className="tf-postpv-story">
            <div className="tf-postpv-media">
              <PostMedia post={post} label={formatWord(format)} />
            </div>
            <div className="tf-postpv-overlay top">
              {format === "story" && <span className="tf-postpv-bars" aria-hidden />}
              {head}
            </div>
            <div className="tf-postpv-overlay bottom">
              {captionBlock}
              {format === "reel" ? (
                actionsRow
              ) : (
                <div className="tf-postpv-reply" aria-hidden>
                  <span>{t.postSendMessage}</span>
                  <Icon name="heart" size={18} />
                  <Icon name="send" size={18} />
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="tf-postpv-feed">
            {head}
            <div className={cx("tf-postpv-media", "fmt-" + format)}>
              <PostMedia post={post} label={formatWord(format)} />
            </div>
            {actionsRow}
            {captionBlock}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── ContentCalendar ── */
const addDays = (d: Date, n: number) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);

/** First day of the week for a locale (0 Sunday … 6 Saturday), Monday when unknown. */
export function weekStartOf(locale: string): number {
  try {
    const loc = new Intl.Locale(locale) as Intl.Locale & {
      getWeekInfo?: () => { firstDay: number };
      weekInfo?: { firstDay: number };
    };
    const info = loc.getWeekInfo?.() ?? loc.weekInfo;
    if (info) return info.firstDay % 7;
  } catch {
    // unknown locale
  }
  return 1;
}

interface Moving {
  id: string;
  /** Wall-clock day the entry would land on. */
  to: Date;
}

export function ContentCalendar(p: ContentCalendarProps) {
  const t = useStrings(CREATOR_POSTS_STRINGS);
  const statusWord = useStatusWord();
  const { formatDate, locale } = useFormat();
  const tz = useTimeZone();
  const zoned = (v: Date | string | number) => toZoned(v instanceof Date ? v : new Date(v), tz);
  const uid = useId("ccal");
  const first = p.weekStartsOn ?? weekStartOf(locale);
  const nowWall = zoned(p.now ?? Date.now());
  const [rawMonth, setRawMonth] = useControlled<Date>(
    p.month,
    p.defaultMonth ?? (p.now !== undefined ? new Date(p.now) : new Date()),
    p.onMonthChange,
  );
  const month = startOfMonth(zoned(rawMonth));
  const [selected, setSelected] = useControlled<string | null>(
    p.selected,
    p.defaultSelected ?? null,
    p.onSelect ? (id) => p.onSelect?.(id) : undefined,
  );
  const [ref, width] = useWidth<HTMLDivElement>(undefined, 1024);
  const view = p.view && p.view !== "auto" ? p.view : width < 640 ? "agenda" : "month";
  const max = p.maxPerDay ?? 2;

  // entries by wall-clock day
  const byDay = React.useMemo(() => {
    const m = new Map<string, { e: ContentEntry; at: Date }[]>();
    for (const e of p.entries) {
      const at = toZoned(e.date instanceof Date ? e.date : new Date(e.date), tz);
      const k = dayKey(at);
      if (!m.has(k)) m.set(k, []);
      m.get(k)!.push({ e, at });
    }
    for (const list of m.values()) list.sort((a, b) => a.at.getTime() - b.at.getTime());
    return m;
  }, [p.entries, tz]);
  const find = (id: string) => {
    for (const list of byDay.values()) for (const x of list) if (x.e.id === id) return x;
    return undefined;
  };

  // moving: by pointer (drag) or keyboard (pick up, arrows, drop)
  const [moving, setMoving] = React.useState<Moving | null>(null);
  const [announce, setAnnounce] = React.useState("");
  const drag = React.useRef<{ id: string; x: number; y: number; on: boolean } | null>(null);
  const canMove = !!p.onMove;
  const dayLong = (d: Date) =>
    formatDate(fromZoned(d, tz), { weekday: "long", day: "numeric", month: "long" });
  const drop = (id: string, to: Date) => {
    const item = find(id);
    if (!item) return;
    if (dayKey(item.at) !== dayKey(to)) {
      const next = new Date(to);
      next.setHours(item.at.getHours(), item.at.getMinutes(), item.at.getSeconds(), 0);
      p.onMove?.(id, fromZoned(next, tz));
      setAnnounce(t.ccalMoved(dayLong(to)));
    } else setAnnounce(t.ccalMoveCancelled);
  };
  const dayAt = (x: number, y: number): Date | null => {
    const el = (typeof document !== "undefined" ? document.elementFromPoint(x, y) : null)?.closest(
      "[data-ccal-day]",
    );
    const v = el?.getAttribute("data-ccal-day");
    if (!v) return null;
    const [yy, mm, dd] = v.split("-").map(Number);
    return new Date(yy!, mm! - 1, dd!);
  };
  const pointerHandlers = (id: string) =>
    canMove
      ? {
          onPointerDown: (e: React.PointerEvent) => {
            if (e.button !== 0) return;
            drag.current = { id, x: e.clientX, y: e.clientY, on: false };
          },
          onPointerMove: (e: React.PointerEvent) => {
            const d = drag.current;
            if (!d || d.id !== id) return;
            if (!d.on && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
            if (!d.on) {
              d.on = true;
              (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
            }
            const to = dayAt(e.clientX, e.clientY);
            if (to) setMoving({ id, to });
          },
          onPointerUp: () => {
            const d = drag.current;
            drag.current = null;
            if (d?.on && moving) {
              drop(moving.id, moving.to);
              setMoving(null);
            }
          },
          onPointerCancel: () => {
            drag.current = null;
            setMoving(null);
          },
        }
      : {};
  const keyHandler = (id: string, at: Date) => (e: React.KeyboardEvent) => {
    if (!canMove) return;
    if (moving?.id === id) {
      const step: Record<string, number> = {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -7,
        ArrowDown: 7,
      };
      if (e.key in step) {
        e.preventDefault();
        const to = addDays(moving.to, step[e.key]!);
        setMoving({ id, to });
        setAnnounce(dayLong(to));
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        drop(id, moving.to);
        setMoving(null);
      } else if (e.key === "Escape") {
        e.preventDefault();
        setMoving(null);
        setAnnounce(t.ccalMoveCancelled);
      }
      return;
    }
    if (e.key === " ") {
      e.preventDefault();
      setMoving({ id, to: at });
      setAnnounce(t.ccalPickedUp);
    }
  };
  // a click right after a drag does not select
  const wasDrag = React.useRef(false);
  React.useEffect(() => {
    if (moving && drag.current?.on) wasDrag.current = true;
  }, [moving]);

  const entryLabel = (x: { e: ContentEntry; at: Date }) =>
    [
      x.e.title,
      formatDate(fromZoned(x.at, tz), { hour: "numeric", minute: "2-digit" }),
      statusWord(x.e.status || "draft"),
    ]
      .filter(Boolean)
      .join(", ");

  const thumb = (x: { e: ContentEntry; at: Date }, small?: boolean) => {
    const status = x.e.status || "draft";
    const isMoving = moving?.id === x.e.id;
    return (
      <button
        key={x.e.id}
        type="button"
        className={cx(
          "tf-ccal-thumb",
          small && "sm",
          selected === x.e.id && "on",
          isMoving && "moving",
          canMove && "movable",
        )}
        aria-label={entryLabel(x)}
        aria-pressed={selected === x.e.id}
        aria-describedby={canMove ? uid + "-hint" : undefined}
        onClick={() => {
          if (wasDrag.current) {
            wasDrag.current = false;
            return;
          }
          setSelected(x.e.id);
        }}
        onKeyDown={keyHandler(x.e.id, x.at)}
        onBlur={() => {
          if (moving?.id === x.e.id && !drag.current) setMoving(null);
        }}
        {...pointerHandlers(x.e.id)}
      >
        {x.e.media ? (
          <img src={x.e.media} alt="" loading="lazy" draggable={false} />
        ) : (
          <span className="tf-post-empty" aria-hidden>
            <Icon name={FORMAT_ICON[x.e.format || "feed"]} size={14} />
          </span>
        )}
        <span className={cx("tf-ccal-dot", "is-" + status)} aria-hidden />
      </button>
    );
  };

  const nav = (
    <div className="tf-ccal-bar">
      <IconButton
        icon="chevronLeft"
        variant="ghost"
        size="sm"
        label={t.ccalPrevMonth}
        onClick={() =>
          setRawMonth(fromZoned(new Date(month.getFullYear(), month.getMonth() - 1, 1), tz))
        }
      />
      <h3 className="tf-ccal-title" id={uid + "-title"} aria-live="polite">
        {formatDate(fromZoned(new Date(month.getFullYear(), month.getMonth(), 15), tz), {
          month: "long",
          year: "numeric",
        })}
      </h3>
      <IconButton
        icon="chevronRight"
        variant="ghost"
        size="sm"
        label={t.ccalNextMonth}
        onClick={() =>
          setRawMonth(fromZoned(new Date(month.getFullYear(), month.getMonth() + 1, 1), tz))
        }
      />
      <button
        type="button"
        className="tf-btn tf-btn-ghost tf-btn-sm"
        onClick={() => setRawMonth(fromZoned(startOfMonth(nowWall), tz))}
      >
        {t.ccalToday}
      </button>
      {p.onCreate && view === "agenda" && (
        <IconButton
          icon="plus"
          variant="soft"
          size="sm"
          label={t.ccalNewPost}
          onClick={() =>
            p.onCreate?.(
              fromZoned(
                month.getMonth() === nowWall.getMonth() &&
                  month.getFullYear() === nowWall.getFullYear()
                  ? new Date(nowWall.getFullYear(), nowWall.getMonth(), nowWall.getDate())
                  : month,
                tz,
              ),
            )
          }
        />
      )}
    </div>
  );

  const hint = canMove ? (
    <p id={uid + "-hint"} className="tf-sr-only">
      {t.ccalMoveHint}
    </p>
  ) : null;
  const live = (
    <span className="tf-sr-only" aria-live="assertive">
      {announce}
    </span>
  );

  if (view === "agenda") {
    const days: Date[] = [];
    for (let d = new Date(month); d.getMonth() === month.getMonth(); d = addDays(d, 1))
      if (byDay.has(dayKey(d)) || (moving && dayKey(moving.to) === dayKey(d)))
        days.push(new Date(d));
    return (
      <div ref={ref} className={cx("tf-ccal", "is-agenda", p.className)} style={p.style}>
        {nav}
        {hint}
        {live}
        {days.length === 0 ? (
          <p className="tf-ccal-empty">{p.emptyText ?? t.ccalNothingPlanned}</p>
        ) : (
          <ol className="tf-ccal-agenda" aria-labelledby={uid + "-title"}>
            {days.map((d) => {
              const k = dayKey(d);
              const list = byDay.get(k) || [];
              const target = moving && dayKey(moving.to) === k;
              return (
                <li
                  key={k}
                  className={cx("tf-ccal-agenda-day", target && "target")}
                  data-ccal-day={k}
                >
                  <h4 className={cx(dayKey(nowWall) === k && "today")}>{dayLong(d)}</h4>
                  <ul>
                    {list.map((x) => (
                      <li key={x.e.id} className="tf-ccal-row">
                        {thumb(x, true)}
                        <span className="tf-ccal-row-text">
                          <b>{x.e.title || statusWord(x.e.status || "draft")}</b>
                          <small>
                            {formatDate(fromZoned(x.at, tz), {
                              hour: "numeric",
                              minute: "2-digit",
                            })}
                            {" · "}
                            {statusWord(x.e.status || "draft")}
                          </small>
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    );
  }

  const range = calendarRange("month", month, first);
  const weeks: Date[][] = [];
  for (let w = 0; w < 6; w++) {
    const row: Date[] = [];
    for (let i = 0; i < 7; i++) row.push(addDays(range.start, w * 7 + i));
    // drop a sixth week that lies wholly in the next month
    if (w === 5 && row[0]!.getMonth() !== month.getMonth()) break;
    weeks.push(row);
  }
  const weekdays = weeks[0]!.map((d) => formatDate(fromZoned(d, tz), { weekday: "short" }));
  return (
    <div ref={ref} className={cx("tf-ccal", p.className)} style={p.style}>
      {nav}
      {hint}
      {live}
      <div className="tf-ccal-grid" role="grid" aria-labelledby={uid + "-title"}>
        <div className="tf-ccal-week head" role="row">
          {weekdays.map((w, i) => (
            <span key={i} role="columnheader" className="tf-ccal-wd">
              {w}
            </span>
          ))}
        </div>
        {weeks.map((row) => (
          <div key={dayKey(row[0]!)} className="tf-ccal-week" role="row">
            {row.map((d) => {
              const k = dayKey(d);
              const list = byDay.get(k) || [];
              const out = d.getMonth() !== month.getMonth();
              const isToday = dayKey(nowWall) === k;
              const target = moving && dayKey(moving.to) === k;
              const shown = list.slice(0, max);
              const more = list.length - shown.length;
              return (
                <div
                  key={k}
                  role="gridcell"
                  className={cx(
                    "tf-ccal-day",
                    out && "out",
                    isToday && "today",
                    target && "target",
                  )}
                  data-ccal-day={k}
                >
                  <span className="tf-ccal-num" aria-hidden>
                    {d.getDate()}
                  </span>
                  <span className="tf-sr-only">
                    {dayLong(d) + (list.length ? ", " + t.ccalPostsCount(list.length) : "")}
                  </span>
                  <div className="tf-ccal-thumbs">
                    {shown.map((x) => thumb(x))}
                    {more > 0 && (
                      <button
                        type="button"
                        className="tf-ccal-more"
                        aria-label={t.ccalMore(more)}
                        onClick={() => p.onDayOpen?.(fromZoned(d, tz))}
                      >
                        +{more}
                      </button>
                    )}
                    {list.length === 0 && !out && p.onCreate && (
                      <button
                        type="button"
                        className="tf-ccal-add"
                        aria-label={t.ccalAddOn(dayLong(d))}
                        onClick={() => p.onCreate?.(fromZoned(d, tz))}
                      >
                        <Icon name="plus" size={16} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── ReelPlayer ── */
const clock = (s: number) => {
  if (!Number.isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${String(r).padStart(2, "0")}`;
};

export function ReelPlayer(p: ReelPlayerProps) {
  const t = useStrings(CREATOR_POSTS_STRINGS);
  const uid = useId("reel");
  const motion = useMotion();
  const video = React.useRef<HTMLVideoElement | null>(null);
  const state: ReelState = p.state ?? (p.src ? "ready" : "queued");
  const ready = state === "ready" && !!p.src;
  const [playing, setPlaying] = React.useState(false);
  const [muted, setMuted] = useControlled<boolean>(
    p.muted,
    p.defaultMuted ?? true,
    p.onMutedChange,
  );
  const [time, setTime] = React.useState(0);
  const [duration, setDuration] = React.useState(p.duration ?? 0);
  React.useEffect(() => {
    if (p.duration) setDuration(p.duration);
  }, [p.duration]);
  // muted autoplay only, and never with reduced motion
  const autoPlay = !!p.autoPlay && muted && motion !== "off";
  const stateWord = {
    queued: t.reelQueued,
    generating: t.reelGenerating,
    ready: t.reelReady,
    failed: t.reelFailed,
  }[state];
  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      const r = v.play?.();
      if (r && typeof r.catch === "function") r.catch(() => setPlaying(false));
    } else v.pause?.();
  };
  const watermark = p.watermark === true ? t.reelWatermark : p.watermark || null;
  return (
    <article
      className={cx("tf-reel", "tf-asset", state === "ready" ? "done" : state, p.className)}
      style={p.style}
      aria-labelledby={uid + "-t"}
      aria-busy={state === "queued" || state === "generating" || undefined}
    >
      <div className="tf-reel-media tf-asset-media">
        {ready ? (
          <>
            <video
              ref={video}
              src={p.src}
              poster={p.poster}
              muted={muted}
              loop={p.loop ?? true}
              playsInline
              autoPlay={autoPlay}
              preload="metadata"
              aria-label={p.title}
              onPlay={() => {
                setPlaying(true);
                p.onPlay?.();
              }}
              onPause={() => setPlaying(false)}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => {
                if (!p.duration && Number.isFinite(e.currentTarget.duration))
                  setDuration(e.currentTarget.duration);
              }}
            />
            <button
              type="button"
              className={cx("tf-reel-big", playing && "hidden")}
              aria-label={playing ? t.reelPause : t.reelPlay}
              onClick={toggle}
              tabIndex={playing ? -1 : 0}
            >
              <Icon name={playing ? "pause" : "play"} size={22} />
            </button>
            <div className="tf-reel-bar">
              <IconButton
                icon={playing ? "pause" : "play"}
                label={playing ? t.reelPause : t.reelPlay}
                variant="ghost"
                size="sm"
                onClick={toggle}
              />
              <input
                type="range"
                className="tf-reel-seek"
                min={0}
                max={duration || 0}
                step={0.1}
                value={Math.min(time, duration || 0)}
                aria-label={t.reelSeek}
                aria-valuetext={t.reelTime(clock(time), clock(duration))}
                style={
                  {
                    "--pct": duration ? `${(Math.min(time, duration) / duration) * 100}%` : "0%",
                  } as React.CSSProperties
                }
                onChange={(e) => {
                  const v = video.current;
                  const n = Number(e.target.value);
                  if (v) v.currentTime = n;
                  setTime(n);
                }}
              />
              <span className="tf-reel-time tf-mono" aria-hidden>
                {clock(time)} / {clock(duration)}
              </span>
              <IconButton
                icon={muted ? "volumeOff" : "volume"}
                label={muted ? t.reelUnmute : t.reelMute}
                variant="ghost"
                size="sm"
                onClick={() => setMuted(!muted)}
              />
            </div>
          </>
        ) : (
          <>
            {p.poster && state !== "failed" && (
              <img
                className={cx("tf-reel-poster", state === "ready" && "full")}
                src={p.poster}
                alt=""
                draggable={false}
              />
            )}
            {state !== "ready" && (
              <div className="tf-asset-placeholder">
                {state === "generating" ? (
                  <Spinner label={stateWord} />
                ) : (
                  <Icon name={state === "failed" ? "x" : "clock"} size={22} />
                )}
                <span>{state === "failed" ? p.error || stateWord : stateWord}</span>
              </div>
            )}
          </>
        )}
        {watermark && ready && (
          <span className="tf-asset-mark">
            <Badge tone="neutral">{watermark}</Badge>
          </span>
        )}
        {!ready && duration > 0 && (
          <span className="tf-reel-duration tf-mono" aria-hidden>
            {clock(duration)}
          </span>
        )}
      </div>
      <div className="tf-asset-head">
        <b id={uid + "-t"}>{p.title}</b>
        <Badge
          tone={
            { queued: "neutral", generating: "info", ready: "success", failed: "danger" }[state] as
              "neutral" | "info" | "success" | "danger"
          }
          dot
        >
          {stateWord}
        </Badge>
      </div>
      {(p.meta || duration > 0) && (
        <div className="tf-asset-meta">
          <span className="tf-asset-info">
            {p.meta}
            {p.meta && duration > 0 ? " · " : ""}
            {duration > 0 ? t.reelDuration(clock(duration)) : ""}
          </span>
        </div>
      )}
      {p.actions && <div className="tf-asset-actions">{p.actions}</div>}
    </article>
  );
}
