import React, { useState } from "react";
import { Link } from "react-router-dom";

import Avatar1 from "../assets/avatar1.jpg";
import Avatar2 from "../assets/avatar2.jpg";
import Avatar3 from "../assets/avatar3.jpg";
import Avatar4 from "../assets/avatar4.jpg";

const authorsData = [
  { id: 1, avatar: Avatar1, name: "Godlike", posts: 100 },
  { id: 2, avatar: Avatar2, name: "Guralam", posts: 2 },
  { id: 3, avatar: Avatar3, name: "Tussesmamma", posts: 3 },
  { id: 4, avatar: Avatar4, name: "Darklord", posts: 4 },
];

const Authors = () => {
  const [authors, setAuthors] = useState(authorsData);

  return (
    <section className="authors">
      {authors.length > 0 ? (
        <div className="container authors-container">
          {authors.map(({ id, avatar, name, posts }) => {
            return (
              <Link key={id} to={`/posts/users/${id}`} className="author">
                <div className="author-avatar">
                  <img src={avatar} alt={name} />
                </div>

                <div className="author-info">
                  <h4>{name}</h4>
                  <p>{posts}</p>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <h2 className="center">No authors found! :(</h2>
      )}
    </section>
  );
};

export default Authors;
