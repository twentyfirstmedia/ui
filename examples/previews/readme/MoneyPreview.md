# MoneyPreview

Money that moves: the amount large and with cents, the currency (EUR by default, formatted in the provider's locale), the recipient masked, account and reference, the bookings it writes with their sum, or the payment a refund goes back to. Shows "Needs a fresh passkey" unless `stepUp={false}`; pair it with `ApprovalCard stepUp`.


- `label` names the bookings table (default the `title` when it is a string, else "Bookings").
- Bookings take `net` and `tax`: with either on any booking the table shows Net, Tax and Gross
  columns, all summed in the total row. `meta` is a line under the text (category, project).
