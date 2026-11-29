"use client";
import * as React from "react";
import { useFormat, useLinkAs, useStrings } from "../context.js";
import { toZoned } from "../format.js";
import { MAIL_STRINGS } from "../strings.js";
import { Icon } from "../Icon.js";
import { cx } from "../cx.js";
import { moveFocus, useControlled, useId } from "../hooks.js";
import { Popover } from "./overlays.js";
import { Checkbox } from "./inputs.js";
import { Avatar, Badge, Button, IconButton } from "./foundation.js";
import { Menu } from "./feedback.js";
import { BulkActionBar } from "./common.js";
import { AgentMark } from "./chat.js";
import { TextField } from "./forms.js";
import { Drawer } from "./workspace.js";
import { KeyValue } from "./building-blocks.js";
import type {
  AccountSwitcherProps,
  AttachmentPreviewProps,
  InboxListItem,
  InboxListProps,
  MailThreadProps,
  MenuItem,
  SignatureEditorProps,
} from "./types.js";

/* ── Mail ── */
/** A "…" button with a menu of the app's own actions (used by the mail components). */
export function MoreMenu(p: {
  items: (MenuItem | "-")[];
  label: string;
  className?: string;
  align?: "start" | "end";
  /** A bare icon button, for chips (an attachment) that style their own buttons. */
  plain?: boolean;
}) {
  if (!p.items.length) return null;
  return (
    <Popover
      className={p.className}
      align={p.align ?? "end"}
      width={240}
      trigger={(s) =>
        p.plain ? (
          <button
            type="button"
            aria-label={p.label}
            title={p.label}
            aria-haspopup="menu"
            aria-expanded={s.open}
            onClick={s.toggle}
          >
            <Icon name="more" size={14} />
          </button>
        ) : (
          <IconButton
            icon="more"
            size="sm"
            variant="ghost"
            label={p.label}
            aria-haspopup="menu"
            aria-expanded={s.open}
            onClick={s.toggle}
          />
        )
      }
    >
      {(s) => <Menu items={p.items} label={p.label} autoFocus onClose={s.close} />}
    </Popover>
  );
}

/** "09:41" today, "Apr 14" this year, else the date; days in the provider's time zone. */
function useMailTime(now?: Date | string | number) {
  const { formatDate, timeZone } = useFormat();
  return (v: Date | string | number) => {
    const d = toZoned(v, timeZone);
    const n = toZoned(now ?? Date.now(), timeZone);
    const same = (a: Date, b: Date) =>
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate();
    if (same(d, n)) return formatDate(v, { hour: "numeric", minute: "2-digit" });
    if (d.getFullYear() === n.getFullYear())
      return formatDate(v, { day: "numeric", month: "short" });
    return formatDate(v, { day: "numeric", month: "short", year: "numeric" });
  };
}
/** `text` with the ranges (`[start, end)`) marked, as `Highlight` marks words. */
export function markRanges(text: string, ranges?: [number, number][]): React.ReactNode {
  if (!ranges || !ranges.length || !text) return text;
  const sorted = ranges
    .map(([a, b]) => [Math.max(0, Math.min(a, b)), Math.min(text.length, Math.max(a, b))] as const)
    .filter(([a, b]) => b > a)
    .sort((x, y) => x[0] - y[0]);
  const out: React.ReactNode[] = [];
  let at = 0;
  for (const [a, b] of sorted) {
    if (b <= at) continue;
    const from = Math.max(a, at);
    if (from > at) out.push(text.slice(at, from));
    out.push(<mark key={from}>{text.slice(from, b)}</mark>);
    at = b;
  }
  if (at < text.length) out.push(text.slice(at));
  return <span className="tf-highlight">{out}</span>;
}

type Account = AccountSwitcherProps["accounts"][number];

/** The element can be seen: rendered, not hidden, not inert and with a size. */
function seen(el: HTMLElement): boolean {
  if (!el.isConnected || el.closest("[inert]")) return false;
  for (let n: HTMLElement | null = el; n; n = n.parentElement)
    if (getComputedStyle(n).display === "none") return false;
  if (getComputedStyle(el).visibility === "hidden") return false;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0;
}
const accountValue = (a: Account) => a.id ?? a.address;

export function AccountSwitcher(p: AccountSwitcherProps) {
  const t = useStrings(MAIL_STRINGS);
  const uid = useId("acct");
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [active, setActive] = React.useState(0);
  const accounts = p.accounts || [];
  const needle = q.trim().toLowerCase();
  const list = accounts.filter(
    (a) =>
      !needle ||
      a.address.toLowerCase().includes(needle) ||
      (a.domain || "").toLowerCase().includes(needle),
  );
  // the entries in the order shown: "All inboxes" first, then the addresses (grouped by domain)
  const groups: { domain: string; items: Account[] }[] = [];
  if (p.groupByDomain)
    for (const a of list) {
      const d = a.domain || a.address.split("@")[1] || "";
      const g = groups.find((x) => x.domain === d);
      if (g) g.items.push(a);
      else groups.push({ domain: d, items: [a] });
    }
  else groups.push({ domain: "", items: list });
  const flat: (Account | null)[] = [null, ...groups.flatMap((g) => g.items)];
  const cur = accounts.find((a) => accountValue(a) === p.value);
  const optId = (i: number) => `${uid}-o${i}`;
  const highlight = React.useRef(p.onHighlight);
  highlight.current = p.onHighlight;
  // the entry under the pointer or the keys, reported so the app can load it ahead
  const at = flat[active];
  const activeKey = open && at !== undefined ? (at ? accountValue(at) : null) : undefined;
  React.useEffect(() => {
    if (activeKey !== undefined) highlight.current?.(activeKey);
  }, [activeKey]);
  React.useEffect(() => {
    if (!open) return;
    setQ("");
    const i = flat.findIndex((a) => (a ? accountValue(a) : null) === (p.value ?? null));
    setActive(i < 0 ? 0 : i);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- start on the current entry when opened
  }, [open]);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (!p.shortcut) return;
    // ⌘⇧A / Ctrl+Shift+A opens the switcher from anywhere: only the first one on the page that
    // can be seen (a desktop and a phone layout may both be mounted, one of them hidden)
    const k = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || !e.shiftKey || e.altKey || e.key.toLowerCase() !== "a")
        return;
      const first = Array.from(document.querySelectorAll<HTMLElement>("[data-acct-shortcut]")).find(
        seen,
      );
      if (!first || first !== triggerRef.current) return;
      e.preventDefault();
      setOpen(true);
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [p.shortcut]);
  const choose = (a: Account | null) => {
    p.onChange?.(a ? accountValue(a) : null);
    setOpen(false);
  };
  const option = (a: Account | null, i: number) => {
    const on = a ? accountValue(a) === p.value : p.value == null;
    return (
      <div
        key={a ? accountValue(a) : "*"}
        id={optId(i)}
        role="option"
        aria-selected={on}
        className={cx("tf-option", on && "on", i === active && "active")}
        onMouseDown={(e) => e.preventDefault()}
        onMouseEnter={() => setActive(i)}
        onClick={() => choose(a)}
      >
        {a ? (
          <>
            <span className="tf-option-text">
              <span className="tf-mono">{a.address}</span>
              {(a.note || (!p.groupByDomain && a.domain)) && (
                <small className={cx(a.note && "tf-acct-note", a.tone && "tone-" + a.tone)}>
                  {a.note || a.domain}
                </small>
              )}
            </span>
            {a.unread ? <span className="tf-nav-count">{a.unread}</span> : null}
          </>
        ) : (
          <>
            <Icon name="inbox" size={15} />
            <span className="tf-option-text">{p.allLabel || t.allInboxes}</span>
            {p.unread != null && <span className="tf-nav-count">{p.unread}</span>}
          </>
        )}
      </div>
    );
  };
  const sub = cur ? cur.note || cur.domain : t.addressCount(accounts.length);
  // the app's name for the trigger, followed by the line under the address (what is on screen
  // stays part of the name, WCAG 2.5.3)
  const label = typeof p.triggerLabel === "function" ? p.triggerLabel(cur ?? null) : p.triggerLabel;
  const named = label && sub ? `${label}, ${sub}` : label;
  let n = 1;
  return (
    <Popover
      style={p.style}
      className={p.className}
      width={320}
      open={open}
      onOpenChange={setOpen}
      trigger={(s) => (
        <button
          ref={triggerRef}
          type="button"
          className="tf-acct"
          aria-label={named}
          data-acct-shortcut={p.shortcut ? "" : undefined}
          onClick={s.toggle}
          aria-haspopup="dialog"
          aria-expanded={s.open}
          aria-keyshortcuts={p.shortcut ? "Meta+Shift+A Control+Shift+A" : undefined}
        >
          <span className="tf-option-text">
            <b className={cur ? "tf-mono" : undefined}>
              {cur ? cur.address : p.allLabel || t.allInboxes}
            </b>
            {/* a space between the lines for the accessible text (not drawn in the flex column) */}{" "}
            <small>{sub}</small>
          </span>
          <Icon name="chevronDown" size={14} />
        </button>
      )}
    >
      {() => (
        <div className="tf-col" style={{ gap: 8 }}>
          <label className="tf-search">
            <Icon name="search" size={15} />
            <input
              type="search"
              autoFocus
              role="combobox"
              aria-label={t.findAddress}
              aria-expanded
              aria-controls={uid + "-list"}
              aria-autocomplete="list"
              aria-activedescendant={flat[active] !== undefined ? optId(active) : undefined}
              placeholder={t.findAddress}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setActive(e.target.value.trim() ? 1 : 0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault();
                  const d = e.key === "ArrowDown" ? 1 : -1;
                  setActive((i) => (i + d + flat.length) % flat.length);
                } else if (e.key === "Home" && !q) {
                  e.preventDefault();
                  setActive(0);
                } else if (e.key === "End" && !q) {
                  e.preventDefault();
                  setActive(flat.length - 1);
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  const a = flat[active];
                  if (a !== undefined) choose(a);
                }
              }}
            />
          </label>
          <div
            className="tf-acct-list"
            id={uid + "-list"}
            role="listbox"
            aria-label={p.label || t.mailAddresses}
          >
            {option(null, 0)}
            {groups.map((g) =>
              p.groupByDomain ? (
                <div key={g.domain} role="group" aria-labelledby={`${uid}-g-${g.domain}`}>
                  <div
                    id={`${uid}-g-${g.domain}`}
                    className="tf-menu-label tf-acct-group"
                    role="presentation"
                  >
                    {g.domain}
                  </div>
                  {g.items.map((a) => option(a, n++))}
                </div>
              ) : (
                g.items.map((a) => option(a, n++))
              ),
            )}
            {list.length === 0 && needle && <p className="tf-acct-empty">{t.mailNoAddress}</p>}
          </div>
        </div>
      )}
    </Popover>
  );
}

/** The focusable control of a mail row (the link or button that opens it). */
const ROW_OPEN = ".tf-mailrow-open, button.tf-mailrow";

function rowById(root: HTMLElement | null, id: string | number): HTMLElement | null {
  if (!root) return null;
  for (const el of Array.from(root.querySelectorAll<HTMLElement>("[data-id]")))
    if (el.dataset.id === String(id))
      return el.matches(ROW_OPEN) ? el : el.querySelector<HTMLElement>(ROW_OPEN);
  return null;
}

export function InboxList(p: InboxListProps) {
  const t = useStrings(MAIL_STRINGS);
  const Link = useLinkAs(p.linkAs);
  const [checked, setCheckedInner] = useControlled<(string | number)[]>(
    p.checked,
    p.defaultChecked || [],
  );
  const setChecked = (
    ids: (string | number)[],
    info?: { id: string | number; checked: boolean; range: boolean },
  ) => {
    setCheckedInner(ids);
    p.onCheckedChange?.(ids, info);
  };
  const root = React.useRef<HTMLDivElement>(null);
  const anchor = React.useRef<string | number | null>(null);
  const shift = React.useRef(false);
  const pending = React.useRef<string | number | null>(null);
  const when = useMailTime(p.now);
  const items = p.items || [];
  const rich = !!(p.selectable || p.onStar || p.rowMenu || items.some((m) => m.href));

  // focus a row by id when `focusId` changes (after J/K, a move, a delete), also once it arrives
  React.useEffect(() => {
    pending.current = p.focusId ?? null;
  }, [p.focusId]);
  React.useEffect(() => {
    if (pending.current == null) return;
    const el = rowById(root.current, pending.current);
    if (!el) return;
    pending.current = null;
    el.focus({ preventScroll: true });
    el.scrollIntoView?.({ block: "nearest" });
  }, [p.focusId, p.items]);

  const onRowKey = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    moveFocus(e, root.current, ROW_OPEN, "vertical", false);
  };
  const hl = (m: InboxListItem) => m.highlight || {};
  const top = (m: InboxListItem) => (
    <>
      <span className="tf-mailrow-top">
        <b>{markRanges(m.from, hl(m).from)}</b>
        {m.attachments && <Icon name="paperclip" size={13} label={t.mailHasAttachments} />}
        <small className="tf-mono">{m.time ?? (m.date !== undefined ? when(m.date) : null)}</small>
      </span>
      <span className="tf-mailrow-subject">{markRanges(m.subject, hl(m).subject)}</span>
      <span className="tf-mailrow-snippet">
        {typeof m.snippet === "string" ? markRanges(m.snippet, hl(m).snippet) : m.snippet}
      </span>
      {(m.to || m.tags || m.agent || m.meta != null) && (
        <span className="tf-mailrow-tags">
          {m.to && <span className="tf-mono">{m.to}</span>}
          {m.agent && <Badge tone={m.agent.tone || "highlight"}>{m.agent.label}</Badge>}
          {(m.tags || []).map((tag) => (
            <Badge key={tag} tone="neutral" dot={false}>
              {tag}
            </Badge>
          ))}
          {m.meta}
        </span>
      )}
    </>
  );
  const dot = (m: InboxListItem) => (
    <span
      className="tf-mailrow-dot"
      role={m.unread ? "img" : undefined}
      aria-label={m.unread ? t.unread : undefined}
    />
  );
  const rootClass = cx(
    "tf-inboxlist",
    rich && "rich",
    p.density === "compact" && "compact",
    p.className,
  );
  if (!rich)
    return (
      <div
        ref={root}
        style={p.style}
        className={rootClass}
        role="list"
        aria-label={p.label}
        aria-busy={p.busy || undefined}
      >
        {items.map((m) => (
          <button
            key={m.id}
            type="button"
            role="listitem"
            data-id={m.id}
            className={cx("tf-mailrow", m.unread && "unread", m.id === p.selected && "on")}
            onClick={() => {
              p.onOpen && p.onOpen(m);
            }}
            onKeyDown={onRowKey}
          >
            {dot(m)}
            <span className="tf-mailrow-main">{top(m)}</span>
          </button>
        ))}
      </div>
    );
  const ids = items.map((m) => m.id);
  const tick = (m: InboxListItem, on: boolean) => {
    const range = shift.current && anchor.current != null && ids.includes(anchor.current);
    shift.current = false;
    let next: (string | number)[];
    if (range) {
      const a = ids.indexOf(anchor.current!),
        b = ids.indexOf(m.id);
      const span = new Set(ids.slice(Math.min(a, b), Math.max(a, b) + 1));
      next = on
        ? ids.filter((x) => span.has(x) || checked.includes(x))
        : checked.filter((x) => !span.has(x));
    } else
      next = on
        ? ids.filter((x) => x === m.id || checked.includes(x))
        : checked.filter((x) => x !== m.id);
    anchor.current = m.id;
    setChecked(next, { id: m.id, checked: on, range: !!range });
  };
  return (
    <div ref={root} style={p.style} className={rootClass}>
      {p.selectable && p.bulkActions && (
        <BulkActionBar
          floating={false}
          count={checked.length}
          label={t.mailMessageActions}
          onClear={() => setChecked([])}
          actions={p.bulkActions.map((a) => ({
            label: a.label,
            icon: a.icon,
            danger: a.danger,
            onClick: () => a.onClick(checked),
          }))}
        />
      )}
      <ul
        role="list"
        className="tf-inboxlist-rows"
        aria-label={p.label}
        aria-busy={p.busy || undefined}
      >
        {items.map((m) => {
          const on = checked.includes(m.id);
          const open = {
            className: "tf-mailrow-main tf-mailrow-open",
            "aria-current": m.id === p.selected ? ("true" as const) : undefined,
            onClick: () => p.onOpen?.(m),
            onKeyDown: onRowKey,
          };
          return (
            <li
              key={m.id}
              data-id={m.id}
              className={cx(
                "tf-mailrow",
                m.unread && "unread",
                m.id === p.selected && "on",
                on && "checked",
              )}
              onClickCapture={(e) => {
                // Shift on the checkbox ticks the range from the row ticked last
                if ((e.target as HTMLElement).closest?.(".tf-mailrow-check"))
                  shift.current = e.shiftKey;
              }}
            >
              {p.selectable ? (
                <Checkbox
                  className="tf-mailrow-check"
                  checked={on}
                  label={t.mailSelectMessage(m.subject)}
                  onChange={() => tick(m, !on)}
                />
              ) : (
                dot(m)
              )}
              {m.href ? (
                <Link href={m.href} {...open}>
                  {top(m)}
                </Link>
              ) : (
                <button type="button" {...open}>
                  {top(m)}
                </button>
              )}
              {p.selectable && m.unread && dot(m)}
              {p.onStar && (
                <button
                  type="button"
                  className={cx("tf-mailrow-star", m.starred && "on")}
                  aria-pressed={!!m.starred}
                  aria-label={m.starred ? t.mailUnstar(m.subject) : t.mailStar(m.subject)}
                  onClick={() => p.onStar?.(m, !m.starred)}
                >
                  <Icon name="star" size={16} />
                </button>
              )}
              {p.rowMenu && (
                <MoreMenu
                  className="tf-mailrow-more"
                  items={p.rowMenu(m)}
                  label={t.mailMessageMenu(m.subject)}
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function MailThread(p: MailThreadProps) {
  const t = useStrings(MAIL_STRINGS);
  const when = useMailTime();
  const messages = p.messages || [];
  const last = messages[messages.length - 1];
  const [open, setOpen] = useControlled<(string | number)[]>(
    p.open,
    p.defaultOpen ?? (last ? [last.id] : []),
    p.onOpenChange,
  );
  // a message that arrives opens; another conversation starts again with its newest open
  const seen = React.useRef<(string | number)[] | null>(null);
  const idsKey = messages.map((m) => String(m.id)).join("\u0000");
  React.useEffect(() => {
    const ids = messages.map((m) => m.id);
    const before = seen.current;
    seen.current = ids;
    if (!before) return;
    const added = ids.filter((id) => !before.includes(id));
    if (!added.length) return;
    if (added.length < ids.length) setOpen(open.concat(added.filter((id) => !open.includes(id))));
    else if (p.open === undefined) setOpen(ids.length ? [ids[ids.length - 1]!] : []);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the messages change
  }, [idsKey]);
  return (
    <div
      style={p.style}
      className={cx("tf-thread", p.className)}
      role={p.label ? "region" : undefined}
      aria-label={p.label}
    >
      {(p.subject || p.actions || p.menuItems) && (
        <div className="tf-thread-head">
          {p.subject && <h3 className="tf-thread-subject">{p.subject}</h3>}
          {(p.actions || (p.menuItems && p.menuItems.length > 0)) && (
            <div className="tf-thread-actions">
              {p.actions}
              {p.menuItems && <MoreMenu items={p.menuItems} label={t.mailThreadMenu} />}
            </div>
          )}
        </div>
      )}
      {p.unsubscribe && (
        <div className="tf-unsub" role="note">
          <Icon name="mail" size={16} />
          <span>
            {p.unsubscribe.sender ? t.mailNewsletterFrom(p.unsubscribe.sender) : t.mailNewsletter}
          </span>
          {p.unsubscribe.done ? (
            <span className="tf-unsub-done" aria-live="polite">
              <Icon name="check" size={14} />
              {t.mailUnsubscribed}
            </span>
          ) : (
            <Button
              size="sm"
              variant="secondary"
              disabled={p.unsubscribe.busy}
              onClick={p.unsubscribe.onUnsubscribe}
            >
              {t.mailUnsubscribe}
            </Button>
          )}
        </div>
      )}
      {p.before}
      {messages.map((m) => {
        const o = open.indexOf(m.id) > -1;
        return (
          <div
            key={m.id}
            data-id={m.id}
            className={cx("tf-threadmsg", o && "open", m.agent && "agent")}
          >
            <button
              type="button"
              className="tf-threadmsg-head"
              aria-expanded={o}
              onClick={() => {
                setOpen(o ? open.filter((x) => x !== m.id) : open.concat([m.id]));
              }}
            >
              {m.agent ? <AgentMark tint={m.tint} size={32} /> : <Avatar name={m.from} size={32} />}
              <span className="tf-option-text">
                <b>
                  {m.from}
                  {m.agentNote && <span className="tf-threadmsg-note">{" · " + m.agentNote}</span>}
                </b>
                <small>{o ? m.to : m.snippet}</small>
              </span>
              <small className="tf-mono">
                {m.time ?? (m.date !== undefined ? when(m.date) : null)}
              </small>
            </button>
            {o && (m.actions || (m.menuItems && m.menuItems.length > 0)) && (
              <div className="tf-threadmsg-bar">
                {m.actions}
                {m.menuItems && <MoreMenu items={m.menuItems} label={t.mailMessageMenu(m.from)} />}
              </div>
            )}
            {o && (
              <div className="tf-threadmsg-body">
                {m.before != null && <div className="tf-threadmsg-before">{m.before}</div>}
                {m.body}
                {m.attachments && (
                  <div className="tf-msg-attach">
                    {m.attachments.map((a) => {
                      const items = p.attachmentMenu?.(a, m) || [];
                      const chip = (
                        <>
                          <Icon name="paperclip" size={13} />
                          {a.name}
                          {a.size && <small>{a.size}</small>}
                        </>
                      );
                      return (
                        <span key={a.name} className="tf-attach-chip">
                          {a.href ? (
                            <a href={a.href} className="tf-attach-link">
                              {chip}
                            </a>
                          ) : (
                            chip
                          )}
                          {items.length > 0 && (
                            <MoreMenu plain items={items} label={t.mailAttachmentMenu(a.name)} />
                          )}
                        </span>
                      );
                    })}
                  </div>
                )}
                {m.after != null && <div className="tf-threadmsg-after">{m.after}</div>}
              </div>
            )}
          </div>
        );
      })}
      {p.after}
      {p.reply}
    </div>
  );
}

export function SignatureEditor(p: SignatureEditorProps) {
  const t = useStrings(MAIL_STRINGS);
  const v = useControlled<Record<string, string>>(p.value, p.defaultValue || {}, p.onChange),
    fields = p.fields || [
      { key: "name", label: t.colName },
      { key: "role", label: t.role },
      { key: "company", label: t.company },
      { key: "phone", label: t.phone },
      { key: "website", label: t.website },
    ];
  function set(k: string, x: string) {
    const n: Record<string, string> = Object.assign({}, v[0]);
    n[k] = x;
    v[1](n);
  }
  const own = typeof p.preview === "function" ? p.preview(v[0]) : p.preview;
  return (
    <div style={p.style} className={cx("tf-sig", p.className)}>
      <div
        className="tf-col"
        style={{
          gap: 12,
        }}
      >
        {fields.map((f) => (
          <TextField
            key={f.key}
            label={f.label}
            value={v[0][f.key] || ""}
            onChange={(e) => {
              set(f.key, e.target.value);
            }}
          />
        ))}
        {p.extra}
      </div>
      <div className="tf-sig-preview">
        <span
          className="tf-menu-label"
          style={{
            padding: 0,
          }}
        >
          {p.previewLabel || t.preview}
        </span>
        <div className="tf-paper tf-sig-paper">
          {p.preview !== undefined ? (
            own
          ) : (
            <>
              <p>—</p>
              <b>{v[0].name}</b>
              {v[0].role && <div>{v[0].role + (v[0].company ? " · " + v[0].company : "")}</div>}
              {v[0].phone && <div>{v[0].phone}</div>}
              {v[0].website && <div>{v[0].website}</div>}
            </>
          )}
          {p.note && <small>{p.note}</small>}
        </div>
      </div>
    </div>
  );
}

export function AttachmentPreview(p: AttachmentPreviewProps) {
  return (
    <Drawer
      style={p.style}
      className={p.className}
      title={p.name}
      subtitle={p.meta}
      onClose={p.onClose}
      width={p.width || 820}
      inline={p.inline}
    >
      <div className="tf-attprev">
        <div className="tf-attprev-doc">{p.children}</div>
        <div
          className="tf-col"
          style={{
            gap: 16,
          }}
        >
          {p.facts && <KeyValue items={p.facts} />}
          {p.found}
          {p.actions && (
            <div
              className="tf-col"
              style={{
                gap: 8,
              }}
            >
              {p.actions}
            </div>
          )}
        </div>
      </div>
    </Drawer>
  );
}

/* ── App chrome ── */
