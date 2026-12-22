TicketCard is a pricing tier drawn as a perforated paper ticket (`fold-lg` corner, dashed tear line with round notches); mark one tier featured.
```jsx
<TicketCard name="Conference" price={449} oldPrice={549} badge="Early bird" period="per person · incl. VAT" features={['2 days','Lunch & coffee','Closing party']} onSelect={buy} />
<TicketCard featured name="Conf + Workshop" price={699} … />
```