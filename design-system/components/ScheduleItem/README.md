ScheduleItem is one programme row (mono time, kind badge, title, speaker, stage); stack them with no gap, each row draws its own top crease.
```jsx
<ScheduleItem time="09:30" duration="45 min" kind="keynote" title="Fold the future" speaker="Camille Roux" stage="Stage A" topics={['iOS']} />
```
The layout follows the width of the row, not the screen: under 560px, time, duration and stage share one line and the title takes the full width; from 560px they move to a 120px column on the left.
