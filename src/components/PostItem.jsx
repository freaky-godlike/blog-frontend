import React from "react";
import { Link } from "react-router-dom";

import PostAuthor from "./PostAuthor";

const PostItem = ({ postId, thumbnail, category, title, description, authorId }) => {
  const postTitle = title.length > 30 ? title.substr(0, 30) + "..." : title;
  const postDescription =
    description.length > 145 ? description.substr(0, 145) + "..." : description;

  return (
    <article className="post">
      <div className="post-thumbnail">
        <img src={thumbnail} alt={title} />
      </div>

      <div className="post-content">
        <Link to={`posts/${postId}`}>
          <h3>{postTitle}</h3>
        </Link>

        <p>{postDescription}</p>

        <div className="post-footer">
          <PostAuthor />

          <Link to={`/posts/categories/${category}`} className="btn category">
            {category}
          </Link>
        </div>
      </div>
    </article>
  );
};

export default PostItem;
