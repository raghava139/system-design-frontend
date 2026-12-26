import ReactDOM from "react-dom/client";
import Accordion from "./Accordion";
import "./index.css";
import { useState } from "react";

const data = [
  {
    id: "1",
    title: "Accordion Item #1",
    desc: "Placeholder content for this accordion, which is intended to demonstrate the class. This is the first item’s accordion body.",
  },
  {
    id: "2",
    title: "Accordion Item #2",
    desc: "Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the first item’s accordion body.",
  },
  {
    id: "3",
    title: "Accordion Item #3",
    desc: "Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the first item’s accordion body.",
  },
  {
    id: "4",
    title: "Accordion Item #4",
    desc: "Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the first item’s accordion body.",
  },
];

const App = () => {
  const [isOpen, setIsOpen] = useState(0);
  return (
    <div>
      {data?.map((item, index) => {
        return (
          <Accordion
            key={item.id}
            title={item.title}
            desc={item.desc}
            isOpen={isOpen === index}
            setIsOpen={() => {
              if (isOpen === index) {
                setIsOpen(null);
              } else {
                setIsOpen(index);
              }
            }}
          />
        );
      })}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
