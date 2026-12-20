ScrollTitle is the brand's motion signature: a Gill Sans headline whose weight breathes with scroll (regular → bold → regular) instead of any decorative typeface; use it for the hero h1 (mode="leave") and every section h2.
```jsx
<ScrollTitle as="h1" mode="leave" from={400} to={700} style={{font:'var(--type-display)'}}>Fold the future of mobile.</ScrollTitle>
<ScrollTitle style={{font:'var(--type-h2)'}}>Speakers</ScrollTitle>
```
Colour comes from `--text-heading` (ink) via base.css; override to paper on inverse surfaces.