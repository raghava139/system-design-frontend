import { useEffect, useLayoutEffect, useRef, useState } from "react";
import ProductCard from "./ProductCard";
import "../index.css";
import ShimmerUICard from "./ShimmerUI";

const Products = () => {
  const [productsData, setProdcutsData] = useState([]);
  const [shimmerCard, setShimmerCard] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  //guards
  //skipping  next 20;
  const skipRef = useRef(0);
  // isloading is current(still response wait return)
  const isLoading = useRef(false);
  // has more than this that we need to check;
  const hasMoreRef = useRef(true);

  //by default it should be at top (after refreshing)
  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    fetchProductsData();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleScroll = () => {
    // window.innerHeight = visible view height;
    // window.scrollY = how much we scrolled;
    // document.body.scrollHeight = total height of scroll;
    const THRESHOLD = 100;
    const isReachedBottom =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - THRESHOLD;
    if (isReachedBottom) {
      fetchProductsData();
    }
  };

  const fetchProductsData = async () => {
    //if already loading is happening (api request don't make another call && also has more products)
    if (isLoading.current || !hasMoreRef.current) return;

    isLoading.current = true;

    try {
      setShimmerCard(true);
      const LIMIT = 20;

      const fetchAPI = await fetch(
        `https://dummyjson.com/products?limit=${LIMIT}&skip=${skipRef.current}`,
      );

      if (!fetchAPI.ok) {
        throw new Error("Failed to fetch products");
      }
      let response = await fetchAPI.json();
      setProdcutsData((prev) => [...prev, ...response.products]);

      //increase skip count
      skipRef.current += response.products?.length;

      const moreAvailable = skipRef.current < response.total;

      //hasMore initally condition checking..
      hasMoreRef.current = moreAvailable;

      //for ui updates
      setHasMore(moreAvailable);
    } catch (error) {
      console.log(error);
    } finally {
      setShimmerCard(false);
      isLoading.current = false;
    }
  };
  return (
    <>
      <div className="product-container">
        {productsData?.map((n, i) => {
          return <ProductCard key={n.id} data={n} />;
        })}
        {shimmerCard && <ShimmerUICard />}
      </div>
      {!hasMore && <div className="no-more-products">No more products!</div>}
    </>
  );
};
export default Products;
