# ContentCalendar

A month of posts as thumbnails, not text: each day shows up to `maxPerDay` thumbnails with a status dot, then "+n" (`onDayOpen`). Empty days show "+" for a new post (`onCreate`).

- **Reschedule**: drag a thumbnail to another day, or focus it, press Space, choose a day with the arrow keys and press Enter (Escape cancels). `onMove(id, date)` gets the new moment with the same time of day.
- **Phones**: narrower than 640px (or `view="agenda"`) it lists the days that have posts.
- The week starts as the locale says (`weekStartsOn` to set it); month, selection and view can be controlled. Times follow `UIProvider timeZone`.
