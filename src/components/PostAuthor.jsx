import React from "react";
import { Link } from "react-router-dom";

import avatar from "../assets/avatar1.jpg";

const PostAuthor = () => {
  return (
    <Link to={`/posts/users/sdfsdf`} className="post-author">
      <div className="post-author-avatar">
        <img src={avatar} alt="Post Author Avatar" />
      </div>

      <div className="post-author-details">
        <h5>By: Godlike</h5>
        <small>Just Now</small>
      </div>
    </Link>
  );
};

export default PostAuthor;
