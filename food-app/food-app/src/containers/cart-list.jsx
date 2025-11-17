import React from "react";
import useCartModal from "../hooks/use-cart-modal";
import { DollarSign, ShoppingBag, X } from "lucide-react";
import useCartStore from "../hooks/use-cart";
import CartItem from "../components/cart-item";

const CartList = () => {
  const { isOpen, onOpen, onClose } = useCartModal();
  const { cart, cartCount, cartTotal } = useCartStore();

  console.log(cart);
  return (
    <div className="fixed p-4 top-0 right-0 bottom-0 w-full md:w-1/2 bg-white z-50 space-y-4">
      <div
        onClick={onClose}
        className="flex items-center justify-between w-full cursor-pointer"
      >
        <div className="flex items-center gap-2 text-sm text-emerald-700">
          <ShoppingBag className="min-w-5 min-h-5" />
          <span className="text-lg font-semibold whitespace-nowrap">
            {cartCount()} items
          </span>
        </div>

        <div className=" w-10 h-10 rounded-full bg-gray-200 inline-flex justify-center items-center">
          <X />
        </div>
      </div>

      <div className="w-full  h-[calc(100vh-160px)] overflow-y-scroll">
        {cart.map((item, idx) => (
          <CartItem key={idx} item={item} />
        ))}
      </div>
      <button
        type="button"
        className="w-full p-2 rounded-full bg-emerald-700 text-white flex items-center justify-between"
      >
        Checkout
        <span className="w-auto whitespace-nowrap h-10 bg-white text-emerald-700 rounded-full flex items-center justify-center gap-1.5 px-6 text-lg font-bold">
          <DollarSign /> {cartTotal().toFixed(2)}
        </span>
      </button>
    </div>
  );
};

export default CartList;
