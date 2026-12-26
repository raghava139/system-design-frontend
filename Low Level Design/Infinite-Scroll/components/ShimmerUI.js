const ShimmerUICard = () => {
  return (
    <div className="product-container">
      {Array.from({ length: 20 }, (_,i) => {
        return (
          <div className="product-card-shimmer" key={i}>
            <div className="image-shimmer" />
            <h3 className="badge-shimmer"> </h3>
            <p className="badge-shimmer"></p>
            <p className="badge-shimmer"></p>
            <p className="badge-shimmer"></p>
          </div>
        );
      })}
    </div>
  );
};
export default ShimmerUICard;
