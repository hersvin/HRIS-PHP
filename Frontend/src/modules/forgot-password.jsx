import React, { useEffect, useState } from "react";
//ASSETS
import BG from "../assets/bg.jpg";
import logo from "../assets/logo.png";
// CSS DESIGN

import { useNavigate } from "react-router-dom";

import axios from "axios";

import "./forgot-password.css";

// ICONS
// import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

import { AiOutlineEye } from "react-icons/ai";
import BASE_URL from "../link";
import swal from "sweetalert";

const ComponentName = () => {
  return (
    <>
      <div>
        <SetNewPassword />
        <ForgotPassword />
        <OTPVerification />
      </div>
    </>
  );
};

// SET NEW PASSWORD
const SetNewPassword = ({ type, placeholder }) => {
  const [passVisible, setPassVisible] = useState(false);

  const togglePassVisibility = () => {
    setPassVisible(!passVisible);
  };

  const [newPasswd, setnewPasswd] = useState("");
  const [confirmPass, setPassConfirm] = useState("");
  const [email, setEmail] = useState("");

  const changePass = () => {
    if (newPasswd === confirmPass) {
      axios
        .put(`${BASE_URL}/user/updatePass`, {
          newPass: newPasswd,
          email: email,
        })
        .then((res) => {
          if (res.status === 200) {
            swal({
              title: "Success!",
              text: "Password changed!",
              icon: "success",
            });
          } else {
            swal({
              title: "Error",
              text: "Password Changing failed",
              icon: "error",
            });
          }
        })
        .catch((e) => {
          console.error(e);
          swal({
            title: "Error",
            text: "Password Changing failed",
            icon: "error",
          });
        });
    } else {
      swal({
        title: "Error",
        text: "Please enter a correct password",
        icon: "error",
      });
    }
  };

  const fetchEmailAndCode = () => {
    axios.get(`${BASE_URL}/mail/veriCode`).then((res) => {
      if (res.status === 200) {
        setEmail(res.data.email);
      }
    });
  };

  useEffect(() => {
    fetchEmailAndCode();
  }, []);

  return (
    <>
      <div className="login">
        <img
          src={BG}
          className="app-bg"
          alt="logo"
        />
        <div className="login-title">
          <img
            src={logo}
            className="logo"
            alt="logo"
          />
          <h1>HRIS</h1>
          <div className="login-form">
            <h2 className="setPassLabel">Set new Password</h2>
            <input
              className="setPass"
              type={passVisible ? "text" : "password"}
              placeholder={placeholder}
              value={newPasswd}
              onChange={(e) => setnewPasswd(e.target.value)}
            />
            {type === "password" && (
              <div
                className="eye-icon"
                onClick={togglePassVisibility}>
                {passVisible ? <AiOutlineEye /> : <AiOutlineEye />}
              </div>
            )}
            <input
              className="setPass"
              type="password"
              placeholder="Password"
              value={confirmPass}
              onChange={(e) => setPassConfirm(e.target.value)}
            />

            <button
              className="confirm"
              type="submit"
              onClick={changePass}>
              Confirm
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// FORGOTPASSWORD FUNCTION
const ForgotPassword = () => {
  const router = useNavigate();

  //handle email address:

  const [email, setEmail] = useState("");
  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const submitEmail = (e) => {
    e.preventDefault();
    console.log(email);

    axios
      .post(`${BASE_URL}/mail`, {
        reciever: email,
      })
      .then((res) => {
        console.log(res.data);
        if (res.status === 200) {
          router("/verify");
        }
      })
      .catch((e) => {
        console.error(e);
      });
  };

  return (
    <>
      <div className="forgotPassword">
        <img
          src={BG}
          className="app-bg"
          alt="logo"
        />
        <div className="forgot-title">
          <img
            src={logo}
            className="logo"
            alt="logo"
          />
          <h1>HRIS</h1>
          <h2>Forgot Password?</h2>
          <h4>Don't worry. We can help.</h4>
          <div className="forgot-form">
            <input
              className="forgotInput"
              type="text"
              placeholder="Please fill in your email address"
              value={email}
              onChange={handleEmail}
            />
          </div>
        </div>
        <button
          className="submit"
          type="submit"
          onClick={submitEmail}>
          Continue
        </button>
      </div>
    </>
  );
};

// OTP VERIFICATION
const OTPVerification = () => {
  const [data, setdata] = useState([]);

  const router = useNavigate();

  const fetchEmailAndCode = () => {
    axios.get(`${BASE_URL}/mail/veriCode`).then((res) => {
      if (res.status === 200) {
        setdata(res.data);
      }
    });
  };

  const [otpCode, setOtp] = useState();

  const handleOtp = (e) => setOtp(e.target.value);

  const submitOtp = () => {
    console.log("otp code: ", Number(otpCode));
    console.log("verification code: ", data.verificationCode);
    if (Number(otpCode) === data.verificationCode) {
      console.log("matched");
      router("/passwordReset");
    } else {
      console.log("not matched");
    }
    console.log("clicked");
  };

  useEffect(() => {
    fetchEmailAndCode();
  }, []);

  return (
    <>
      <div className="verification">
        <img
          src={BG}
          className="app-bg"
          alt="logo"
        />
        <div className="verification-title">
          <img
            src={logo}
            className="logo"
            alt="logo"
          />
          <h1>HRIS</h1>
          <h2>OTP Verification</h2>
          <h4>Enter the OTP sent to " {data.email} "</h4>
          <div className="verification-form">
            <input
              className="input"
              type="text"
              value={otpCode}
              onChange={handleOtp}
              placeholder="verification-code"
            />
          </div>
        </div>
        <button
          className="submit"
          onClick={submitOtp}>
          Continue
        </button>
      </div>
    </>
  );
};

// export default ComponentName;
export { ForgotPassword, SetNewPassword, OTPVerification, ComponentName };
