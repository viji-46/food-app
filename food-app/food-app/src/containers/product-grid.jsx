import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/product-card";

const ProductGrid = () => {
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(8); // 👈 show 8 first
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await axios.get(`https://fakestoreapi.com/products`);

        // IMPORTANT:
        // If the API returns an array use res.data
        // If DummyJSON use res.data.products
        const data = Array.isArray(res.data) ? res.data : res.data.products;

        setProducts(data || []);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const loadMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  if (loading) {
    return (
      <div className="w-full flex justify-center py-20">
        <div className="animate-spin w-10 h-10 border-4 border-gray-300 border-t-green-500 rounded-full" />
      </div>
    );
  }

  return (
    <div>
      {/* PRODUCT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.slice(0, visibleCount).map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

      {/* LOAD MORE BUTTON */}
      {visibleCount < products.length && (
        <div className="flex justify-center mt-8">
          <button
            onClick={loadMore}
            className="px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
