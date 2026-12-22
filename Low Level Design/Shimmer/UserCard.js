const UserCard = ({ data }) => {
  const { name, email, phone, username, website } = data;
  return (
    <div style={{ border: "1px solid black", height: 150, margin:43, padding:22, width:500}}>
      <div>name: {name}</div>
      <div>email: {email}</div>
      <div>phone: {phone}</div>
      <div>username: {username}</div>
      <div>website: {website}</div>
    </div>
  );
};
export default UserCard;
