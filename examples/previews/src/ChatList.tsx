import * as React from "react";
import { Badge, ChatList } from "@twentyfirstmedia/ui-core";
import type { ChatListProps } from "@twentyfirstmedia/ui-core";

const groups: ChatListProps["groups"] = [
  {
    title: "Pinned",
    items: [
      {
        id: "mb",
        name: "Main Brain",
        sub: "Morning briefing is ready",
        time: "08:00",
        tint: "lilac",
        status: "ok",
        pinned: true,
      },
    ],
  },
  {
    title: "Northwind",
    mark: "sky",
    items: [
      {
        id: "atlas",
        name: "Atlas",
        sub: "Waiting for your approval",
        time: "09:41",
        tint: "sky",
        status: "signal",
        unread: 2,
        project: "Northwind",
        date: "2026-04-16T09:41:00",
        from: ["Atlas", "Mara Ellis"],
      },
      {
        id: "ads",
        name: "Ads",
        sub: "Budget at 82%",
        time: "Tue",
        tint: "mint",
        status: "warn",
        project: "Northwind",
        date: "2026-04-14T17:00:00",
      },
      {
        id: "scout",
        name: "Scout",
        sub: "Paused · no budget left",
        time: "Mon",
        tint: "butter",
        status: "idle",
        project: "Northwind",
        date: "2026-04-13T08:00:00",
      },
    ],
  },
  {
    title: "Finance",
    mark: "butter",
    items: [
      {
        id: "ledger",
        name: "Ledger",
        sub: "Error: bank feed expired",
        time: "Mon",
        tint: "butter",
        status: "danger",
        project: "Finance",
        date: "2026-04-13T10:00:00",
      },
    ],
  },
  {
    title: "People",
    items: [
      {
        id: "lena",
        name: "Lena Hart",
        sub: "Sounds good",
        time: "Mon",
        avatar: true,
        unread: 1,
        date: "2026-04-13T11:00:00",
      },
    ],
  },
];

/** Many agents: open approvals, folded teams, a conversation between two agents, a role badge. */
const team: ChatListProps["groups"] = [
  {
    title: "Northwind",
    mark: "sky",
    collapsible: true,
    items: [
      {
        id: "lead",
        name: "Northwind lead",
        sub: "Asks to refund order 2041",
        time: "09:41",
        tint: "sky",
        status: "signal",
        approvals: 1,
        unread: 2,
        badge: <Badge tone="neutral">Lead</Badge>,
      },
      {
        id: "pair",
        name: "Atlas → Ledger",
        sub: "Handed over the invoice",
        time: "09:12",
        avatars: [
          { name: "Atlas", tint: "sky" },
          { name: "Ledger", tint: "butter" },
        ],
      },
    ],
  },
  {
    title: "Finance",
    mark: "butter",
    collapsible: true,
    defaultOpen: false,
    items: [
      { id: "ledger", name: "Ledger", sub: "Books 3 receipts", tint: "butter", approvals: 2 },
      { id: "tax", name: "Tax", sub: "VAT return drafted", tint: "butter" },
    ],
  },
];

export default function Preview() {
  const [selected, setSelected] = React.useState("atlas");
  const [query, setQuery] = React.useState("in:northwind before:2026-04-15");
  return (
    <div className="tf-row" style={{ gap: 16, alignItems: "stretch", flexWrap: "wrap" }}>
      <div className="tf-panel" style={{ flex: "1 1 300px", maxWidth: 360, height: 520 }}>
        <ChatList
          groups={groups}
          selected={selected}
          onSelect={setSelected}
          query={query}
          onQueryChange={setQuery}
          searchPlaceholder="Search, or from: in: before:"
        />
      </div>
      <div className="tf-panel" style={{ flex: "1 1 300px", maxWidth: 360, height: 520 }}>
        <ChatList groups={team} selected="lead" quickFilters />
      </div>
    </div>
  );
}
