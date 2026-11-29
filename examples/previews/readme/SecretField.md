# SecretField

`SecretField` shows a stored credential without exposing it; `MoneyInput` takes amounts in the locale's format with a VAT rate.

SecretField: `prefix`, `last4`, `value` (shown only after `onReveal` resolves truthy; ask for a passkey there), `meta`, `onCopy`, `onRotate`.
MoneyInput: `label`, `value` / `onChange(number)`, `currency`, `vat` + `onVat` + `vatOptions`, `showGross`, `hint`, `error`. Parses and formats in the `UIProvider` locale.

- Never render a full secret by default; reveal is a step-up action.
- Amounts are right-aligned tabular mono so columns line up.

**Write-only** (`writeOnly`): enter a secret once and never see it again. A password field with
"Save" (`onSave(value)`, a promise keeps it busy, a rejection shows its message); afterwards only
"Stored" and "Replace" (`stored` controls it). `value`, `onReveal` and `onCopy` are ignored, the
field cannot be copied from and is emptied after saving.

```tsx
<SecretField writeOnly label="API key" stored={hasKey} onSave={(v) => api.storeKey(v)} />
```
