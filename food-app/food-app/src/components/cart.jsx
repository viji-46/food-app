import { DollarSign, ShoppingBag } from "lucide-react";
import React from "react";
import useCartStore from "../hooks/use-cart";
import useCartModal from "../hooks/use-cart-modal";

const Cart = () => {
  const { cartCount, cartTotal } = useCartStore();
  const { onOpen } = useCartModal();

  return (
    <div
      className="fixed w-auto h-28 rounded-l-md bg-emerald-700 right-0 top-1/2 -translate-y-1/2 p-3 flex flex-col items-center justify-center gap-2 cursor-pointer"
      onClick={onOpen}
    >
      <div className="flex items-center gap-2 text-sm text-white">
        <ShoppingBag className="min-w-5 min-h-5" />
        <span className="text-lg font-semibold whitespace-nowrap">
          {cartCount()} items
        </span>
      </div>

      <button
        type="button"
        className="w-full rounded-md px-2.5 py-1.5 text-center bg-white text-emerald-700 text-lg font-semibold flex items-center gap-2 cursor-pointer"
      >
        <DollarSign />
        {cartTotal().toFixed(2)}
      </button>
    </div>
  );
};

export default Cart;
