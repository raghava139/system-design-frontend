const Comments = ({ data }) => {
  console.log(data);
  return (
    <div>
      {data?.map((d, i) => {
        return (
          <div className="comment-list-container">
            <div className="user-container" key={d.id}>
              <img className="img-avatar" src={d.avatar} alt="avatar" />
              <h3>{d.user} </h3>
              <span className='time'>• {d.time} ago</span>
            </div>
            <div className="comment-container">{d.comment}</div>
            {d.replies.length > 0 && <Comments data={d.replies} />}
          </div>
        );
      })}
    </div>
  );
};
export default Comments;
