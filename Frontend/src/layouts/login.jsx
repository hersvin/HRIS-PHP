import React, { useState } from "react";
import axios from "axios";
import BASE_URL from "../link";
import { useNavigate, Link } from "react-router-dom";
import swal from "sweetalert";
import BG from "../assets/bg.jpg";
import logo from "../assets/logo.png";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import "./styles/login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // Added state for password visibility
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    axios
      .post(BASE_URL + "/user/login", { username, password })
      .then((response) => {
        console.log(response.data);

        if (response.status === 200) {
          swal("Login Successful", "Welcome Back", "success").then(() => {
            navigate("/dashboard");
          });
        } else {
          swal(
            "Invalid Credentials!",
            "Please check your username or password",
            "error"
          );
        }
      })
      .catch((error) => {
        swal(
          "Invalid Credentials!",
          "Please check your username or password",
          "error"
        );
        console.error(error.response.data);
      });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <div className="loginContainer">
        <img
          src={BG}
          className="app-bg"
          alt="logo"
        />
        <div className="sideContainer">
          <img
            src={logo}
            className="logo"
            alt="logo"
          />
          <h1 className="label">HRIS</h1>
          <form onSubmit={handleLogin}>
            <div className="formLogin">
              <input
                className="info"
                type="text"
                placeholder="Username"
                onChange={(e) => setUsername(e.target.value)}
                required
              />

              <div className="info">
                <input
                  className="pass"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  id="password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <div
                  className="password-toggle-icon"
                  onClick={togglePasswordVisibility}>
                  {showPassword ? (
                    <AiFillEye color="gray" />
                  ) : (
                    <AiFillEyeInvisible color="gray" />
                  )}
                </div>
              </div>
              <div>
                <a
                  className="forgot"
                  href="#forgot-pass">
                  <Link
                    className="forgot"
                    to="/forgotPassword">
                    Forgot Password?
                  </Link>
                </a>
              </div>
              <button
                className="signin"
                type="submit">
                Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
