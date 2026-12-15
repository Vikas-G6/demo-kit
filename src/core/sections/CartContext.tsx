import { createContext, useContext, useState, type ReactNode } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

interface CartCtx {
  items: CartItem[];
  add: (item: Omit<CartItem, "qty">) => void;
  update: (id: string, qty: number) => void;
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  whatsapp: string;
}

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children, whatsapp }: { children: ReactNode; whatsapp: string }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  function add(item: Omit<CartItem, "qty">) {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      return existing
        ? prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...item, qty: 1 }];
    });
    setDrawerOpen(true);
  }

  function update(id: string, qty: number) {
    setItems((prev) => qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  }

  return <Ctx.Provider value={{ items, add, update, drawerOpen, setDrawerOpen, whatsapp }}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
