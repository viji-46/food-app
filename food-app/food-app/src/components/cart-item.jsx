import { DollarSign, Minus, Plus, X } from "lucide-react";
import React from "react";
import useCartStore from "../hooks/use-cart";

const CartItem = ({ item }) => {
  const { updateQty, removeFromCart, cartTotal } = useCartStore();

  const increase = () => {
    updateQty(item.id, item.quantity + 1);
  };

  const decrease = () => {
    if (item.quantity > 1) {
      updateQty(item.id, item.quantity - 1);
    } else {
      removeFromCart(item.id); // remove when qty reaches 0
    }
  };

  return (
    <div className="w-full flex items-center p-2.5">
      <div className="flex flex-col items-center justify-between gap-6 bg-gray-100 rounded-full p-2.5">
        {/* Increase */}
        <button
          type="button"
          onClick={increase}
          className="p-1 hover:bg-gray-200 rounded-full cursor-pointer"
        >
          <Plus size={18} />
        </button>

        {/* Quantity */}
        <span className="font-medium min-w-5 text-center">{item.quantity}</span>

        {/* Decrease */}
        <button
          type="button"
          onClick={decrease}
          className="p-1 hover:bg-gray-200 rounded-full cursor-pointer"
        >
          <Minus size={18} />
        </button>
      </div>

      <div className="flex items-center justify-center p-2.5 gap-2.5 ">
        <img
          src={item.image}
          alt=""
          className="w-12 md:w-16 h-auto object-contain"
        />

        <div className="flex flex-col items-start gap-2.5">
          <h2 className="text-base font-semibold text-neutral-800">
            {item.title}
          </h2>
          <div className="flex items-center justify-center gap-2.5 text-lg font-semibold text-emerald-800">
            <span>{item.quantity} x </span>
            <span className=" flex items-center gap-1">
              <DollarSign className="w-4 h-4" /> {item.price}
            </span>
          </div>
        </div>

        <div className="w-28 flex items-center gap-2.5 ml-auto">
          <span className=" flex items-center gap-1">
            <DollarSign className="w-4 h-4" /> {item.price * item.quantity}
          </span>

          <div
            className="w-8 min-w-8 h-8 rounded-full inline-flex items-center justify-center bg-gray-100 cursor-pointer"
            onClick={() => removeFromCart(item.id)}
          >
            <X />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
