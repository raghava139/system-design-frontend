const posts = [
  {
    postId: 101,
    content: "Learning React!",
    author: {
      id: 1,
      name: "Raghav",
      profilePic: "raghav.png"
    },
    comments: [
      {
        id: 501,
        text: "Great post!",
        user: {
          id: 2,
          name: "Kiran"
        }
      }
    ],
    likes: [
      {
        id: 1,
        name: "Raghav"
      },
      {
        id: 2,
        name: "Kiran"
      }
    ]
  },
  {
    postId: 102,
    content: "Learning JavaScript!",
    author: {
      id: 1,
      name: "Raghav",
      profilePic: "raghav.png"
    },
    comments: [
      {
        id: 502,
        text: "Keep going!",
        user: {
          id: 2,
          name: "Kiran"
        }
      }
    ],
    likes: [
      {
        id: 2,
        name: "Kiran"
      }
    ]
  }
];