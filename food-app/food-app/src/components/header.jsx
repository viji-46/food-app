import { Apple, Leaf, Menu, Store, X } from "lucide-react";
import React, { useState } from "react";
import Dropdown from "./ui/dropdown";
import useMobileMenuModal from "../hooks/use-mobile-menu-modal";

const items = [
  {
    value: "grocery",
    label: "Grocery",
    icon: <Store className="w-4 h-4 text-emerald-600" />,
  },
  {
    value: "fruits",
    label: "Fruits",
    icon: <Apple className="w-4 h-4 text-red-600" />,
  },
  {
    value: "vegetables",
    label: "Vegetables",
    icon: <Leaf className="w-4 h-4 text-green-600" />,
  },
];
const Header = () => {
  const [selected, setSelected] = useState(items[0]);

  const { isOpen, onOpen, onClose } = useMobileMenuModal();
  return (
    <div className="w-full flex items-center justify-between p-4 md:p-8">
      <div className="flex items-center justify-center gap-2">
        <img className="w-32 h-auto object-contain" src="logo.svg" alt="Logo" />
        <div className="hidden md:block ml-4">
          <Dropdown
            items={items}
            selected={selected}
            onSelect={setSelected}
            placeholder="Choose Category"
          />
        </div>
      </div>

      <div className="hidden md:flex items-center justify-center gap-4">
        <ul>
          <li>
            <a href="#">Shops</a>
          </li>
        </ul>
        <ul>
          <li>
            <a href="#">Offers</a>
          </li>
        </ul>
        <ul>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
        <ul>
          <li>
            <a href="#">Pages</a>
          </li>
        </ul>

        <button
          type="button"
          className="px-3 py-1.5 rounded-md bg-emerald-700 hover:shadow-md text-sm font-semibold text-white"
        >
          Join
        </button>
        <button
          type="button"
          className="px-3 py-1.5 rounded-md bg-emerald-700 hover:shadow-md text-sm font-semibold text-white"
        >
          Become a Seller
        </button>
      </div>

      <div className="block md:hidden cursor-pointer" onClick={onOpen}>
        <Menu />
      </div>

      {isOpen && (
        <div className="fixed top-0 right-0 bottom-0 w-3/4 md:w-1/4 bg-white transition duration-150 p-4">
          <div
            className="w-full flex items-center justify-end cursor-pointer"
            onClick={onClose}
          >
            <X />
          </div>

          <div className="flex flex-col items-start justify-start gap-12 mt-8">
            <ul>
              <li>
                <a href="#">Shops</a>
              </li>
            </ul>
            <ul>
              <li>
                <a href="#">Offers</a>
              </li>
            </ul>
            <ul>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
            <ul>
              <li>
                <a href="#">Pages</a>
              </li>
            </ul>

            <div className="flex items-center justify-evenly gap-5 w-full">
              <button
                type="button"
                className="px-3 w-full py-1.5 rounded-md bg-emerald-700 hover:shadow-md text-sm font-semibold text-white"
              >
                Join
              </button>
              <button
                type="button"
                className="px-3 w-full py-1.5 rounded-md bg-emerald-700 hover:shadow-md text-sm font-semibold text-white"
              >
                Become a Seller
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
