import { useState } from "react";
import "./ProductGrid.css";
import Section from "../components/Section";
import Button from "../components/Button";
import { CartProvider, useCart } from "./CartContext";
import CartDrawer from "./CartDrawer";
import type { ProductGridSection, ProductItem } from "../types";

export default function ProductGrid(props: ProductGridSection) {
  return (
    <CartProvider whatsapp={props.whatsapp}>
      <ProductGridInner {...props} />
      <CartDrawer />
    </CartProvider>
  );
}

function ProductGridInner({ heading, items }: ProductGridSection) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [active, setActive] = useState("All");
  const [preview, setPreview] = useState<ProductItem | null>(null);
  const { add, setDrawerOpen } = useCart();

  const filtered = active === "All" ? items : items.filter((i) => i.category === active);

  function handleAdd(item: ProductItem) {
    add({ id: item.id, name: item.name, price: item.price });
    setDrawerOpen(true);
  }

  return (
    <Section id="productGrid" heading={heading}>
      <div className="pg__chips" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button
            key={c}
            className={`pg__chip${active === c ? " pg__chip--active" : ""}`}
            onClick={() => setActive(c)}
            aria-pressed={active === c}
          >{c}</button>
        ))}
      </div>

      <ul className="pg__grid">
        {filtered.map((item) => (
          <li key={item.id} className="pg__card">
            <button className="pg__img-btn" onClick={() => setPreview(item)} aria-label={`Quick view ${item.name}`}>
              <img src={item.image.src} alt={item.image.alt} className="pg__img" loading="lazy" />
              {item.badge && <span className="pg__badge">{item.badge}</span>}
            </button>
            <div className="pg__info">
              <p className="pg__name">{item.name}</p>
              <p className="pg__price">&#8377;{item.price.toLocaleString("en-IN")}</p>
              <Button variant="secondary" onClick={() => handleAdd(item)}>Add to cart</Button>
            </div>
          </li>
        ))}
      </ul>

      {preview && (
        <dialog className="pg__dialog" open aria-modal="true" aria-label={preview.name}>
          <div className="pg__dialog-backdrop" onClick={() => setPreview(null)} />
          <div className="pg__dialog-content">
            <button className="pg__dialog-close" onClick={() => setPreview(null)} aria-label="Close">&#10005;</button>
            <div className="pg__dialog-layout">
              <div className="pg__dialog-imgs">
                {(preview.images ?? [preview.image]).map((img, i) => (
                  <img key={i} src={img.src} alt={img.alt} className="pg__dialog-img" loading="lazy" />
                ))}
              </div>
              <div className="pg__dialog-body">
                <p className="pg__dialog-cat">{preview.category}</p>
                <h3 className="pg__dialog-name">{preview.name}</h3>
                <p className="pg__dialog-price">&#8377;{preview.price.toLocaleString("en-IN")}</p>
                {preview.description && <p className="pg__dialog-desc">{preview.description}</p>}
                <Button onClick={() => { handleAdd(preview); setPreview(null); }}>Add to cart</Button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </Section>
  );
}
