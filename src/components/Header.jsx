import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";

import Logo from "../assets/logo.png";

const Header = () => {
  const [isNavbarShowing, setIsNavbarShowing] = useState(window.innerWidth > 800 ? true : false);

  const closeNavbarHandler = () => {
    if (window.innerWidth < 800) {
      setIsNavbarShowing(false);
    } else {
      setIsNavbarShowing(true);
    }
  };

  return (
    <nav>
      <div className="container nav-container">
        <Link to="/" className="nav-logo" onClick={closeNavbarHandler}>
          <img src={Logo} alt="Navbar Logo" />
        </Link>

        {isNavbarShowing && (
          <ul className="nav-menu">
            <li>
              <Link to="/profile/sdfsdf" onClick={closeNavbarHandler}>
                Godlike
              </Link>
            </li>
            <li>
              <Link to="/create" onClick={closeNavbarHandler}>
                Create Post
              </Link>
            </li>
            <li>
              <Link to="/authors" onClick={closeNavbarHandler}>
                Authors
              </Link>
            </li>
            <li>
              <Link to="/logout" onClick={closeNavbarHandler}>
                Logout
              </Link>
            </li>
          </ul>
        )}

        <button className="nav-toggle-btn" onClick={() => setIsNavbarShowing(!isNavbarShowing)}>
          {isNavbarShowing ? <AiOutlineClose /> : <FaBars />}
        </button>
      </div>
    </nav>
  );
};

export default Header;
