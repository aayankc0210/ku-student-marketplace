import { useState } from "react";

const initialItems = [
  { id: 1, name: "Canvas backpack", detail: "Olive, 20 L", price: 2400, qty: 1, color: "#7d8b6a" },
  { id: 2, name: "Steel water bottle", detail: "750 ml", price: 850, qty: 2, color: "#7b94a8" },
  { id: 3, name: "Wool socks", detail: "Medium, pack of 3", price: 600, qty: 1, color: "#a9786c" },
];

const money = (n) => `Rs ${n.toLocaleString("en-IN")}`;

const css = `
.cart { max-width: 640px; margin: 0 auto; padding: 32px 20px; font-family: system-ui, sans-serif; color: #1c2321; background: #fff; }
.cart * { box-sizing: border-box; }
.cart h1 { font-size: 28px; margin: 0 0 16px; }
.cart ul { list-style: none; margin: 0; padding: 0; border-top: 1px solid #e3e7e5; }
.row { display: grid; grid-template-columns: 56px 1fr auto; gap: 4px 16px; align-items: center; padding: 16px 0; border-bottom: 1px solid #e3e7e5; }
.thumb { grid-row: span 2; width: 56px; height: 56px; border-radius: 8px; }
.name { font-weight: 600; }
.muted { color: #66706c; font-size: 14px; }
.price { text-align: right; font-weight: 600; font-variant-numeric: tabular-nums; }
.stepper { grid-column: 2; display: inline-flex; align-items: center; justify-self: start; border: 1px solid #cfd6d3; border-radius: 8px; margin-top: 6px; }
.stepper button { width: 34px; height: 34px; border: 0; background: none; font-size: 18px; cursor: pointer; color: inherit; }
.stepper button:disabled { opacity: .3; cursor: default; }
.stepper span { min-width: 28px; text-align: center; font-variant-numeric: tabular-nums; }
.remove { justify-self: end; border: 0; background: none; color: #66706c; text-decoration: underline; cursor: pointer; }
.total { display: flex; justify-content: space-between; font-size: 20px; font-weight: 700; margin: 24px 0 16px; }
.checkout { width: 100%; padding: 14px; border: 0; border-radius: 8px; background: #1f5c4a; color: #fff; font-size: 16px; font-weight: 600; cursor: pointer; }
.done { border: 1px solid #e3e7e5; border-radius: 12px; padding: 28px 24px; text-align: center; }
.done-icon { width: 56px; height: 56px; margin: 0 auto 16px; border-radius: 50%; display: grid; place-items: center; background: #e4f1ec; color: #1f5c4a; font-size: 28px; font-weight: 700; }
.done p { margin: 0 0 16px; line-height: 1.5; }
.done .pickup { margin: 0; padding: 14px; border-radius: 8px; background: #f3f6f5; color: #48534f; font-size: 14px; }
.cart button:focus-visible { outline: 2px solid #1f5c4a; outline-offset: 2px; }
`;

export default function CartPage() {
  const [items, setItems] = useState(initialItems);
  const [placed, setPlaced] = useState(null);

  const changeQty = (id, delta) =>
    setItems((list) =>
      list.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
    );

  const remove = (id) => setItems((list) => list.filter((i) => i.id !== id));

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const placeOrder = () => {
    setPlaced({ count: items.length, total });
    setItems([]);
  };

  return (
    <main className="cart">
      <style>{css}</style>
      <h1>{placed ? "Order placed" : "Your cart"}</h1>

      {placed ? (
        <div className="done" role="status">
          <div className="done-icon" aria-hidden="true">✓</div>
          <p>
            Your request for {placed.count} {placed.count === 1 ? "item" : "items"} has been
            submitted. Total payable: Rs. {placed.total.toLocaleString("en-IN")} (Free - Campus
            Pickup).
          </p>
          <p className="pickup">Campus Pickup at KU Dhulikhel — meet the seller on campus and pay on pickup.</p>
        </div>
      ) : items.length === 0 ? (
        <p className="muted">Your cart is empty. Add something to see it here.</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <li className="row" key={item.id}>
                <div className="thumb" style={{ background: item.color }} aria-hidden="true" />
                <div>
                  <div className="name">{item.name}</div>
                  <div className="muted">{item.detail}</div>
                </div>
                <div className="price">{money(item.price * item.qty)}</div>

                <div className="stepper">
                  <button
                    onClick={() => changeQty(item.id, -1)}
                    disabled={item.qty === 1}
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    −
                  </button>
                  <span aria-live="polite">{item.qty}</span>
                  <button
                    onClick={() => changeQty(item.id, 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    +
                  </button>
                </div>
                <button className="remove" onClick={() => remove(item.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="total">
            <span>Total</span>
            <span>{money(total)}</span>
          </div>
          <button className="checkout" onClick={placeOrder}>Checkout</button>
        </>
      )}
    </main>
  );
}
