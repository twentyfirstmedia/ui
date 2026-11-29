// @vitest-environment jsdom
/**
 * 0.18: small follow-ups from apps' drive and webmail (the app's own actions per file, link items
 * in menus, MailComposer without Cc/Bcc and with its own send words, AccountSwitcher's shortcut
 * only on a switcher that can be seen and a name for its trigger, MailRulesEditor without the
 * all/any choice).
 */
import * as React from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { AccountSwitcher, FileBrowser, MailComposer, MailRulesEditor, Menu } from "./index.js";
import type { MailRule } from "./types.js";

beforeAll(() => {
  window.matchMedia ??= ((q: string) => ({
    matches: false,
    media: q,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    onchange: null,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
  Element.prototype.scrollIntoView ??= () => {};
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Menu link items", () => {
  it("renders a link item as a link that runs onClick and closes the menu", () => {
    const onClick = vi.fn();
    const onClose = vi.fn();
    render(
      <Menu
        label="Actions"
        onClose={onClose}
        items={[
          { label: "Rename", onClick: () => {} },
          {
            label: "Open in the provider",
            icon: "arrowUpRight",
            href: "https://drive.example.com/f/1",
            target: "_blank",
            onClick,
          },
          { label: "Download", href: "/f/1.pdf", download: "plan.pdf" },
          { label: "Not yet", href: "/never", disabled: true },
        ]}
      />,
    );
    const link = screen.getByRole("menuitem", { name: "Open in the provider" });
    expect(link.tagName).toBe("A");
    expect(link.getAttribute("href")).toBe("https://drive.example.com/f/1");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(screen.getByRole("menuitem", { name: "Download" }).getAttribute("download")).toBe(
      "plan.pdf",
    );
    // a disabled link is a disabled button, never followed
    const off = screen.getByRole("menuitem", { name: "Not yet" });
    expect(off.tagName).toBe("BUTTON");
    expect((off as HTMLButtonElement).disabled).toBe(true);
    // Space runs it like any menu item
    const click = vi.fn((e: Event) => e.preventDefault());
    link.addEventListener("click", click);
    fireEvent.keyDown(link, { key: " " });
    expect(click).toHaveBeenCalled();
    expect(onClick).toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
    // ↓ moves onto the link like onto a button
    const rename = screen.getByRole("menuitem", { name: "Rename" });
    rename.focus();
    fireEvent.keyDown(rename, { key: "ArrowDown" });
    expect(document.activeElement).toBe(link);
  });
});

describe("FileBrowser itemMenu", () => {
  it("adds the app's actions to every item's menu, folders too, before the trash", () => {
    const itemMenu = vi.fn((i: { id: string; name: string }) => [
      {
        label: "Open in the provider",
        icon: "arrowUpRight" as const,
        href: "https://drive.example.com/" + i.id,
        target: "_blank",
      },
      "-" as const,
    ]);
    render(
      <FileBrowser
        defaultView="list"
        items={[
          { id: "f", name: "Contracts", kind: "folder" },
          { id: "a", name: "Plan.pdf" },
        ]}
        onTrash={() => {}}
        itemMenu={itemMenu}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Actions for Contracts" }));
    const menu = screen.getByRole("menu");
    const link = within(menu).getByRole("menuitem", { name: "Open in the provider" });
    expect(link.getAttribute("href")).toBe("https://drive.example.com/f");
    const labels = within(menu)
      .getAllByRole("menuitem")
      .map((x) => x.textContent);
    expect(labels).toEqual(["Open", "Open in the provider", "Move to trash"]);
    // a trailing line of the app's is dropped: one line before the app's part, one before the trash
    expect(menu.querySelectorAll('[role="separator"]').length).toBe(2);
    fireEvent.keyDown(menu, { key: "Escape" });
    fireEvent.click(screen.getByRole("button", { name: "Actions for Plan.pdf" }));
    expect(
      within(screen.getByRole("menu"))
        .getByRole("menuitem", { name: "Open in the provider" })
        .getAttribute("href"),
    ).toBe("https://drive.example.com/a");
    expect(itemMenu).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }));
  });
});

describe("MailComposer without Cc or Bcc, with its own send words", () => {
  it("leaves out the Bcc field and its toggle with bcc={false}, and Cc with cc={false}", () => {
    const { rerender } = render(<MailComposer onSend={() => {}} bcc={false} />);
    expect(screen.getByRole("button", { name: "Cc" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Bcc" })).toBeNull();
    rerender(<MailComposer onSend={() => {}} cc={false} bcc={false} />);
    expect(screen.queryByRole("button", { name: "Cc" })).toBeNull();
    expect(document.querySelector(".tf-mcomp-ccbtns")).toBeNull();
  });

  it("still shows Bcc recipients a draft already has, so nobody gets the mail unseen", () => {
    render(
      <MailComposer
        onSend={() => {}}
        bcc={false}
        defaultValue={{ to: [{ address: "a@example.com" }], bcc: [{ address: "b@example.com" }] }}
      />,
    );
    expect(screen.queryByRole("button", { name: "Bcc" })).toBeNull();
    expect(screen.getByText("b@example.com")).toBeTruthy();
  });

  it("uses sendLabel and sendingLabel on the send button", () => {
    const { rerender } = render(
      <MailComposer
        onSend={() => {}}
        sendLabel="Send for approval"
        sendingLabel="Asking…"
        defaultValue={{ to: [{ address: "a@example.com" }] }}
      />,
    );
    expect(screen.getByRole("button", { name: "Send for approval" })).toBeTruthy();
    rerender(
      <MailComposer
        onSend={() => {}}
        sending
        sendLabel="Send for approval"
        sendingLabel="Asking…"
        defaultValue={{ to: [{ address: "a@example.com" }] }}
      />,
    );
    expect(screen.getByRole("button", { name: "Asking…" })).toBeTruthy();
    rerender(<MailComposer onSend={() => {}} defaultValue={{ to: [{ address: "a@x.io" }] }} />);
    expect(screen.getByRole("button", { name: "Send" })).toBeTruthy();
  });
});

describe("AccountSwitcher's shortcut and trigger name", () => {
  const accounts = [
    { id: "m1", address: "hello@alpha.io", domain: "alpha.io" },
    { id: "m2", address: "team@beta.de", domain: "beta.de" },
  ];
  /** jsdom has no layout: elements get a size unless they sit in `.no-size`. */
  const layout = () =>
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (
      this: Element,
    ) {
      const none = this.closest(".no-size");
      return { width: none ? 0 : 200, height: none ? 0 : 40 } as DOMRect;
    });
  const press = () =>
    act(() => {
      fireEvent.keyDown(document, { key: "A", metaKey: true, shiftKey: true });
    });
  const searches = () => screen.queryAllByRole("combobox", { name: "Find an address" });

  it("opens only the first switcher that can be seen", () => {
    layout();
    render(
      <div>
        <div style={{ display: "none" }} data-testid="hidden">
          <AccountSwitcher accounts={accounts} shortcut triggerLabel="Hidden" />
        </div>
        <div inert data-testid="inert">
          <AccountSwitcher accounts={accounts} shortcut triggerLabel="Inert" />
        </div>
        <div className="no-size">
          <AccountSwitcher accounts={accounts} shortcut triggerLabel="No size" />
        </div>
        <div style={{ visibility: "hidden" }}>
          <AccountSwitcher accounts={accounts} shortcut triggerLabel="Invisible" />
        </div>
        <AccountSwitcher accounts={accounts} shortcut triggerLabel="Shown" />
        <AccountSwitcher accounts={accounts} shortcut triggerLabel="Shown too" />
      </div>,
    );
    press();
    expect(searches().length).toBe(1);
    expect(
      screen.getByRole("button", { name: "Shown, 2 addresses" }).getAttribute("aria-expanded"),
    ).toBe("true");
    expect(
      screen.getByRole("button", { name: "Shown too, 2 addresses" }).getAttribute("aria-expanded"),
    ).toBe("false");
  });

  it("does nothing when no switcher can be seen", () => {
    layout();
    render(
      <div style={{ display: "none" }}>
        <AccountSwitcher accounts={accounts} shortcut />
      </div>,
    );
    press();
    expect(searches().length).toBe(0);
  });

  it("names the trigger from triggerLabel, as text or from the picked address", () => {
    const { rerender } = render(
      <AccountSwitcher
        accounts={accounts}
        value="m2"
        triggerLabel={(a) => (a ? "Mailbox: " + a.address : "Mailbox: all inboxes")}
      />,
    );
    // the line under the address stays part of the name (what is on screen, WCAG 2.5.3)
    expect(screen.getByRole("button", { name: "Mailbox: team@beta.de, beta.de" })).toBeTruthy();
    rerender(
      <AccountSwitcher
        accounts={accounts}
        value={null}
        triggerLabel={(a) => (a ? "Mailbox: " + a.address : "Mailbox: all inboxes")}
      />,
    );
    expect(screen.getByRole("button", { name: "Mailbox: all inboxes, 2 addresses" })).toBeTruthy();
    rerender(
      <AccountSwitcher accounts={accounts} value="m1" triggerLabel="Switch from hello@alpha.io" />,
    );
    expect(
      screen.getByRole("button", { name: "Switch from hello@alpha.io, alpha.io" }),
    ).toBeTruthy();
  });
});

describe("MailRulesEditor without the all/any choice", () => {
  const rules: MailRule[] = [
    {
      id: "r1",
      name: "First",
      conditions: [{ field: "from", op: "contains", value: "a" }],
      actions: [{ type: "star" }],
    },
  ];

  it("says 'all of these match' instead of offering the choice, and new rules mean all", () => {
    const onChange = vi.fn();
    render(<MailRulesEditor defaultValue={rules} onChange={onChange} matchOption={false} />);
    const first = screen.getByRole("region", { name: "First" });
    expect(within(first).queryByRole("combobox", { name: "Match" })).toBeNull();
    expect(within(first).getByText("all of these match")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "New rule" }));
    const next = onChange.mock.lastCall![0] as MailRule[];
    expect(next[1]!.match).toBe("all");
  });

  it("still offers the choice by default", () => {
    render(<MailRulesEditor defaultValue={rules} />);
    expect(screen.getByRole("combobox", { name: "Match" })).toBeTruthy();
  });
});
