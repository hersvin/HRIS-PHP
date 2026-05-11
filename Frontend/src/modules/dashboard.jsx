import React, { useState } from "react";
import "./dashboard.css";
function getDate() {
  const today = new Date();
  const year = today.getFullYear();
  const date = today.getDate();
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const monthName = monthNames[today.getMonth()];
  const dayName = dayNames[today.getDay()];

  return `${dayName}, ${date} ${monthName} ${year}`;
}

const Dashboard = () => {
  const [currentDate] = useState(getDate());

  return (
    <>
      <div className="dashboard">
        <div className="title">Dashboard</div>
        <div className="date">{currentDate}</div>
      </div>
    </>
  );
};

export default Dashboard;
