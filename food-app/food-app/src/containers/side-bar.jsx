import {
  Apple,
  Beef,
  Cookie,
  Dog,
  Home,
  Milk,
  ChefHat,
  Coffee,
  Wine,
} from "lucide-react";
import AccordionItem from "../components/accordion-item";

const Sidebar = () => {
  return (
    <div className="hidden md:block w-64 bg-white min-h-screen p-4 space-y-2">
      <AccordionItem
        title="Fruits & Vegetables"
        icon={<Apple className="w-4 h-4 text-green-600" />}
      >
        <ul className="space-y-1">
          <li>Fresh Fruits</li>
          <li>Fresh Vegetables</li>
          <li>Organic</li>
        </ul>
      </AccordionItem>

      <AccordionItem
        title="Meat & Fish"
        icon={<Beef className="w-4 h-4 text-red-500" />}
      >
        <ul className="space-y-1">
          <li>Chicken</li>
          <li>Fish</li>
          <li>Mutton</li>
        </ul>
      </AccordionItem>

      <AccordionItem
        title="Snacks"
        icon={<Cookie className="w-4 h-4 text-yellow-600" />}
      >
        <ul className="space-y-1">
          <li>Chips</li>
          <li>Biscuits</li>
          <li>Chocolates</li>
        </ul>
      </AccordionItem>

      <AccordionItem
        title="Pet Care"
        icon={<Dog className="w-4 h-4 text-orange-500" />}
      >
        <ul className="space-y-1">
          <li>Dog Food</li>
          <li>Cat Food</li>
          <li>Accessories</li>
        </ul>
      </AccordionItem>

      <AccordionItem
        title="Home & Cleaning"
        icon={<Home className="w-4 h-4 text-blue-600" />}
      >
        <ul className="space-y-1">
          <li>Detergents</li>
          <li>Cleaners</li>
          <li>Disinfectants</li>
        </ul>
      </AccordionItem>

      <AccordionItem
        title="Dairy"
        icon={<Milk className="w-4 h-4 text-indigo-600" />}
      >
        <ul className="space-y-1">
          <li>Milk</li>
          <li>Cheese</li>
          <li>Butter</li>
        </ul>
      </AccordionItem>

      <AccordionItem
        title="Cooking"
        icon={<ChefHat className="w-4 h-4 text-purple-600" />}
      >
        <ul className="space-y-1">
          <li>Oil</li>
          <li>Masala</li>
          <li>Rice</li>
        </ul>
      </AccordionItem>

      <AccordionItem
        title="Breakfast"
        icon={<Coffee className="w-4 h-4 text-pink-600" />}
      >
        <ul className="space-y-1">
          <li>Cornflakes</li>
          <li>Bread</li>
          <li>Peanut Butter</li>
        </ul>
      </AccordionItem>

      <AccordionItem
        title="Beverage"
        icon={<Wine className="w-4 h-4 text-red-600" />}
      >
        <ul className="space-y-1">
          <li>Juice</li>
          <li>Tea</li>
          <li>Coffee</li>
        </ul>
      </AccordionItem>
    </div>
  );
};

export default Sidebar;
