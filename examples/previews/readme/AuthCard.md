# AuthCard

Centered card for sign-in, sign-up, password reset, two-step codes and invites.

Props: `title`, `text`, `icon` + `tint` (for non-sign-in steps), `brand`, `foot` (the one secondary link), children (fields and one primary Button).

- One task per card, one primary button. Secondary paths go in the footer.
- After "Send reset link", swap to a confirmation card that doesn't reveal whether the account exists.
- Put it on the `canvas` color with a small "Back" link at top-left.

- `aside` puts a brand panel beside the form (above it on phones): the product name, one sentence,
  who may sign in. `style` and `className` then go to the pair.

```tsx
<AuthCard title="Sign in" aside={<><b>Northwind</b><p>For the team only.</p></>}>
  …
</AuthCard>
```
