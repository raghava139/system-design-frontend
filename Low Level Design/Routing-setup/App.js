import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import Home from "./Components/Home";
import About from "./Components/About";
import Login from "./Components/Login";
import Teams from "./Components/Teams";
import ProtectedRoute from "./ProtectedRoute";

const App = () => {
  return (
    <div>
      {/* Header  */}
      <BrowserRouter>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "12px",
            backgroundColor: "black",
            color: "white",
            fontSize: "22px",
          }}
        >
          <div>logo</div>
          <div>
            <ul
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "22px",
                listStyle: "none",
              }}
            >
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/teams">Teams</Link>
              </li>
              <li>
                <Link to="/login">Login</Link>
              </li>
            </ul>
          </div>
        </div>

        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/about" element={<About />}></Route>
          </Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/teams" element={<Teams />}></Route>
          <Route path="/" element={<Home />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
