import { SideRail } from "@twentyfirstmedia/ui-core";

export default function Preview() {
  return (
    <div style={{ display: "flex", minHeight: 440 }}>
      <SideRail
        toggle
        label="Main"
        top={[
          { label: "Home", icon: "home", active: true, href: "#home" },
          { label: "Inbox", icon: "inbox", count: 4, href: "#inbox" },
          { label: "Projects", icon: "folder", href: "#projects" },
          { label: "Reports", icon: "chart", href: "#reports" },
        ]}
        bottom={[{ label: "Settings", icon: "settings", href: "#settings" }]}
      />
    </div>
  );
}
