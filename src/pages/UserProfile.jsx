import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaRegEdit, FaCheck } from "react-icons/fa";

import Avatar from "../assets/avatar16.jpg";

const UserPorfile = () => {
  const [avatar, setAvatar] = useState(Avatar);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  return (
    <section className="profile">
      <div className="container profile-container">
        <Link to={`/myposts/sdfsdf`} className="btn">
          My Posts
        </Link>

        <div className="profile-details">
          <div className="avatar-wrapper">
            <div className="profile-avatar">
              <img src={avatar} alt="" />
            </div>

            {/* form to update avatar */}
            <form className="avatar-form">
              <input
                type="file"
                name="avatar"
                id="avatar"
                accept="image/png,image/jpeg"
                onChange={(e) => setAvatar(e.target.files?.[0] ?? null)}
              />
              <label htmlFor="avatar">
                <FaRegEdit />
              </label>
            </form>

            <button type="button" className="profile-avatar-btn">
              <FaCheck />
            </button>
          </div>

          <h1>Godlike</h1>

          {/* form to update user details */}
          <form className="form profile-form">
            <p className="form-error-message">This is an error message!</p>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Enter Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              name="currentPassword"
              id="currentPassword"
              placeholder="Enter Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
            <input
              type="password"
              name="newPassword"
              id="newPassword"
              placeholder="Enter New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <input
              type="password"
              name="confirmNewPassword"
              id="confirmNewPassword"
              placeholder="Confirm New Password"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
            />
            <button type="submit" className="btn primary">
              Update Details
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default UserPorfile;
