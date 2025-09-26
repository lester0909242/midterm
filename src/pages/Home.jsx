import React, { useEffect, useState } from 'react';
import HeroBanner from '../components/HeroBanner';
import CategoryTiles from '../components/CategoryTiles';
import ProductList from '../components/ProductList';
import { fetchProducts, fetchCategories } from '../api/products';

export default function Home({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchProducts()
      .then(data => {
        setProducts(data.products);
        setFiltered(data.products);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (category) {
      setFiltered(products.filter(p => p.category === category));
    } else {
      setFiltered(products);
    }
  }, [category, products]);

  return (
    <div>
      <HeroBanner />
      <CategoryTiles />
      {/* Optionally a search + filter bar here */}
      <ProductList products={filtered} addToCart={addToCart} />
    </div>
  );
}
