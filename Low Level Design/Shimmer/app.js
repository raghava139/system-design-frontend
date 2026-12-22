import ReactDOM from "react-dom/client";
import UserComp from "./Users";

const App = () => {
  return (
    <div>
      <h1>Shimmer UI</h1>
      <UserComp />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
