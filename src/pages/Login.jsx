import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [userData, setUserData] = useState({
    email: "",
    password: "",
  });

  const changeInputHandler = (e) => {
    setUserData((prevState) => {
      return { ...prevState, [e.target.name]: e.target.value };
    });
  };

  return (
    <section className="login">
      <div className="container">
        <h2>Sign In</h2>
        <form className="form login-form">
          <p className="form-error-message">This is an error message!</p>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter Email Address"
            value={userData.email}
            onChange={changeInputHandler}
            autoFocus
          />
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Enter Password"
            value={userData.password}
            onChange={changeInputHandler}
          />
          <button type="submit" className="btn primary">
            Login
          </button>
        </form>

        <small>
          not registered yet?
          <Link to="/register"> Sign Up</Link>
        </small>
      </div>
    </section>
  );
};

export default Login;
