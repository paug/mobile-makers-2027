Tabs switch between views of one thing (Day 1 / Day 2, Stage A / B); line variant for page sections, boxed for compact filters. One tab stop: arrow keys, Home and End move between tabs.
```jsx
<Tabs items={[{value:'d1',label:'Thu 15 April'},{value:'d2',label:'Fri 16 April'}]} value={day} onChange={setDay} />
```