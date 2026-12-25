import ReactDOM from "react-dom/client";
import LanguageTestComp from "./Lang_TestComp";
import { useState } from "react";

const App = () => {
  const [lang,setLang] = useState("en")
  return (
    <div>
      <h1>Multi Language support</h1>
      <select value={lang} onChange={(e)=>setLang(e.target.value)}>
        <option value='en'>English</option>
        <option value='hi'>Hindi</option>
        <option value='ru'>Russian</option>
        <option value='fr'>French</option>
        <option value='te'>telugu</option>
      </select>
      <LanguageTestComp lang={lang}/>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
