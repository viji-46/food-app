import { Search } from "lucide-react";
import React from "react";

const HeroSection = () => {
  return (
    <div className="w-full p-6 md:p-12 flex flex-col items-center justify-center space-y-6 h-[50vh] relative overflow-hidden">
      <img
        src="heroBg.png"
        alt=""
        className="hidden md:block absolute -bottom-44 -left-82 rotate-12"
      />

      <img
        src="heroBg.png"
        alt=""
        className="hidden md:block absolute -bottom-44 -right-80 rotate-12"
      />

      <h2 className="text-2xl md:text-4xl font-bold">
        Groceries Delivered in 90 Minute
      </h2>

      <p className="text-neutral-500 text-sm">
        Get your healthy food & snacks delivered at your doorstep all day
        everyday
      </p>

      <div className="w-full md:w-3/4 bg-white h-14  rounded-md flex items-center mt-6">
        <input
          type="text"
          name=""
          id=""
          className="w-full bg-transparent outline-none p-3 border-none text-lg h-full"
          placeholder="Search your products here"
        />
        <button
          type="button"
          className="flex items-center justify-center gap-2 w-32 md:w-44 h-full rounded-r-md text-white bg-emerald-700"
        >
          <Search />
          Search
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
