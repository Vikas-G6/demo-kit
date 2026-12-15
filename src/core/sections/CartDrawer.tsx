import "./CartDrawer.css";
import { useCart } from "./CartContext";

export default function CartDrawer() {
  const { items, update, drawerOpen, setDrawerOpen, whatsapp } = useCart();

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  function checkout() {
    const lines = items.map((i) => `${i.name} x${i.qty} = ₹${(i.price * i.qty).toLocaleString("en-IN")}`).join("\n");
    const text = `Hello! I'd like to order:\n\n${lines}\n\nTotal: ₹${subtotal.toLocaleString("en-IN")}`;
    window.open(`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <>
      {drawerOpen && <div className="cart-backdrop" onClick={() => setDrawerOpen(false)} aria-hidden="true" />}
      <aside className={`cart-drawer${drawerOpen ? " cart-drawer--open" : ""}`} aria-label="Shopping cart">
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">Your Cart</h2>
          <button className="cart-drawer__close" onClick={() => setDrawerOpen(false)} aria-label="Close cart">&#10005;</button>
        </div>

        {items.length === 0 ? (
          <p className="cart-drawer__empty">Your cart is empty.</p>
        ) : (
          <>
            <ul className="cart-drawer__list">
              {items.map((item) => (
                <li key={item.id} className="cart-drawer__item">
                  <div className="cart-drawer__item-info">
                    <span className="cart-drawer__item-name">{item.name}</span>
                    <span className="cart-drawer__item-price">&#8377;{(item.price * item.qty).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="cart-drawer__qty">
                    <button onClick={() => update(item.id, item.qty - 1)} aria-label="Decrease quantity">&#8722;</button>
                    <span>{item.qty}</span>
                    <button onClick={() => update(item.id, item.qty + 1)} aria-label="Increase quantity">&#43;</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cart-drawer__footer">
              <p className="cart-drawer__subtotal">Subtotal: <strong>&#8377;{subtotal.toLocaleString("en-IN")}</strong></p>
              <button className="cart-drawer__checkout" onClick={checkout}>Checkout via WhatsApp</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
