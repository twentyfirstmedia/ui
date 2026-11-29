"use client";
import * as React from "react";
import { useFormat, useLinkAs, useStrings } from "../context.js";
import { toZoned } from "../format.js";
import { MAIL_STRINGS } from "../strings.js";
import { Icon } from "../Icon.js";
import { cx } from "../cx.js";
import { useControlled } from "../hooks.js";
import { Popover } from "./overlays.js";
import { Checkbox, SearchField } from "./inputs.js";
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
export function AccountSwitcher(p: AccountSwitcherProps) {
  const t = useStrings(MAIL_STRINGS);
  const q = React.useState(""),
    list = (p.accounts || []).filter(
      (a) => !q[0] || a.address.toLowerCase().indexOf(q[0].toLowerCase()) > -1,
    );
  const cur = (p.accounts || []).find((a) => a.address === p.value);
  return (
    <Popover
      style={p.style}
      className={p.className}
      width={320}
      trigger={(s) => (
        <button
          type="button"
          className="tf-acct"
          onClick={s.toggle}
          aria-haspopup="dialog"
          aria-expanded={s.open}
        >
          <span className="tf-option-text">
            <b className={cur ? "tf-mono" : undefined}>
              {cur ? cur.address : p.allLabel || t.allInboxes}
            </b>
            <small>{cur ? cur.domain : t.addressCount((p.accounts || []).length)}</small>
          </span>
          <Icon name="chevronDown" size={14} />
        </button>
      )}
    >
      {(s) => (
        <div
          className="tf-col"
          style={{
            gap: 8,
          }}
        >
          <SearchField
            placeholder={t.findAddress}
            value={q[0]}
            onChange={(e) => {
              q[1](e.target.value);
            }}
          />
          <div className="tf-acct-list">
            <button
              type="button"
              className={cx("tf-option", !p.value && "on")}
              onClick={() => {
                p.onChange && p.onChange(null);
                s.close();
              }}
            >
              <Icon name="inbox" size={15} />
              <span className="tf-option-text">{p.allLabel || t.allInboxes}</span>
              {p.unread != null && <span className="tf-nav-count">{p.unread}</span>}
            </button>
            {list.map((a) => (
              <button
                key={a.address}
                type="button"
                className={cx("tf-option", a.address === p.value && "on")}
                onClick={() => {
                  p.onChange && p.onChange(a.address);
                  s.close();
                }}
              >
                <span className="tf-option-text">
                  <span className="tf-mono">{a.address}</span>
                  <small>{a.domain}</small>
                </span>
                {a.unread ? <span className="tf-nav-count">{a.unread}</span> : null}
              </button>
            ))}
          </div>
        </div>
      )}
    </Popover>
  );
}

export function InboxList(p: InboxListProps) {
  const t = useStrings(MAIL_STRINGS);
  const Link = useLinkAs(p.linkAs);
  const [checked, setChecked] = useControlled<(string | number)[]>(
    p.checked,
    p.defaultChecked || [],
    p.onCheckedChange,
  );
  const when = useMailTime(p.now);
  const rich = !!(p.selectable || p.onStar || p.rowMenu || (p.items || []).some((m) => m.href));
  const top = (m: InboxListItem) => (
    <>
      <span className="tf-mailrow-top">
        <b>{m.from}</b>
        {m.attachments && <Icon name="paperclip" size={13} label={t.mailHasAttachments} />}
        <small className="tf-mono">{m.time ?? (m.date !== undefined ? when(m.date) : null)}</small>
      </span>
      <span className="tf-mailrow-subject">{m.subject}</span>
      <span className="tf-mailrow-snippet">{m.snippet}</span>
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
  if (!rich)
    return (
      <div style={p.style} className={cx("tf-inboxlist", p.className)} role="list">
        {(p.items || []).map((m) => (
          <button
            key={m.id}
            type="button"
            role="listitem"
            className={cx("tf-mailrow", m.unread && "unread", m.id === p.selected && "on")}
            onClick={() => {
              p.onOpen && p.onOpen(m);
            }}
          >
            {dot(m)}
            <span className="tf-mailrow-main">{top(m)}</span>
          </button>
        ))}
      </div>
    );
  const ids = (p.items || []).map((m) => m.id);
  return (
    <div style={p.style} className={cx("tf-inboxlist", "rich", p.className)}>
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
      <ul role="list" className="tf-inboxlist-rows">
        {(p.items || []).map((m) => {
          const on = checked.includes(m.id);
          const open = {
            className: "tf-mailrow-main tf-mailrow-open",
            "aria-current": m.id === p.selected ? ("true" as const) : undefined,
            onClick: () => p.onOpen?.(m),
          };
          return (
            <li
              key={m.id}
              className={cx(
                "tf-mailrow",
                m.unread && "unread",
                m.id === p.selected && "on",
                on && "checked",
              )}
            >
              {p.selectable ? (
                <Checkbox
                  className="tf-mailrow-check"
                  checked={on}
                  label={t.mailSelectMessage(m.subject)}
                  onChange={() =>
                    setChecked(
                      on
                        ? checked.filter((x) => x !== m.id)
                        : ids.filter((x) => x === m.id || checked.includes(x)),
                    )
                  }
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
  const open = React.useState(
    (p.messages || []).length ? [p.messages[p.messages.length - 1].id] : [],
  );
  return (
    <div style={p.style} className={cx("tf-thread", p.className)}>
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
      {(p.messages || []).map((m) => {
        const o = open[0].indexOf(m.id) > -1;
        return (
          <div key={m.id} className={cx("tf-threadmsg", o && "open", m.agent && "agent")}>
            <button
              type="button"
              className="tf-threadmsg-head"
              aria-expanded={o}
              onClick={() => {
                open[1](o ? open[0].filter((x) => x !== m.id) : open[0].concat([m.id]));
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
          <p>—</p>
          <b>{v[0].name}</b>
          {v[0].role && <div>{v[0].role + (v[0].company ? " · " + v[0].company : "")}</div>}
          {v[0].phone && <div>{v[0].phone}</div>}
          {v[0].website && <div>{v[0].website}</div>}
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
