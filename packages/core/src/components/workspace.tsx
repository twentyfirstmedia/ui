"use client";

import * as React from "react";
import { leaving, usePresence } from "../presence.js";
import { useFormat, useLinkAs, useStrings } from "../context.js";
import { DaySeparator } from "./common.js";
import { WORKSPACE_STRINGS } from "../strings.js";
import { Icon } from "../Icon.js";
import { useControlled, useScrollFocus, useTrap } from "../hooks.js";
import { cx } from "../cx.js";
import { invoiceTotals } from "../invoice.js";
import { Avatar, Badge, Button, IconButton, TintIcon } from "./foundation.js";
import { Spinner } from "./building-blocks.js";
import { Tabs } from "./navigation.js";

import type {
  CommandPaletteProps,
  DrawerProps,
  FileCardProps,
  FileThumbProps,
  FlowProps,
  FlowStep,
  IconName,
  InvoicePreviewProps,
  NotificationFilter,
  NotificationItem,
  NotificationListProps,
  PaletteItem,
  PermissionMatrixProps,
  SubNavProps,
  Tint,
  TransactionRowProps,
  WizardProps,
} from "./types.js";
export function SubNav(p: SubNavProps) {
  const t = useStrings(WORKSPACE_STRINGS);
  return (
    <nav
      style={p.style}
      className={cx("tf-subnav", p.className)}
      aria-label={t.sectionPages(p.eyebrow)}
    >
      <div className="tf-subnav-head">
        {p.eyebrow && <span className="tf-subnav-eyebrow">{p.eyebrow}</span>}
        {p.action && (
          <button type="button" className="tf-subnav-action" onClick={p.action.onClick}>
            <Icon name={p.action.icon || "plus"} size={15} />
            <span>{p.action.label}</span>
          </button>
        )}
      </div>
      <div className="tf-subnav-list">
        {(p.items || []).map((it) => {
          const id = it.id || it.label;
          return (
            <button
              key={id}
              type="button"
              className="tf-subnav-item"
              aria-current={p.current === id ? "page" : undefined}
              title={it.label}
              onClick={() => {
                p.onPick && p.onPick(id);
              }}
            >
              <Icon name={it.icon} size={17} />
              <span className="tf-subnav-label">{it.label}</span>
              {it.count ? <span className="tf-subnav-count">{it.count}</span> : null}
            </button>
          );
        })}
      </div>
      {p.children}
    </nav>
  );
}
export function Drawer(p: DrawerProps) {
  const t = useStrings(WORKSPACE_STRINGS);
  const ref = React.useRef<HTMLElement>(null);
  const pr = usePresence(p.open ?? true);
  useTrap(ref, p.onClose, (p.open ?? true) && pr.mounted);
  if (!pr.mounted) return null;
  return (
    <div
      style={p.style}
      {...leaving(pr.closing)}
      className={cx("tf-drawer-wrap", p.inline && "inline", p.className)}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && p.onClose) p.onClose?.();
      }}
    >
      <aside
        ref={ref}
        className={cx("tf-drawer", p.side && p.side !== "right" && "side-" + p.side)}
        role="dialog"
        aria-modal="true"
        aria-label={p.title}
        style={
          p.width
            ? {
                width: p.width,
              }
            : undefined
        }
      >
        <div
          className="tf-header"
          style={{
            alignItems: "center",
          }}
        >
          <div
            className="tf-row"
            style={{
              flexWrap: "nowrap",
              minWidth: 0,
            }}
          >
            {p.avatar && <Avatar name={p.avatar} size={44} />}
            <div
              style={{
                minWidth: 0,
              }}
            >
              <div className="tf-panel-title">{p.title}</div>
              {p.subtitle && <div className="tf-panel-sub">{p.subtitle}</div>}
            </div>
          </div>
          <IconButton icon="x" label={t.close} onClick={p.onClose} />
        </div>
        {p.children}
      </aside>
    </div>
  );
}
export function CommandPalette(p: CommandPaletteProps) {
  const t = useStrings(WORKSPACE_STRINGS);
  const q = React.useState(""),
    idx = React.useState(0),
    ref = React.useRef<HTMLDivElement>(null),
    pr = usePresence(p.open ?? true);
  useTrap(ref, p.onClose, (p.open ?? true) && pr.mounted);
  const ql = q[0].toLowerCase().trim(),
    all = p.items || [];
  const res = (
    ql
      ? all.filter((it) =>
          ql
            .split(/\s+/)
            .every(
              (w) =>
                (it.label + " " + (it.hint || "") + " " + (it.group || ""))
                  .toLowerCase()
                  .indexOf(w) > -1,
            ),
        )
      : all.filter((it) => !it.searchOnly)
  ).slice(0, 40);
  const cur = Math.min(idx[0], Math.max(0, res.length - 1));
  function run(it: PaletteItem | undefined) {
    if (p.onClose) p.onClose?.();
    if (it && it.run) it.run();
  }
  function key(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      idx[1](Math.min(res.length - 1, cur + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      idx[1](Math.max(0, cur - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(res[cur]);
    }
  }
  const groups: {
    g: string;
    items: [PaletteItem, number][];
  }[] = [];
  res.forEach((it, i) => {
    const g = it.group || t.results;
    if (!groups.length || groups[groups.length - 1].g !== g)
      groups.push({
        g: g,
        items: [],
      });
    groups[groups.length - 1].items.push([it, i]);
  });
  if (!pr.mounted) return null;
  return (
    <div
      style={p.style}
      {...leaving(pr.closing)}
      className={cx("tf-palette-wrap", p.inline && "inline", p.className)}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && p.onClose) p.onClose?.();
      }}
    >
      <div
        ref={ref}
        className="tf-palette"
        role="dialog"
        aria-modal="true"
        aria-label={t.commandPalette}
      >
        <div className="tf-palette-input">
          <Icon name="search" size={18} />
          <input
            placeholder={p.placeholder || t.paletteSearchPlaceholder}
            aria-label={t.search}
            value={q[0]}
            onChange={(e) => {
              q[1](e.target.value);
              idx[1](0);
              p.onQueryChange?.(e.target.value);
            }}
            onKeyDown={key}
          />
          <kbd>{t.escKey}</kbd>
        </div>
        <div className="tf-palette-list" role="listbox" aria-label={t.results}>
          {p.loading && (
            <div className="tf-palette-empty" role="status">
              <Spinner /> {t.searching}
            </div>
          )}
          {res.length ? (
            groups.map((g) => (
              <div key={g.g}>
                <div className="tf-palette-group">{g.g}</div>
                {g.items.map((pair) => {
                  const it = pair[0],
                    i = pair[1];
                  return (
                    <button
                      key={it.id || it.label}
                      type="button"
                      role="option"
                      aria-selected={i === cur ? "true" : "false"}
                      className="tf-palette-item"
                      onMouseMove={() => {
                        if (i !== cur) idx[1](i);
                      }}
                      onClick={() => {
                        run(it);
                      }}
                    >
                      <TintIcon icon={it.icon || "search"} tint={it.tint || "plain"} />
                      <span className="tf-palette-label">
                        <b>{it.label}</b>
                        {it.hint && <span>{it.hint}</span>}
                      </span>
                      {i === cur && <kbd>↵</kbd>}
                    </button>
                  );
                })}
              </div>
            ))
          ) : p.loading ? null : (
            <div className="tf-palette-empty">{p.empty ?? t.nothingMatches(q[0])}</div>
          )}
        </div>
        <div className="tf-palette-foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> {t.paletteMove}
          </span>
          <span>
            <kbd>↵</kbd> {t.paletteOpen}
          </span>
          <span>
            <kbd>⌘</kbd>
            <kbd>K</kbd>
            {" " + t.paletteAnywhere}
          </span>
        </div>
      </div>
    </div>
  );
}
const dayOf = (d: Date | string | number) => {
  const x = new Date(d);
  return `${x.getFullYear()}-${x.getMonth()}-${x.getDate()}`;
};

export function NotificationList(p: NotificationListProps) {
  const t = useStrings(WORKSPACE_STRINGS);
  const Link = useLinkAs(p.linkAs);
  const own = p.filters && p.filters.length ? p.filters : null;
  const filters: NotificationFilter[] = own ?? [
    { id: "all", label: t.all },
    { id: "unread", label: t.unread, match: (n) => !!n.unread },
  ];
  const [fid, setFid] = useControlled(
    p.filter,
    p.defaultFilter ?? filters[0]!.id,
    p.onFilterChange,
  );
  const current = filters.find((x) => x.id === fid) ?? filters[0]!;
  const items = (p.items || []).filter(
    (n) => (p.hideFilter && !own) || !current.match || current.match(n),
  );
  const note = (n: NotificationItem) => {
    const body = (
      <>
        <TintIcon icon={n.icon} tint={n.tint} />
        <span className="tf-note-text">
          <b>{n.title}</b>
          {n.text && <span>{n.text}</span>}
        </span>
        <span className="tf-note-time">
          {n.time}
          {n.unread && <span className="tf-unread" />}
        </span>
      </>
    );
    const cls = cx("tf-note", n.unread && "unread");
    return n.href ? (
      <Link key={n.id} href={n.href} className={cls} onClick={() => p.onOpen?.(n)}>
        {body}
      </Link>
    ) : (
      <button key={n.id} type="button" className={cls} onClick={() => p.onOpen?.(n)}>
        {body}
      </button>
    );
  };
  // items with a date are grouped by day, in the order given
  const groups: { key: string; date?: NotificationItem["date"]; items: NotificationItem[] }[] = [];
  for (const n of items) {
    const key = n.date !== undefined ? dayOf(n.date) : "";
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.items.push(n);
    else groups.push({ key, date: n.date, items: [n] });
  }
  return (
    <div
      style={p.style}
      className={cx("tf-notes", p.className)}
      role="region"
      aria-label={t.notifications}
    >
      <div className="tf-header tf-notes-head">
        <b className="tf-notes-title">{t.notifications}</b>
        <Button
          variant="ghost"
          size="sm"
          icon="check"
          disabled={!(p.items || []).some((n) => n.unread)}
          onClick={p.onReadAll}
        >
          {t.markAllRead}
        </Button>
      </div>
      {!p.hideFilter && (
        <div className="tf-notes-filter">
          <Tabs
            block
            label={t.notificationFilter}
            items={filters.map((x) => ({ value: x.id, label: x.label, count: x.count }))}
            value={current.id}
            onChange={setFid}
          />
        </div>
      )}
      <div className="tf-notes-list">
        {items.length ? (
          groups.map((g) =>
            g.key ? (
              <section key={g.key} className="tf-notes-day">
                <DaySeparator date={g.date} now={p.now} />
                {g.items.map(note)}
              </section>
            ) : (
              <React.Fragment key="undated">{g.items.map(note)}</React.Fragment>
            ),
          )
        ) : (
          <div className="tf-notes-empty">
            <TintIcon icon="check" tint="mint" size={40} />
            <b>{t.allCaughtUp}</b>
          </div>
        )}
      </div>
    </div>
  );
}
const STEP = (): Record<FlowStep["kind"], [IconName, Tint]> => ({
  trigger: ["zap", "sky"],
  condition: ["filter", "blush"],
  agent: ["bot", "lilac"],
  approval: ["user", "butter"],
  action: ["send", "mint"],
});
export function Flow(p: FlowProps) {
  const t = useStrings(WORKSPACE_STRINGS);
  return (
    <ol
      className={cx("tf-flow tf-stagger", p.className)}
      style={{
        ...({
          "--base": "120ms",
        } as React.CSSProperties),
        ...p.style,
      }}
    >
      {(p.steps || []).map((s, i) => {
        const steps = STEP(),
          kind = steps[s.kind] ? s.kind : "action",
          k = steps[kind],
          st =
            i < (p.active == null ? -1 : p.active)
              ? "done"
              : i === p.active
                ? p.waiting
                  ? "wait"
                  : "active"
                : "";
        return (
          <li key={i} className={cx("tf-flow-node", st)}>
            <span className={"tf-flow-icon tf-t-" + k[1]}>
              <Icon name={st === "done" ? "check" : k[0]} size={16} />
            </span>
            <div className="tf-flow-card">
              <div className="tf-flow-kind">
                {t.flowStep[kind]}
                {st === "active" && <span className="tf-flow-live">{t.flowRunning}</span>}
                {st === "wait" && <span className="tf-flow-live wait">{t.waitingForYou}</span>}
              </div>
              <div className="tf-flow-text">{s.text}</div>
              {st === "wait" && p.onApprove && (
                <div
                  className="tf-row"
                  style={{
                    marginTop: 8,
                  }}
                >
                  <Button size="sm" icon="check" onClick={p.onApprove}>
                    {t.approve}
                  </Button>
                  {p.onReject && (
                    <Button size="sm" variant="ghost" onClick={p.onReject}>
                      {t.reject}
                    </Button>
                  )}
                </div>
              )}
            </div>
            {p.tools && st === "" ? <div className="tf-flow-tools">{p.tools(s, i)}</div> : null}
          </li>
        );
      })}
    </ol>
  );
}
const FILE_KIND: Record<string, [IconName, Tint]> = {
  pdf: ["file", "blush"],
  doc: ["book", "sky"],
  sheet: ["chart", "mint"],
  fig: ["sparkle", "lilac"],
  img: ["eye", "butter"],
  zip: ["folder", "butter"],
};
export function FileThumb(p: FileThumbProps) {
  const f = p.kind,
    big = p.big;
  if (f === "sheet")
    return (
      <span className="tf-t-sheet">
        {Array.from(
          {
            length: big ? 7 : 4,
          },
          (_, r) => (
            <span key={r}>
              {Array.from(
                {
                  length: 4,
                },
                (_, c) => (
                  <i
                    key={c}
                    style={{
                      opacity: r === 0 ? 1 : 0.55,
                    }}
                  />
                ),
              )}
            </span>
          ),
        )}
      </span>
    );
  if (f === "img" || f === "fig")
    return (
      <span className={cx("tf-t-art", f === "fig" && "fig")}>
        <i />
        <i />
        <i />
      </span>
    );
  if (f === "zip")
    return (
      <span className="tf-t-zip">
        {(p.entries || ["logo.svg", "colors.json", "fonts/"]).map((x) => (
          <span key={x}>
            <Icon name="file" size={11} />
            {x}
          </span>
        ))}
      </span>
    );
  return (
    <span style={p.style} className={cx("tf-t-doc", p.className)}>
      <b>{(p.title || "").replace(/\.[^.]+$/, "")}</b>
      {Array.from(
        {
          length: big ? 9 : 4,
        },
        (_, i) => (
          <i
            key={i}
            style={{
              width: 60 + ((i * 37) % 40) + "%",
            }}
          />
        ),
      )}
    </span>
  );
}
export function FileCard(p: FileCardProps) {
  const t = useStrings(WORKSPACE_STRINGS);
  const k = FILE_KIND[p.kind] || FILE_KIND.doc;
  return (
    <button
      style={p.style}
      type="button"
      className={cx("tf-filecard", p.className)}
      onClick={p.onClick}
    >
      <span className={"tf-thumb tf-bg-" + k[1]}>
        <FileThumb kind={p.kind} title={p.name} />
      </span>
      <span className="tf-filecard-name">{p.name}</span>
      <span className="tf-filecard-meta">
        {[p.size, p.meta].filter(Boolean).join(" · ")}
        {p.shared && <Icon name="users" size={12} label={t.shared} />}
      </span>
    </button>
  );
}
export function Wizard(p: WizardProps) {
  const t = useStrings(WORKSPACE_STRINGS);
  const steps = p.steps || [],
    cur = p.current || 0,
    done = p.done || {};
  return (
    <div
      style={p.style}
      className={cx("tf-wizard", p.className)}
      role="group"
      aria-label={p.label || t.setup}
    >
      <aside className="tf-wizard-rail">
        {p.brand && (
          <span
            className="tf-brand"
            style={{
              color: "var(--on-frame)",
            }}
          >
            {p.brand}
            <span className="tf-brand-dot" />
          </span>
        )}
        <ol>
          {steps.map((s, j) => {
            const ok = done[s.id || j];
            return (
              <li key={j}>
                <button
                  type="button"
                  className={cx("tf-wizard-step", j === cur && "cur", ok && "ok")}
                  aria-current={j === cur ? "step" : undefined}
                  onClick={() => {
                    p.onPick && p.onPick(j);
                  }}
                >
                  <span>{ok ? <Icon name="check" size={12} /> : j + 1}</span>
                  {s.label}
                </button>
              </li>
            );
          })}
        </ol>
      </aside>
      <div className="tf-wizard-main">
        <div className="tf-card-desc">{t.stepOf(cur + 1, steps.length)}</div>
        <div key={cur} className="tf-wizard-body">
          {steps[cur] && steps[cur].icon && (
            <TintIcon icon={steps[cur].icon} tint="sky" size={44} />
          )}
          {steps[cur] && <h2 className="tf-modal-title">{steps[cur].label}</h2>}
          {p.children}
        </div>
        {p.footer && (
          <div
            className="tf-modal-foot"
            style={{
              justifyContent: "space-between",
            }}
          >
            {p.footer}
          </div>
        )}
      </div>
    </div>
  );
}
export function PermissionMatrix(p: PermissionMatrixProps) {
  const t = useStrings(WORKSPACE_STRINGS);
  const LEVELS = () => t.permissionLevels;
  const box = React.useRef<HTMLDivElement>(null);
  useScrollFocus(box);
  return (
    <div style={p.style} ref={box} className={cx("tf-scroll", p.className)}>
      <table className="tf-table tf-perm">
        <thead>
          <tr>
            <th>{t.role}</th>
            {(p.areas || []).map((a) => (
              <th key={a}>{a}</th>
            ))}
          </tr>
        </thead>
        <tbody
          className="tf-stagger"
          style={
            {
              "--base": "120ms",
            } as React.CSSProperties
          }
        >
          {(p.roles || []).map((r, ri) => (
            <tr key={r.name}>
              <td>
                <div
                  style={{
                    fontWeight: 700,
                  }}
                >
                  {r.name}
                </div>
                {r.people != null && <div className="tf-card-desc">{t.memberCount(r.people)}</div>}
              </td>
              {r.levels.map((lv, ai) => (
                <td key={ai}>
                  <button
                    type="button"
                    className={"tf-perm-cell lv" + lv}
                    disabled={r.locked}
                    aria-label={r.name + " · " + p.areas[ai] + ": " + LEVELS()[lv]}
                    onClick={() => {
                      p.onChange && p.onChange(ri, ai, (lv + 1) % 4);
                    }}
                  >
                    {LEVELS()[lv]}
                  </button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
/** Money with cents, in the locale of the nearest UIProvider. */
function useMoney2() {
  const { formatMoney } = useFormat();
  return (n: number) =>
    formatMoney(n, null, {
      minimumFractionDigits: 2,
    });
}
export function InvoicePreview(p: InvoicePreviewProps) {
  const t = useStrings(WORKSPACE_STRINGS);
  const money2 = useMoney2();
  const { formatPercent } = useFormat();
  const lines = p.lines || [];
  const sums = invoiceTotals(
    lines.map((l) => ({ quantity: l.q, price: l.u, vat: l.v, discount: l.discount })),
    { discount: p.discount },
  );
  const fmt = p.format || money2;
  return (
    <div style={p.style} className={cx("tf-paper", p.className)}>
      <div className="tf-paper-top">
        <div>
          {p.brand && (
            <div
              className="tf-brand"
              style={{
                color: "var(--ink)",
                fontSize: 18,
              }}
            >
              {p.brand}
              <span className="tf-brand-dot" />
            </div>
          )}
          {p.from && <div className="tf-paper-small">{p.from}</div>}
        </div>
        <div className="tf-paper-id">
          <div className="tf-paper-kind">{p.kind || t.invoice}</div>
          <div className="tf-mono">{"#" + p.number}</div>
        </div>
      </div>
      <div className="tf-paper-meta">
        <div>
          <span>{t.billTo}</span>
          <b>{p.to}</b>
        </div>
        <div>
          <span>{t.issued}</span>
          <b>{p.issued}</b>
        </div>
        <div>
          <span>{t.due}</span>
          <b>{p.due}</b>
        </div>
      </div>
      <div className="tf-paper-lines">
        {lines.map((l, i) => (
          <div key={i}>
            <span>
              {(l.d || t.untitledLine) + (l.q !== 1 ? " × " + l.q : "")}
              {l.discount ? (
                <small>
                  {" · " +
                    t.discount +
                    " " +
                    formatPercent(l.discount, { maximumFractionDigits: 2 })}
                </small>
              ) : null}
            </span>
            <b>{fmt(sums.lines[i] ?? 0)}</b>
          </div>
        ))}
      </div>
      <div className="tf-paper-totals">
        {sums.discount !== 0 && (
          <>
            <div>
              <span>{t.subtotal}</span>
              <b>{fmt(sums.subtotal)}</b>
            </div>
            <div>
              <span>
                {t.discount + " " + formatPercent(p.discount || 0, { maximumFractionDigits: 2 })}
              </span>
              <b>{"−" + fmt(sums.discount)}</b>
            </div>
          </>
        )}
        <div>
          <span>{t.net}</span>
          <b>{fmt(sums.net)}</b>
        </div>
        {sums.rates
          .filter((r) => r.rate > 0)
          .map((r) => (
            <div key={r.rate}>
              <span>{t.vatAt(formatPercent(r.rate, { maximumFractionDigits: 2 }))}</span>
              <b>{fmt(r.vat)}</b>
            </div>
          ))}
        <div className="grand">
          <span>{t.totalDue}</span>
          <b>{fmt(sums.total)}</b>
        </div>
      </div>
      {p.note && <div className="tf-paper-small">{p.note}</div>}
    </div>
  );
}
export function TransactionRow(p: TransactionRowProps) {
  const t = useStrings(WORKSPACE_STRINGS);
  const money2 = useMoney2();
  const open = React.useState(false),
    inc = p.amount > 0;
  return (
    <div style={p.style} className={cx("tf-tx", !p.matched && "unmatched", p.className)}>
      <div className="tf-tx-row">
        <TintIcon icon={inc ? "download" : "send"} tint={inc ? "mint" : "plain"} />
        <div className="tf-tx-text">
          <b className="tf-mono">{p.text}</b>
          <span>{p.date + (p.matched && p.matchRef ? " · " + t.matchedTo(p.matchRef) : "")}</span>
        </div>
        <b className={cx("tf-tx-amt", inc ? "in" : "out")}>
          {(inc ? "+" : "−") + money2(Math.abs(p.amount))}
        </b>
        {p.matched ? (
          <Badge tone="success">{t.matched}</Badge>
        ) : (
          <Button
            size="sm"
            variant={open[0] ? "soft" : "primary"}
            onClick={() => {
              open[1](!open[0]);
            }}
          >
            {open[0] ? t.close : t.match}
          </Button>
        )}
      </div>
      {open[0] && !p.matched && (
        <div className="tf-tx-suggest tf-in">
          <TintIcon icon="bot" tint="butter" />
          <span
            style={{
              flex: 1,
              minWidth: 0,
            }}
          >
            {p.hint || t.noSuggestion}
          </span>
          <Button
            size="sm"
            icon="check"
            onClick={() => {
              open[1](false);
              p.onMatch && p.onMatch();
            }}
          >
            {t.accept}
          </Button>
        </div>
      )}
    </div>
  );
}

/* ════════ Kit 2: forms, overlays, data table, more charts ════════ */
