const users = [
  {
    id: 1,
    username: "dechen_wangmo",
    full_name: "Dechen Wangmo",
    email: "Dechen@example.com",
    bio: "Reading",
    profile_picture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdTJM5kGM2DuxxyCCosXasCyrJvkrSHt9FmQ&s",
    created_at: "2026-03-01"
  },
  {
    id: 2,
    username: "pema_yangzom",
    full_name: "Pema Yangzom",
    email: "Pema05@example.com",
    bio: "Wonder of Art",
    profile_picture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl4gO9OWlq-xfzEq2xWrzvfYn5BSYQv4VyZA&s",
    created_at: "2026-03-02"
  },
  {
    id: 3,
    username: "pema_yangki",
    full_name: "Pema Yangki",
    email: "pemay@example.com",
    bio: "Dancing Away",
    profile_picture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSif5doG4Mq71LWuPPHFT-HYpdWsKR40XZSlQ&s",
    created_at: "2026-03-03"
  }
];

const posts = [
  {
    id: 1,
    user_id: 1,
    caption: "Beautiful Sunset in Bhutan 🌄",
    image_url: "https://th.bing.com/th/id/OIP.rLWHQZ-1NKQHjoFgIbLRnAHaE7?w=266&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    created_at: "2024-02-01"
  },
  {
    id: 2,
    user_id: 2,
    caption: "Hiking the mountains today!",
    image_url: "https://picsum.photos/500/301",
    created_at: "2024-02-02"
  },
  {
    id: 3,
    user_id: 3,
    caption: "Peaceful monastery view 🙏",
    image_url: "https://picsum.photos/500/302",
    created_at: "2024-02-03"
  }
];

const comments = [
  {
    id: 1,
    post_id: 1,
    user_id: 2,
    text: "Amazing photo!",
    created_at: "2024-02-03"
  },
  {
    id: 2,
    post_id: 2,
    user_id: 1,
    text: "Looks like a great hike!",
    created_at: "2024-02-04"
  },
  {
    id: 3,
    post_id: 3,
    user_id: 1,
    text: "Such a peaceful place!",
    created_at: "2024-02-05"
  }
];

const likes = [
  {
    id: 1,
    post_id: 1,
    user_id: 2
  },
  {
    id: 2,
    post_id: 1,
    user_id: 3
  },
  {
    id: 3,
    post_id: 2,
    user_id: 1
  }
];

const followers = [
  {
    id: 1,
    follower_id: 1,
    following_id: 2
  },
  {
    id: 2,
    follower_id: 2,
    following_id: 1
  },
  {
    id: 3,
    follower_id: 3,
    following_id: 1
  }
];

module.exports = {
  users,
  posts,
  comments,
  likes,
  followers
};