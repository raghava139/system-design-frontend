import ReactDOM from "react-dom/client";
import { useEffect, useState } from "react";
import ProdcutCard from "./ProductCard";
import "./index.css";

const LIMIT = 10;
const App = () => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    fetchData();
  }, [offset]);
  const fetchData = async () => {
    const res = await fetch(
      `https://dummyjson.com/products?limit=${LIMIT}&skip=${offset * LIMIT}&select=id,title,description,price,rating,images`,
    );
    const data = await res.json();
    setProducts(data.products);
    setTotal(Math.ceil(data.total / LIMIT));
  };
  const prev = () => {
    setOffset((prev) => prev - 1);
  };
  const next = () => {
    setOffset((prev) => prev + 1);
  };
  return (
    <>
    <h1>OffSet Pagination</h1>
      {/* pagination */}
      <div className="pagination">
        {offset > 0&& <span onClick={prev}>{" < Prev"}</span>}

        {[...Array(total).keys()].map((pN, index) => {
          return (
            <span
              key={pN}
              onClick={() => setOffset(pN)}
              className={pN === offset ? "active-pg" : ""}
            >
              {pN + 1}
            </span>
          );
        })}
        {offset < total-1 && <span onClick={next}>{ "Next >" }</span>}
      </div>
      <div className="products-container">
        {products?.map((data, _) => {
          return <ProdcutCard key={data.id} {...data} />;
        })}
      </div>
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
