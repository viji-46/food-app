import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef } from "react";

const Carousel = ({ items = [] }) => {
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);

  const cardWidth = 320; // width + margin
  const visibleCards = 1; // show 1 card fully on screen (you can change)
  const totalCards = items.length;

  const handleNext = () => {
    if (index < totalCards - visibleCards) {
      setIndex((prev) => prev + 1);
      containerRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (index > 0) {
      setIndex((prev) => prev - 1);
      containerRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full flex items-center mt-12 bg-white p-4 py-8">
      {/* Prev Button */}
      {index > 0 && (
        <button
          onClick={handlePrev}
          className="absolute left-0 z-10 bg-white shadow p-2 rounded-full hover:bg-gray-200"
        >
          <ChevronLeft />
        </button>
      )}

      {/* Cards Container */}
      <div
        ref={containerRef}
        className="flex overflow-hidden scroll-smooth gap-4"
        style={{ scrollBehavior: "smooth" }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="min-w-[300px] h-40 rounded-xl p-6 text-white flex flex-col justify-between shadow"
            style={{ backgroundColor: item.color }}
          >
            <div>
              <h2 className="text-xl font-bold">{item.title}</h2>
              <p className="text-sm opacity-80">{item.subtitle}</p>
            </div>
            <button className="mt-3 bg-white text-black text-sm font-semibold px-4 py-1 rounded-full w-fit">
              {item.buttonText}
            </button>
          </div>
        ))}
      </div>

      {/* Next Button */}
      {index < totalCards - visibleCards && (
        <button
          onClick={handleNext}
          className="absolute right-0 z-10 bg-white shadow p-2 rounded-full hover:bg-gray-200"
        >
          <ChevronRight />
        </button>
      )}
    </div>
  );
};

export default Carousel;
