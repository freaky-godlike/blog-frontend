import React, { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const changeInputHandler = (e) => {
    setUserData((prevState) => {
      return { ...prevState, [e.target.name]: e.target.value };
    });
  };

  return (
    <section className="register">
      <div className="container">
        <h2>Sign Up</h2>
        <form className="form register-form">
          <p className="form-error-message">This is an error message!</p>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Enter Full Name"
            value={userData.name}
            onChange={changeInputHandler}
            autoFocus
          />
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter Email Address"
            value={userData.email}
            onChange={changeInputHandler}
          />
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Enter New Password"
            value={userData.password}
            onChange={changeInputHandler}
          />
          <input
            type="password"
            name="confirmPassword"
            id="confirmPassword"
            placeholder="Enter Confirm Password"
            value={userData.confirmPassword}
            onChange={changeInputHandler}
          />
          <button type="submit" className="btn primary">
            Register
          </button>
        </form>

        <small>
          already registered?
          <Link to="/login"> Sign In</Link>
        </small>
      </div>
    </section>
  );
};

export default Register;
