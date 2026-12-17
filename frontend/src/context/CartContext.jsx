import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

const cartImage = (src) => src.replace('w=600&q=70', 'w=300&q=70');

const initialItems = [
  {
    id: 'monstera-deliciosa',
    name: 'Monstera Deliciosa',
    botanical: 'Monstera deliciosa',
    price: 48,
    originalPrice: 48,
    size: 'L',
    qty: 1,
    image: cartImage(
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=70',
    ),
    alt: 'Monstera',
  },
  {
    id: 'calathea-orbifolia',
    name: 'Calathea Orbifolia',
    botanical: 'Goeppertia orbifolia',
    price: 38,
    originalPrice: 38,
    size: 'M',
    qty: 1,
    image: cartImage(
      'https://images.unsplash.com/photo-1602923668104-8f9e03e77e62?auto=format&fit=crop&w=600&q=70',
    ),
    alt: 'Calathea',
  },
  {
    id: 'rubber-plant',
    name: 'Rubber Plant',
    botanical: "Ficus elastica 'Burgundy'",
    price: 35,
    originalPrice: 44,
    size: 'L',
    qty: 1,
    image: cartImage(
      'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=70',
    ),
    alt: 'Rubber Plant',
  },
];

export function CartProvider({ children }) {
  const [items, setItems] = useState(initialItems);

  const addItem = (plant, qty = 1) => {
    setItems((current) => {
      const existing = current.find(
        (item) => item.id === plant.id && item.size === plant.size,
      );

      if (existing) {
        return current.map((item) =>
          item.id === plant.id && item.size === plant.size
            ? { ...item, qty: item.qty + qty }
            : item,
        );
      }

      return [
        ...current,
        {
          id: plant.id,
          name: plant.name,
          botanical: plant.botanical,
          price: plant.price,
          originalPrice: plant.originalPrice ?? plant.price,
          size: plant.size,
          qty,
          image: cartImage(plant.image),
          alt: plant.alt ?? plant.name,
        },
      ];
    });
  };

  const updateQty = (id, size, delta) => {
    setItems((current) =>
      current
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeItem = (id, size) => {
    setItems((current) =>
      current.filter((item) => !(item.id === id && item.size === size)),
    );
  };

  const value = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.originalPrice * item.qty,
      0,
    );
    const total = items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0,
    );
    return {
      items,
      count,
      subtotal,
      discount: subtotal - total,
      total,
      addItem,
      updateQty,
      removeItem,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
