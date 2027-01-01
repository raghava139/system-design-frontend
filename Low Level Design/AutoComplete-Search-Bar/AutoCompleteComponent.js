import { useEffect, useState } from "react";

const AutoCompleteComponent = () => {
  const [searchText, setSearchText] = useState("");
  const [searchData, setSearchData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [cache, setCache] = useState({});

  useEffect(() => {
    if (!searchText || searchText === "") return;
    const s = setTimeout(() => {
      fetchData();
    }, 1000);
    return () => {
      clearTimeout(s);
    };
  }, [searchText]);

  //fetch the Data
  const fetchData = async () => {
    if (cache[searchText]) {
      //if cache data is already there
      setSearchData(cache[searchText]);
    } else {
      //api data and update the cache
      const API = await fetch(
        "https://www.google.com/complete/s?client=firefox&q=" + searchText,
      );
      const json = await API.json();
      setSearchData(json[1]);
      setCache((prev) => ({ ...prev, [searchText]: json[1] }));
    }
  };

  //input change
  const inputChange = (e) => {
    setSearchText(e.target.value);
  };
  return (
    <>
      <div className="flex justify-center pt-13">
        <img src="https://www.google.com/logos/doodles/2027/new-years-day-2027-c-6753651837111413-la22242a.gif" />
      </div>
      <div className="pt-6 flex justify-center">
        <div>
          <input
            type="text"
            className="border-[0.1px] h-10 w-2xl p-2 focus-within:border-amber-200 rounded-2xl"
            onChange={inputChange}
            value={searchText}
            onFocus={() => setIsVisible(true)}
            onBlur={() => setIsVisible(false)}
          />
        </div>
      </div>
      {searchData.length > 1 && isVisible && (
        <div className="flex justify-center">
          {" "}
          <ul className=" border-[0.1px] w-[39%] p-2 rounded-2xl">
            {searchData?.map((d, i) => {
              return (
                <li key={i} className="p-1 cursor-pointer">
                  {d}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
};
export default AutoCompleteComponent;
