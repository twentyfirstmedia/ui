# AutoReplyEditor

The out-of-office reply: on or off, an optional period (from, until), subject and message, and whether only contacts get it. The badge says the state ("On until April 24"). Dates come back as `Date`s.

- `before` sits above the fields; `footer` adds controls next to "Save".

- `withTime` makes start and end moments with a time of day, picked and shown in
  `UIProvider timeZone`; without it they are whole days as on the calendar.
- `contactsOnly={false}` leaves out "Only reply to my contacts" (your server cannot do it).
- `hint` replaces the built-in hint under the fields (`null` leaves it out).

```tsx
<AutoReplyEditor withTime contactsOnly={false} hint="Replies once per sender a day." />
```
