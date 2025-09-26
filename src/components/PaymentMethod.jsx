import React from "react";
import { useNavigate } from "react-router-dom";

export default function PaymentMethod({ product }) {
  const navigate = useNavigate();
  if (!product) return <p className="p-4">No product selected.</p>;

  const paymentMethods = [
    { name: "BPI", color: "bg-blue-600", hover: "hover:bg-blue-700", logo: "/src/assets/bpi.png" },
    { name: "GCash", color: "bg-green-600", hover: "hover:bg-green-700", logo: "/src/assets/gcash.png" },
    { name: "Maya", color: "bg-purple-600", hover: "hover:bg-purple-700", logo: "/src/assets/maya.png" },
    { name: "Visa", color: "bg-gray-800", hover: "hover:bg-gray-900", logo: "/src/assets/visa.png" },
    { name: "COD", color: "bg-gray-600", hover: "hover:bg-gray-700", logo: "/src/assets/cod.png" },
  ];

  const handlePayment = (method) => {
    alert(`You selected ${method} for ${product.title}`);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <h2 className="text-2xl font-bold mb-6">Choose Payment Method</h2>
      <p className="mb-6">Product: {product.title} - ₱{product.price}</p>
      <div className="flex flex-col gap-4 w-full max-w-sm">
        {paymentMethods.map((pm) => (
          <button
            key={pm.name}
            onClick={() => handlePayment(pm.name)}
            className={`flex items-center gap-3 px-4 py-2 rounded ${pm.color} text-white ${pm.hover}`}
          >
            <img src={pm.logo} alt={pm.name} className="h-6 w-6 object-contain" />
            <span className="font-medium">{pm.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
