FoldedCard is the "page-ear" card: the top-right corner is cut on the diagonal and a real flap (one flat tone, `--paper-2`, no gradient) rests over a blurred cast shadow, so the corner reads as paper actually folded back. The fold grows one step on hover / focus-within (lg to xl by default) while the sheet lifts 2px. `foldSize` says how much the content matters: `sm` for dense lists and the schedule, `md` for standard cards, `lg` for highlighted content and tickets, `xl` for the lead card of a page (one per page).
```jsx
<FoldedCard foldSize="lg" onClick={open}>
  <FoldedCardMedia height={288}>
    <FoldedCardImage src={photo} alt="" hue="cyan" />
    <FoldedCardOverlay />
    <FoldedCardPin corner="top-left" tone="brand">NEW</FoldedCardPin>
    <FoldedCardInsetLabel>FEATURED</FoldedCardInsetLabel>
  </FoldedCardMedia>
  <FoldedCardContent stagger>
    <h3 style={{font:'var(--type-h4)',margin:0}}>Fold the future of mobile.</h3>
    <p style={{font:'var(--type-body-sm)',color:'var(--text-secondary)',margin:0}}>One day of talks for the people who build for phones.</p>
    <FoldedCardFooter style={{paddingRight:120}}>Camille Roux · 5 MIN</FoldedCardFooter>
  </FoldedCardContent>
  <FoldedCardAction always><Button size="sm">Read more</Button></FoldedCardAction>
</FoldedCard>
```
Rules: pins and inset labels never go top-right (the ear lives there). Keep `radius` at 0 on brand surfaces; `tone="inverse"` gives the graphite sheet with a dark flap. The fold must never overlap a pin or text: without a media, keep the first line clear of it. Children are the FoldedCard parts, they read the same hover context (media zoom, action unfold).