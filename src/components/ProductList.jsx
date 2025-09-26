import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products, cart, setCart }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={(item) => {
            const existing = cart.find((c) => c.id === item.id);
            if (existing) {
              setCart(
                cart.map((c) =>
                  c.id === item.id
                    ? { ...c, quantity: c.quantity + item.quantity }
                    : c
                )
              );
            } else {
              setCart([...cart, item]);
            }
          }}
        />
      ))}
    </div>
  );
}
