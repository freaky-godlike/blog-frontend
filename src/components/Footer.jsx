import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer>
      <ul className="footer-categories">
        <li>
          <Link to="/posts/categories/agriculture">Agriculture</Link>
        </li>
        <li>
          <Link to="/posts/categories/business">Business</Link>
        </li>
        <li>
          <Link to="/posts/categories/education">Education</Link>
        </li>
        <li>
          <Link to="/posts/categories/entertaiment">Entertainment</Link>
        </li>
        <li>
          <Link to="/posts/categories/art">Art</Link>
        </li>
        <li>
          <Link to="/posts/categories/investment">Investment</Link>
        </li>
        <li>
          <Link to="/posts/categories/weather">Weather</Link>
        </li>
        <li>
          <Link to="/posts/categories/uncategorised">Uncategorised</Link>
        </li>
      </ul>

      <div className="footer-copyright">
        <small>All Rights Reserved &copy; Copyright, Godlike. 2027</small>
      </div>
    </footer>
  );
};

export default Footer;
