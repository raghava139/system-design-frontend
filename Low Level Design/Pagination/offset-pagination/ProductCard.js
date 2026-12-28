const ProdcutCard = ({ id, title, description, price, rating, images }) => {
  return (
    <div className="product-list">
      <img src={images[0]} alt="image-wrapper" width={300}  height={300}/>
      <h4>{title}</h4>
      <p>{description}</p>
      <p> Price: {price}</p>
      <p> Rating: {rating}</p>
    </div>
  );
};

export default ProdcutCard;
