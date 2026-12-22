const Shimmer = () => {
    const bgColor ={
        backgroundColor:"#E5E7EB",
        border:"3px solid black",
    }
  return (
    <div>
      {Array(20)
        .fill(0)
        .map((x, i) => {
          return (
            <div
              key={i}
              style={{
                border: "1px solid black",
                height: 150,
                margin: 43,
                padding: 22,
                width: 500,
                backgroundColor:"#E5E7EB"
              }}
            >
              <div style={{bgColor}}></div>
              <div style={{bgColor}}></div>
              <div style={{bgColor}}></div>
              <div style={{bgColor}}></div>
              <div style={{bgColor}}></div>
            </div>
          );
        })}
    </div>
  );
};

export default Shimmer;