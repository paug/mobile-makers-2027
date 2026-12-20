Unfold is how sheets appear: hinged on one edge, they swing from edge-on to face-on on the soft spring, the shade lifting as they open. Use it on cards entering a grid, the Dialog panel, and section blocks. UnfoldList staggers a set.
```jsx
<Unfold from="top"><Card>…</Card></Unfold>
<UnfoldList from="bottom" stagger={70}>{cards}</UnfoldList>
```
Never on text alone; only on paper surfaces.
