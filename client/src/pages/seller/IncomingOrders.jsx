import { useState } from "react";

const sampleOrders = [
  { id: "1001", buyer: "Aarav Sharma", item: "Canvas backpack", qty: 1, total: 2400, date: "26 Dec", status: "Pending" },
  { id: "1002", buyer: "Sneha KC", item: "Steel water bottle", qty: 2, total: 1700, date: "25 Dec", status: "Pending" },
  { id: "1003", buyer: "Bibek Thapa", item: "Wool socks", qty: 1, total: 600, date: "24 Dec", status: "Accepted" },
];

const css = `
.orders { max-width: 960px; margin: 0 auto; padding: 32px 20px; font-family: system-ui, sans-serif; color: #14231e; background: #f4f8f6; border-radius: 16px; }
.orders * { box-sizing: border-box; }
.orders h2 { margin: 0 0 4px; font-size: 28px; letter-spacing: -.02em; }
.sub { margin: 0 0 20px; color: #61716a; }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; margin-bottom: 20px; }
.stat { background: #fff; border-radius: 12px; padding: 16px; border-top: 4px solid #1f5c4a; box-shadow: 0 4px 14px rgba(20,60,45,.07); }
.stat span { color: #61716a; font-size: 13px; }
.stat strong { display: block; margin-top: 4px; font-size: 24px; }
.orders-scroll { overflow-x: auto; background: #fff; border-radius: 14px; box-shadow: 0 10px 30px rgba(20,60,45,.09); }
.orders table { width: 100%; min-width: 760px; border-collapse: collapse; font-size: 14px; }
.orders th, .orders td { padding: 14px 16px; text-align: left; white-space: nowrap; border-bottom: 1px solid #edf1ef; }
.orders th { background: #1f5c4a; color: #fff; font-size: 13px; font-weight: 600; }
.orders tbody tr { transition: background .15s; }
.orders tbody tr:hover { background: #f1f8f5; }
.orders tbody tr:last-child td { border-bottom: 0; }
.buyer { display: flex; align-items: center; gap: 10px; font-weight: 600; }
.avatar { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: #dcefe7; color: #1f5c4a; font-size: 12px; }
.badge { padding: 5px 11px; border-radius: 99px; font-size: 12px; font-weight: 600; }
.badge.Pending { background: #fdf1d6; color: #805b00; }
.badge.Accepted { background: #dcefe7; color: #1f5c4a; }
.badge.Declined { background: #fbe9e7; color: #9c2f22; }
.orders button { padding: 7px 14px; margin-right: 8px; border-radius: 8px; border: 1px solid #cfd9d5; background: #fff; color: #14231e; font-weight: 600; cursor: pointer; }
.orders button:hover { filter: brightness(.94); }
.orders button.accept { background: #1f5c4a; border-color: #1f5c4a; color: #fff; }
.orders button:focus-visible { outline: 2px solid #1f5c4a; outline-offset: 2px; }
`;

export default function IncomingOrders({ orders: initial = sampleOrders }) {
  const [orders, setOrders] = useState(initial);

  const setStatus = (id, status) =>
    setOrders((list) => list.map((o) => (o.id === id ? { ...o, status } : o)));

  return (
    <section className="orders">
      <style>{css}</style>
      <h2>Incoming Orders</h2>
      <p className="sub">Review and respond to requests from buyers.</p>
      <div className="stats">
        <div className="stat"><span>Total orders</span><strong>{orders.length}</strong></div>
        <div className="stat"><span>Pending</span><strong>{orders.filter((o) => o.status === "Pending").length}</strong></div>
        <div className="stat">
          <span>Accepted value</span>
          <strong>
            Rs {orders.filter((o) => o.status === "Accepted").reduce((sum, o) => sum + o.total, 0).toLocaleString("en-IN")}
          </strong>
        </div>
      </div>
      <div className="orders-scroll">
        <table>
          <thead>
            <tr>
              {["Order", "Buyer", "Item", "Qty", "Total", "Date", "Status", "Action"].map((h) => (
                <th key={h} scope="col">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 && (
              <tr>
                <td colSpan={8}>No incoming orders yet.</td>
              </tr>
            )}
            {orders.map((o) => (
              <tr key={o.id}>
                <td>#{o.id}</td>
                <td>
                  <div className="buyer">
                    <span className="avatar" aria-hidden="true">{o.buyer.split(" ").map((w) => w[0]).join("")}</span>
                    {o.buyer}
                  </div>
                </td>
                <td>{o.item}</td>
                <td>{o.qty}</td>
                <td>Rs {o.total.toLocaleString("en-IN")}</td>
                <td>{o.date}</td>
                <td><span className={`badge ${o.status}`}>{o.status}</span></td>
                <td>
                  {o.status === "Pending" ? (
                    <>
                      <button className="accept" onClick={() => setStatus(o.id, "Accepted")}>Accept</button>
                      <button onClick={() => setStatus(o.id, "Declined")}>Decline</button>
                    </>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
