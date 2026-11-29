import * as React from "react";
import {
  AccountSwitcher,
  Button,
  InboxList,
  MailFilterBar,
  MailFolders,
  MailThread,
  MailWorkspace,
} from "@twentyfirstmedia/ui-core";
import type { InboxListItem, MailFolder } from "@twentyfirstmedia/ui-core";

const FOLDERS: MailFolder[] = [
  { id: "inbox", label: "Inbox", role: "inbox", unread: 3 },
  // counts that are not unread mail: agents' drafts waiting for a person, planned mails
  {
    id: "drafts",
    label: "Drafts",
    role: "drafts",
    count: 2,
    countTone: "signal",
    countLabel: "2 drafts waiting for you",
  },
  { id: "scheduled", label: "Scheduled", role: "scheduled", count: 1, countLabel: "1 planned" },
  { id: "sent", label: "Sent", role: "sent" },
  { id: "archive", label: "Archive", role: "archive" },
  { id: "trash", label: "Trash", role: "trash" },
];

const MAILS: InboxListItem[] = [
  {
    id: 1,
    from: "Ida Nolan",
    time: "08:40",
    subject: "Seat upgrade before renewal",
    snippet: "We are growing faster than planned and need 40 more seats.",
    unread: true,
    agent: { label: "Draft ready", tone: "highlight" },
    // hits of a search for "seat", from your search server
    highlight: { subject: [[0, 4]], snippet: [[52, 56]] },
  },
  {
    id: 2,
    from: "Hetzner",
    time: "07:12",
    subject: "Invoice 2026-0412",
    snippet: "Your invoice is attached.",
    attachments: true,
    tags: ["Receipt"],
  },
  {
    id: 3,
    from: "Noah Berg",
    time: "Mon",
    subject: "Workshop agenda",
    snippet: "Here is the draft for Thursday, let me know what to add.",
  },
];

export default function Preview() {
  const [folder, setFolder] = React.useState<string | null>("inbox");
  const [open, setOpen] = React.useState<string | number | undefined>(1);
  const [checked, setChecked] = React.useState<(string | number)[]>([]);
  const mail = MAILS.find((m) => m.id === open);
  return (
    <div
      className="tf-panel"
      style={{ height: 600, padding: 0, overflow: "hidden", display: "flex" }}
    >
      <MailWorkspace
        label="Mail"
        style={{ flex: 1 }}
        defaultView="reader"
        folders={
          <>
            <AccountSwitcher
              accounts={[
                { id: "m1", address: "support@northwind.de", domain: "northwind.de", unread: 3 },
                {
                  id: "m2",
                  address: "billing@northwind.de",
                  domain: "northwind.de",
                  note: "Not syncing",
                  tone: "danger",
                },
              ]}
              value="m1"
              groupByDomain
              shortcut
              triggerLabel={(a) => (a ? `Mailbox: ${a.address}` : "Mailbox: all inboxes")}
            />
            <MailFolders folders={FOLDERS} selected={folder} onSelect={setFolder} />
          </>
        }
        list={
          <>
            <MailFilterBar
              toggles={["unread"]}
              chips={[{ id: "project", label: "Project: Northwind", onRemove: () => {} }]}
            />
            <InboxList
              label="Inbox, 3 messages"
              items={MAILS}
              selectable
              checked={checked}
              onCheckedChange={setChecked}
              selected={open}
              onOpen={(m) => setOpen(m.id)}
            />
          </>
        }
        reader={
          mail && (
            <MailThread
              label="Conversation with 1 message"
              subject={mail.subject}
              actions={
                <Button size="sm" variant="secondary" icon="send">
                  Reply
                </Button>
              }
              messages={[
                {
                  id: "m",
                  from: mail.from,
                  to: "to support@northwind.de",
                  time: mail.time,
                  snippet: typeof mail.snippet === "string" ? mail.snippet : "",
                  body: <p>{mail.snippet}</p>,
                },
              ]}
            />
          )
        }
      />
    </div>
  );
}
