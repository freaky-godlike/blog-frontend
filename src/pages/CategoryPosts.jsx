import React, { useState } from "react";

import PostItem from "../components/PostItem";
import dummyPosts from "../data";

const CategoryPosts = () => {
  const [posts, setPosts] = useState(dummyPosts);

  return (
    <section className="category-posts">
      {posts.length > 0 ? (
        <div className="container category-post-container">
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
        </div>
      ) : (
        <h2 className="center">No post found! :(</h2>
      )}
    </section>
  );
};

export default CategoryPosts;
