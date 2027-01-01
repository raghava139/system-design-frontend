const YoutubeMessage = ({ id, user, photo, message }) => {
  return (
    <div>
        <div className="youtube-chat_heading">
          <img src={photo} alt="no user image" />
          <span>{user}</span>
        </div>
        <p className="message">{message}</p>
    </div>
  );
};
export default YoutubeMessage;
