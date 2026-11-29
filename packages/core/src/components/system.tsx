"use client";
import * as React from "react";
import { cx } from "../cx.js";
import { useStrings } from "../context.js";
import { SYSTEM_STRINGS } from "../strings.js";
import { Button, TintIcon } from "./foundation.js";
import type { AuthCardProps, IconName, StatusScreenProps, Tint } from "./types.js";

/* ── System screens ── */
const STATUS_ART: Record<string, [IconName, Tint]> = {
  "404": ["search", "sky"],
  "500": ["x", "blush"],
  maintenance: ["settings", "butter"],
  offline: ["globe", "lilac"],
  "403": ["lock", "lilac"],
};

export function StatusScreen(p: StatusScreenProps) {
  const t = useStrings(SYSTEM_STRINGS);
  const code = p.code || "404";
  const art = STATUS_ART[code] || ["sparkle", "sky"];
  return (
    <div style={p.style} className={cx("tf-status-screen", p.className)}>
      <div className="tf-status-art" aria-hidden>
        {/^\d+$/.test(code) && <span className="tf-status-code">{code}</span>}
        <TintIcon icon={p.icon || art[0]} tint={p.tint || art[1]} size={56} />
      </div>
      <h1>{p.title || t.statusTitles[code]}</h1>
      <p>{p.text || t.statusTexts[code]}</p>
      {p.extra}
      <div
        className="tf-row"
        style={{
          justifyContent: "center",
        }}
      >
        {p.actions || [
          <Button key="h" icon="home" onClick={p.onHome}>
            {t.backToOverview}
          </Button>,
          <Button key="s" variant="secondary" icon="mail" onClick={p.onContact}>
            {t.contactSupport}
          </Button>,
        ]}
      </div>
      {p.reference && <span className="tf-status-ref">{t.statusReference(p.reference)}</span>}
    </div>
  );
}

export function AuthCard(p: AuthCardProps) {
  const card = (
    <div style={p.aside ? undefined : p.style} className={cx("tf-auth", !p.aside && p.className)}>
      {p.brand && (
        <div className="tf-auth-brand">
          <span className="tf-brand-word">{p.brand}</span>
          <span className="tf-brand-dot" />
        </div>
      )}
      {p.icon && <TintIcon icon={p.icon} tint={p.tint || "sky"} size={48} />}
      <div
        className="tf-col"
        style={{
          gap: 8,
        }}
      >
        <h1 className="tf-auth-title">{p.title}</h1>
        {p.text && <p className="tf-auth-text">{p.text}</p>}
      </div>
      {p.children}
      {p.foot && <div className="tf-auth-foot">{p.foot}</div>}
    </div>
  );
  if (!p.aside) return card;
  // the brand panel beside the form (above it on phones)
  return (
    <div style={p.style} className={cx("tf-auth-split", p.className)}>
      <aside className="tf-auth-aside">{p.aside}</aside>
      {card}
    </div>
  );
}

/* ════════ Kit 4: status, approvals A–D, foundations, agent & operations components ════════ */
