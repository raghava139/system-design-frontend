const ProductCard = ({data})=>{
    const {brand, title,price,rating, description,images} = data;
    return(
        <div className="product-card">
            <img className="image" src={images[0]} alt="no image" width={200}/>
            <h3>{title} </h3>
            {brand &&<p className="brand">{brand}</p>}
             <p>{description}</p>
             <p>Rating: {rating}</p>
             <p>${price}</p>
        </div>
    )
}
export default ProductCard;