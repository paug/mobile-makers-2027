Dialog is a modal paper sheet on an ink scrim that unfolds from its top hinge; confirmations, ticket-hold timers, speaker bios. Escape and scrim click close it. Focus moves into the panel, stays there, and returns to the opener on close.
```jsx
<Dialog open={open} onClose={close} eyebrow="Tickets" title="Hold expires in 9:41" footer={<><Button variant="ghost" onClick={close}>Later</Button><Button>Checkout</Button></>}>…</Dialog>
```