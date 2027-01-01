import ReactDOM from "react-dom/client";
import YoutubeChat from "./YoutubeChat";
import YoutubeVideo from "./YoutubeVideo";
import "./index.css";
import { useState } from "react";

const App = () => {

  return (
    <div className="main">
      <YoutubeVideo />
      <YoutubeChat />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
