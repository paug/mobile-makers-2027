Select is a native dropdown in the same field box as Input (chevron flips on focus); `variant="filled"` gives the tonal container + floating label.
```jsx
<Select label="Ticket" options={[{value:'std',label:'Standard, €449'},{value:'ws',label:'Conference + workshop, €699'}]} />
<Select variant="filled" label="T-shirt" options={sizes} />
```