
import { useEffect, useRef, useState } from "react";
import ProductCard from "./ProductCard";
import "../index.css";
import ShimmerUICard from "./ShimmerUI";

const ProductsInterSection = () => {
  const [productsData, setProductsData] = useState([]);
  const [shimmerCard, setShimmerCard] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Pagination and request guards
  const skipRef = useRef(0);
  const isLoadingRef = useRef(false);
  const hasMoreRef = useRef(true);

  // Sentinel element reference
  const observerRef = useRef(null);

  // Fetch products
  const fetchProductsData = async () => {
    if (isLoadingRef.current || !hasMoreRef.current) return;

    isLoadingRef.current = true;

    try {
      setShimmerCard(true);

      const LIMIT = 20;

      const response = await fetch(
        `https://dummyjson.com/products?limit=${LIMIT}&skip=${skipRef.current}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();

      setProductsData((prev) => [...prev, ...data.products]);

      skipRef.current += data.products.length;

      const moreAvailable = skipRef.current < data.total;

      hasMoreRef.current = moreAvailable;
      setHasMore(moreAvailable);

    } catch (error) {
      console.error(error);
    } finally {
      isLoadingRef.current = false;
      setShimmerCard(false);
    }
  };

  // Initial API request
  useEffect(() => {
    fetchProductsData();
  }, []);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        console.log(entries)
        const [entry] = entries;
        console.log(entry)

        if (entry.isIntersecting) {
          fetchProductsData();
        }
      },
      {
        root: null,
        rootMargin: "500px",
        threshold: 0,
      }
    );

    const target = observerRef.current;

    if (target) {
      observer.observe(target);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="product-container">
        {productsData.map((product) => (
          <ProductCard key={product.id} data={product} />
        ))}

        {shimmerCard && <ShimmerUICard />}

        {hasMore && <div ref={observerRef}>Loading trigger</div>}
      </div>

      {!hasMore && <p>No more products!</p>}
    </>
  );
};

export default ProductsInterSection;
