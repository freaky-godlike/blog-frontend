import React from "react";
import { Link } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBinFill } from "react-icons/ri";

import Thumbnail from "../assets/blog22.jpg";
import PostAuthor from "../components/PostAuthor";

const PostDetail = () => {
  return (
    <section className="post-detail">
      <div className="container post-detail-container">
        <div className="post-detail-header">
          <PostAuthor />

          <div className="post-detail-buttons">
            <Link to={`/posts/sdfsdf/edit`} className="btn primary sm">
              <FaEdit /> Edit
            </Link>

            <Link to={`/posts/sdfsdf/delete`} className="btn danger sm">
              <RiDeleteBinFill /> Delete
            </Link>
          </div>
        </div>

        <h1>This is a post title</h1>
        <div className="post-detail-thumbnail">
          <img src={Thumbnail} alt="Post Thumbnail" />
        </div>

        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rerum temporibus qui odit vitae, culpa quam ratione, commodi cumque deserunt nisi harum amet voluptates. Molestiae corrupti odit delectus necessitatibus exercitationem maxime placeat rerum quas optio praesentium quod repellendus, dicta sed repudiandae dolores cum inventore deserunt? Perspiciatis ducimus commodi aliquid esse repellat!</p>

        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusamus accusantium eaque porro, molestiae, dolorum laborum aut nostrum vel soluta quo illum excepturi voluptatibus. Ratione delectus fuga doloribus exercitationem eveniet ipsam, eos eligendi id magnam libero impedit iste error, laboriosam sed corrupti, porro dolore? Aperiam nobis in voluptas eveniet, autem labore maxime distinctio cupiditate itaque et.</p>

        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sunt beatae ipsum a cumque recusandae, dicta laborum suscipit ipsam distinctio rerum dolore tenetur repellendus! Tempore fuga officia expedita autem, fugiat voluptates veritatis neque odio dicta in, facere perferendis corrupti quae error ab a molestiae possimus saepe voluptatibus non quod esse voluptate ullam cumque? Blanditiis eveniet architecto maiores iusto, modi porro suscipit praesentium. Aperiam consequatur ad natus deserunt ullam excepturi enim provident beatae corrupti, quos quia ab eos hic quae nostrum distinctio aliquid? Aut, nostrum consectetur quia itaque officiis sit, magni obcaecati ducimus fugiat quis saepe incidunt dicta alias expedita vitae asperiores ipsa. Minima ipsam sunt inventore expedita corrupti quia qui nulla beatae!</p>

        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, qui totam!</p>
      </div>
    </section>
  );
};

export default PostDetail;
