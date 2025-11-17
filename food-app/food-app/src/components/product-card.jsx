import { ShoppingBag } from "lucide-react";

import useCartStore from "../hooks/use-cart";

const ProductCard = ({ product }) => {
  const discount = product.discountPercentage || null;

  const { addToCart } = useCartStore();

  const oldPrice = discount
    ? (product.price / (1 - discount / 100)).toFixed(2)
    : null;

  return (
    <div className="bg-white relative rounded-xl p-4 shadow-sm hover:shadow-md transition flex flex-col h-84">
      {/* Discount Badge */}
      {discount && (
        <span className="absolute bg-yellow-400 text-white text-xs px-2 py-1 rounded-full right-3 top-3 z-10">
          -{discount.toFixed(0)}%
        </span>
      )}

      {/* IMAGE AREA — FIXED HEIGHT */}
      <div className="w-full h-36 flex items-center justify-center mb-3">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full object-contain"
        />
      </div>

      {/* TEXT AREA */}
      <div className="flex flex-col flex-1">
        {/* Title — fixed height using line clamp */}
        <p className="font-semibold text-gray-800 line-clamp-2">
          {product.title}
        </p>

        {/* Category/brand — fixed height */}
        <p className="text-sm text-gray-500 line-clamp-1 ">
          {product.brand} · {product.category}
        </p>

        {/* PUSH PRICE + CART TO BOTTOM */}
        <div className="mt-auto pt-2">
          {/* Price */}
          <div className="flex items-center justify-between">
            {oldPrice && (
              <p className="line-through text-gray-400 text-sm">${oldPrice}</p>
            )}
            <p className="text-green-600 font-bold text-lg">${product.price}</p>

            {/* Cart Button */}
            <button
              onClick={() => addToCart(product)}
              className="mt-2 flex items-center justify-center gap-2 bg-green-50 text-green-700 border border-green-200 px-1.5 rounded-md hover:bg-green-100 transition"
            >
              <ShoppingBag className="w-4 h-4" /> Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
