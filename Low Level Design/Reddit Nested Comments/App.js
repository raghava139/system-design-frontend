import ReactDOM from "react-dom/client";
import Comments from "./Comments";
import './index.css'

const RedditComments = [
  {
    id: 1,
    user: "aditya",
    avatar: "https://i.pravatar.cc/150?img=12",
    comment: "What is the best way to learn React?",
    time: "20m",
    replies: [
      {
        id: 2,
        user: "rahul",
        avatar: "https://i.pravatar.cc/150?img=33",
        comment: "Start with JavaScript fundamentals first.",
        time: "15m",
        replies: [
          {
            id: 3,
            user: "sneha",
            avatar: "https://i.pravatar.cc/150?img=47",
            comment: "Absolutely! JavaScript is the foundation.",
            time: "10m",
            replies: [
              {
                id: 4,
                user: "vikram",
                avatar: "https://i.pravatar.cc/150?img=8",
                comment: "Especially closures, promises, and array methods.",
                time: "5m",
                replies: [],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 5,
    user: "meghana",
    avatar: "https://i.pravatar.cc/150?img=44",
    comment: "How do you handle performance in React?",
    time: "1h",
    replies: [
      {
        id: 6,
        user: "rohit",
        avatar: "https://i.pravatar.cc/150?img=15",
        comment: "Use React.memo, useMemo and useCallback.",
        time: "45m",
        replies: [],
      },
    ],
  },
];
const App = () => {
  return (
    <div>
      <h1>Comments</h1>
      <Comments data={RedditComments}/>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
