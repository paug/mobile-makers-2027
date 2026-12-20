Icon renders a Lucide glyph (CDN, 2px stroke) that inherits the text colour; use it inside buttons, list rows and labels, never as decoration on its own.
```jsx
<Icon name="arrow-right" size={18} />
```
~40 common Lucide names are inlined (arrows, chevrons, x, check, plus, menu, search, calendar, calendar-plus, clock, map-pin, map, mail, lock, ticket, share-2, smartphone, info, alerts, linkedin, youtube, user(s), mic, coffee, star, globe, heart, filter, settings…); other names load from the lucide-static CDN as a mask. Sizes: 16 in labels/badges, 18–20 in buttons, 24 in list rows.