import ReactDOM from "react-dom/client";
import "./index.css";
import { act, useEffect, useState } from "react";

const images = [
  "https://picsum.photos/id/1018/1000/500",
  "https://picsum.photos/id/1015/1000/500",
  "https://picsum.photos/id/1019/1000/500",
  "https://picsum.photos/id/1020/1000/500",
  "https://picsum.photos/id/1024/1000/500",
  "https://picsum.photos/id/1025/1000/500",
  "https://picsum.photos/id/1035/1000/500",
  "https://picsum.photos/id/1039/1000/500",
  "https://picsum.photos/id/1043/1000/500",
  "https://picsum.photos/id/106/1000/500",
];
const App = () => {
  const [active, setActive] = useState(0);

  useEffect(()=>{
    const timer = setInterval(()=>{
      handleNext();
    },3000)

    return ()=>clearInterval(timer)
  },[])

  const handlePrev = () => {
    setActive((prev) => ((prev - 1 < 0) ? images.length-1 : prev - 1));
  };
  const handleNext = () => {
    setActive((prev) => (prev + 1) % images.length);
  };
  return (
    <div className="image-view">
      <button onClick={handlePrev} className="btn">
        ❮
      </button>
      <img src={images[active]} alt="wrapper-image" width={600} height={400} />
      <button onClick={handleNext} className="btn">
        ❯
      </button>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
