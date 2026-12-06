//normalization

const data = {
  postIDs: {
    101: {
      postId: 101,
      content: "Learning React!",
      author: [1],
      comments: [501],
      likes: [1, 2],
    },
    102: {
      content: "Learning JavaScript!",
      author: [1],
      comments: [502],
      likes: [2],
    },
  },
  authors: {
    1: {
      name: "Raghav",
      profilePic: "raghav.png",
    },
  },
  comments: {
    501: {
      text: "Great post!",
      user: [2],
    },
    502: {
      text: "Keep going!",
      user: [2],
    },
  },
  users: {
    2: {
      name: "Kiran",
    },
  },
  likes: {
    1: {
      name: "Raghav",
    },
    2: {
      name: "Kiran",
    },
  },
};
