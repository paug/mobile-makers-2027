Button is the primary call to action, a plain sharp rectangle that lifts on hover and scales down while pressed; one `primary` per view, `secondary` beside it.
```jsx
<Button variant="primary" size="lg" iconRight="arrow-right">Get tickets</Button>
<Button variant="secondary">See schedule</Button>
```
Variants: primary (red) · secondary (paper outline) · accent (cyan, for ticket/pricing moments) · inverse (graphite) · ghost (flat, nav/footer). Sizes sm 36 / md 44 / lg 56. `as="a"` with `href` for links.