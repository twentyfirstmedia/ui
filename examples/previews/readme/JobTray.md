# JobTray

The jobs an app runs in the background (renders, videos, edits), started here or by an agent.

- **Panel** (default): a collapsible list with each job's state, its progress (a bar, or a moving one while the share is unknown), the current step, the estimated cost, and Cancel or Retry. `floating` pins it to the bottom right of the window.
- **Pill** (`variant="pill"`): a button for the top bar with the number of running (or failed) jobs that opens the list as a popover, as a sheet on phones.
- Finished and failed jobs are announced to screen readers. A job with `href` links its title to the result; `onDismiss` and `onClearFinished` tidy the list. Costs use the provider's locale and `currency` (default EUR).
