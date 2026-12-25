import { Translate } from "./utils/Translate";

function LanguageTestComp({ lang }) {
  const transL = Translate[lang];
  return (
    <div>
      <h1>{transL.title}</h1>
      <p>{transL.desc}</p>
    </div>
  );
}
export default LanguageTestComp;
