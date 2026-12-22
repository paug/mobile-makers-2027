Card is the paper surface: a sharp rectangle with a hairline border, soft shadow and the signature folded top-right corner (`fold-md`, 40px); tint a whole card in one hue instead of adding accents.
```jsx
<Card><h3>Workshop</h3><p>…</p></Card>
<Card tone="brand" shadow="lg">…</Card>
```
Tones: paper · brand (red, white text) · accent (cyan, ink text) · green · graphite · inverse. `red` is an alias of brand.