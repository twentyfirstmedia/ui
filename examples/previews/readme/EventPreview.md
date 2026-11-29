# EventPreview

A calendar event an agent wants to create or change: title, day and time in the provider's locale (`timeZone` optional, `allDay`), place, calendar, the guests with their answer (accepted, maybe, declined, no answer) and the events it overlaps.

- `facts` adds rows after when, place and calendar (organizer, video link, reminder).
- Times follow `timeZone`, else `UIProvider timeZone`, else the browser's zone.
