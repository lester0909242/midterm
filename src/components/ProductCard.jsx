import React, { useState } from "react";

export default function ProductCard({ product, onAddToCart }) {
  const [showOverlay, setShowOverlay] = useState(false);
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <div className="bg-white rounded-lg shadow-md flex flex-col h-full hover:shadow-lg transition-shadow">
        <div
          className="cursor-pointer w-full h-48 overflow-hidden flex justify-center items-center bg-gray-50"
          onClick={() => setShowOverlay(true)}
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            className="object-contain h-full w-full"
          />
        </div>

        <div className="flex-1 flex flex-col justify-between p-3">
          <h3 className="font-medium text-gray-900 text-sm truncate">{product.title}</h3>
          <p className="text-gray-500 text-xs truncate">{product.description}</p>
          <span className="font-bold text-gray-900 mt-1">₱{product.price}</span>
          <button
            onClick={() => setShowOverlay(true)}
            className="mt-2 bg-black text-white rounded px-4 py-1 hover:bg-gray-800 transition-colors"
          >
            Add
          </button>
        </div>
      </div>

      {/* Overlay */}
      {showOverlay && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg flex flex-col md:flex-row max-w-4xl w-full p-4 shadow-lg relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-black text-2xl font-bold"
              onClick={() => setShowOverlay(false)}
            >
              ✕
            </button>
            <div className="md:w-1/2 flex justify-center items-center p-2 bg-gray-50 rounded">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full max-h-80 object-contain rounded"
              />
            </div>
            <div className="md:w-1/2 p-4 flex flex-col justify-between">
              <h3 className="text-xl font-bold text-gray-900">{product.title}</h3>
              <p className="text-gray-500 mt-1 text-sm">{product.description}</p>
              <span className="text-lg font-bold mt-2 block text-gray-900">₱{product.price}</span>

              <div className="mt-4 flex items-center gap-2">
                <span className="font-medium text-gray-900">Quantity:</span>
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="bg-gray-200 px-2 rounded"
                >
                  -
                </button>
                <span>{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="bg-gray-200 px-2 rounded"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => {
                  onAddToCart({ ...product, quantity });
                  setShowOverlay(false);
                }}
                className="mt-4 w-full bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
