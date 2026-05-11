import React, { useState, useRef } from "react";
import "./styles/header.css";
import Logo from "../assets/logo.png";
import { BiBell } from "react-icons/bi";
import { FaRegUserCircle } from "react-icons/fa";
import { BsChevronDown } from "react-icons/bs";
import { Link } from "react-router-dom";
import { Overlay } from "react-bootstrap";
import { SignOut, UserCircle } from "@phosphor-icons/react";
import axios from "axios";
import BASE_URL from "../link";

const Header = () => {
  const [notifShow, setNotifShow] = useState(false);
  const [notifTarget, setNotifTarget] = useState(null);
  const notification = useRef(null);
  const [profileShow, setProfileShow] = useState(false);
  const [profileTarget, setprofileTarget] = useState(null);
  const userProfile = useRef(null);

  const notificationClick = (event) => {
    setNotifShow(!notifShow);
    // profileClick(false);
    setNotifTarget(event.target);
  };
  const profileClick = (event) => {
    setProfileShow(!profileShow);
    notificationClick(false);
    setprofileTarget(event.target);
  };
  const handleLogout = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/user/logout`);
      if (response.status === 200) {
        console.log("Logout success");
      } else {
        console.error("Logout error");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <div className="header">
        <div className="logo">
          <Link to="/">
            <img
              src={Logo}
              className="app-logo"
              alt="logo"
            />
          </Link>
          <h1>HRIS</h1>
        </div>
        <div className="user">
          <div ref={notification}>
            <button
              className="notif-bell"
              onClick={notificationClick}>
              <BiBell
                color="white"
                size="30px"
              />
            </button>
          </div>
          <div className="user-profile">
            <div className="user-icon">
              <FaRegUserCircle
                color="white"
                size="30px"
              />
            </div>
            <div className="user-name">
              <label
                className="name"
                htmlFor="">
                Juan Dela Cruz
              </label>
              <label
                className="user-type"
                htmlFor="">
                Administrator
              </label>
            </div>
            <div className="user-settings">
              <div ref={userProfile}>
                <button onClick={profileClick}>
                  <BsChevronDown
                    color="white"
                    size="20px"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Show */}
      <Overlay
        show={notifShow}
        target={notifTarget}
        placement="bottom-end"
        container={notification}
        containerPadding={20}>
        <div
          className="headerNotification justify-between"
          id="popover-contained">
          <div>
            <label htmlFor="">Notifications</label>
          </div>
        </div>
      </Overlay>

      {/* Profile Show */}
      <Overlay
        show={profileShow}
        target={profileTarget}
        placement="bottom"
        container={userProfile}
        containerPadding={20}>
        <div
          className="headerSettings justify-between"
          id="popover-contained">
          <div className="logout">
            <div className="icon">
              <SignOut />
            </div>

            <button>Logout</button>
          </div>
          <div className="profileSettings">
            <div className="icon">
              <button onClick={handleLogout}>
                <UserCircle />
              </button>
            </div>
            <button onClick={handleLogout}>Profile</button>
          </div>
        </div>
      </Overlay>
    </>
  );
};

export default Header;
