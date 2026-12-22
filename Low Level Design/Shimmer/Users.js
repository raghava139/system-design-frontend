import { useEffect, useState } from "react";
import UserCard from "./UserCard";
import Shimmer from "./ShimmerUiCard";

const UserComp = () => {
  const [usersData, setUsersData] = useState(null);
  useEffect(() => {
    usersAPIData();
  }, []);

  async function usersAPIData() {
    const userAPI = await fetch("https://jsonplaceholder.typicode.com/users");
    const jsonDataC = await userAPI.json();
    setUsersData(jsonDataC);
  }
  console.log(usersData);
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {!usersData ? (
        <Shimmer />
      ) : (
        usersData.map((n, i) => {
          return <UserCard key={n.id} data={n} />;
        })
      )}
    </div>
  );
};
export default UserComp;
