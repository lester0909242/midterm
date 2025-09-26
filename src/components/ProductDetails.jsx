import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="bg-white shadow rounded-lg p-6 max-w-4xl mx-auto">
      {/* Image + Info layout */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Image */}
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full aspect-square object-contain bg-gray-100 rounded"
        />

        {/* Details */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{product.title}</h2>
          <p className="text-gray-500 mt-2">{product.description}</p>
          <p className="text-orange-600 text-2xl font-bold mt-4">
            ₱{product.price}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            ⭐ {product.rating} | Stock: {product.stock}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="mt-6 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
