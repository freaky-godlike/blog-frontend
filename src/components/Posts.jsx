import React, { useState } from "react";

import PostItem from "./PostItem";
import dummyPosts from "../data";

const Posts = () => {
  const [posts, setPosts] = useState(dummyPosts);

  return (
    <section className="posts">
      {posts.length > 0 ? <div className="container post-container">
        {posts.map(({ id, thumbnail, category, title, description, authorId }) => (
          <PostItem
            key={id}
            postId={id}
            thumbnail={thumbnail}
            category={category}
            title={title}
            description={description}
            authorId={authorId}
          />
        ))}
      </div> : <h2 className="center">No post found! :(</h2>}
    </section>
  );
};

export default Posts;
