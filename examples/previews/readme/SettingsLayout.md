# SettingsLayout

Standard settings page: a label column with one sentence on what it does, controls on the right, one row per topic.

Props: `sections` ({id, title, text, badge, children}), `footer`. Stacks on narrow screens.

- Rows can be children instead of data: `<SettingsLayout><SettingsRow title="Name" text="Shown to
  others">…</SettingsRow></SettingsLayout>` (after `sections` when both are given).
