Input is the text field: `outlined` (default) has the label above a paper box; `filled` is the M3 Expressive touch, a tonal container with a floating label and a bottom indicator that springs in on focus. Both morph their radius 12 → 16 while focused.
```jsx
<Input label="Work email" placeholder="you@company.com" icon="mail" required />
<Input variant="filled" label="Promo code" help="Case-insensitive" />
```
Use one variant per form. Filled suits dense checkout/mobile forms; outlined suits sparse marketing forms.