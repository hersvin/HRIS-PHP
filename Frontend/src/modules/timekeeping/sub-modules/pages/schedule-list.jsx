import React, { useState } from "react";
import "./styles/schedule-list.css";
import { Button, Card, InputGroup, Form, Modal } from "react-bootstrap";
import {
  CaretLeft,
  CaretRight,
  ArrowLeft,
  Plus,
  MagnifyingGlass,
  Sliders,
  X,
} from "@phosphor-icons/react";
import { Link } from "react-router-dom";
function ScheduleList() {
  const [addShow, setAddShow] = useState(false);
  const showAdd = () => setAddShow(true);
  const hideAdd = () => setAddShow(false);

  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  //   const [currentMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [currentMonth, setCurrentMonth] = useState("October");
  const prevMonth = () => {
    const previousMonth = getPreviousMonth(currentMonth);
    if (previousMonth === "December") {
      prevYear();
    }
    setCurrentMonth(previousMonth);
  };

  const nextMonth = () => {
    const nextMonth = getNextMonth(currentMonth);
    if (nextMonth === "January") {
      nextYear();
    }
    setCurrentMonth(nextMonth);
  };

  const setCurrentMonthToToday = () => {
    const today = new Date();
    const currentMonthIndex = today.getMonth();
    const currentYear = today.getFullYear();
    setCurrentMonth(months[currentMonthIndex]);
    setCurrentYear(currentYear);
  };
  //   const nextYear = () => {
  //     setCurrentYear(currentYear + 1);
  //   };

  //   const prevYear = () => {
  //     setCurrentYear(currentYear - 1);
  //   };

  //   const daysInMonth = new Date(
  //     currentYear,
  //     months.indexOf(currentMonth) + 1,
  //     0
  //   ).getDate();
  //   const firstDayOfMonth = new Date(
  //     currentYear,
  //     months.indexOf(currentMonth),
  //     1
  //   ).getDay();

  const nextYear = () => {
    setCurrentYear(currentYear + 1);
  };

  const prevYear = () => {
    setCurrentYear(currentYear - 1);
  };

  const renderCalendar = () => {
    const daysInMonth = new Date(
      currentYear,
      months.indexOf(currentMonth) + 1,
      0
    ).getDate();
    const firstDayOfMonth = new Date(
      currentYear,
      months.indexOf(currentMonth),
      1
    ).getDay();
    const lastDayOfMonth = new Date(
      currentYear,
      months.indexOf(currentMonth),
      daysInMonth
    ).getDay();
    const lastDayOfPreviousMonth = new Date(
      currentYear,
      months.indexOf(currentMonth),
      0
    ).getDate();
    // const getFirstDayOfNextMonth = () => {
    //   return (firstDayOfMonth + daysInMonth) % 7;
    // };
    const calendar = [];
    let currentWeek = [];

    //fill the empty cell of the first day of month
    for (let i = 0; i < firstDayOfMonth; i++) {
      currentWeek.push(
        <div
          key={`empty-${i}`}
          className="calendar-day empty lastOfMonth">
          {lastDayOfPreviousMonth - i}
        </div>
      );
    }

    for (let day = 1; day <= daysInMonth; day++) {
      currentWeek.push(
        <div
          key={day}
          className="calendar-day">
          {day}
        </div>
      );

      if (currentWeek.length === 7) {
        calendar.push(currentWeek);
        currentWeek = [];
      }
    }

    //Fill the empty of last day of the month
    for (let i = 0; i < 7 - lastDayOfMonth - 1; i++) {
      currentWeek.push(
        <div
          key={`empty-end-${i}`}
          className="calendar-day empty lastOfMonth">
          {i + 1}
        </div>
      );
    }

    if (currentWeek.length > 0) {
      calendar.push(currentWeek);
    }

    return calendar;
  };

  const customDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const DatePicker = [
    {
      day: "Sunday",
      box: "checkbox",
      input: "time",
    },
    {
      day: "Monday",
      box: "checkbox",
      input: "time",
    },
    {
      day: "Tuesday",
      box: "checkbox",
      input: "time",
    },
    {
      day: "Wednesday",
      box: "checkbox",
      input: "time",
    },
    {
      day: "Thursday",
      box: "checkbox",
      input: "time",
    },
    {
      day: "Friday",
      box: "checkbox",
      input: "time",
    },
    {
      day: "Saturday",
      box: "checkbox",
      input: "time",
    },
  ];
  const [employeeType, setEmployeeType] = useState("");
  const [dates, setDates] = useState({
    date1: "",
    date2: "",
    date3: "",
    date4: "",
    date5: "",
    date6: "",
    date7: "",
  });

  const handleEmployeeTypeChange = (e) => {
    setEmployeeType(e.target.value);
  };

  const handleDateChange = (e, dateKey) => {
    setDates({ ...dates, [dateKey]: e.target.value });
  };
  const addDateInput = () => {
    // Generate a unique key for the new date input
    const newDateKey = `date${Object.keys(dates).length + 1}`;
    setDates({ ...dates, [newDateKey]: "" });
  };

  return (
    <>
      <div className="schedule-list">
        <div className="add-schedule-header">
          <div className="back">
            <Link
              to="/timekeeping/schedule"
              style={{ color: "black" }}>
              <ArrowLeft size={25} />
            </Link>
          </div>
          <div className="add-schedule-title">
            <label>SCHEDULE LIST</label>
          </div>
        </div>
        <div className="customizeContainer">
          <div className="customizeCalendar">
            <div className="buttons">
              <div className="btnMWD">
                <Button
                  variant="light"
                  type="button"
                  as="input"
                  value="Month"
                  style={{ width: "80px", height: "40px" }}></Button>
                <Button
                  variant="light"
                  type="button"
                  as="input"
                  value="Week"
                  style={{ width: "70px", height: "40px" }}></Button>
                <Button
                  variant="light"
                  type="button"
                  as="input"
                  value="Day"
                  style={{ width: "70px", height: "40px" }}
                />
              </div>
              <label htmlFor="">
                {currentMonth} {currentYear}
              </label>
              <div className="btnDate">
                <Button
                  variant="light"
                  onClick={prevMonth}
                  style={{ borderWidth: "2px", borderColor: "#dddddd" }}>
                  <CaretLeft size={20} />
                </Button>
                <Button
                  variant="light"
                  onClick={setCurrentMonthToToday}
                  style={{ borderWidth: "2px", borderColor: "#dddddd" }}>
                  Today
                </Button>
                <Button
                  variant="light"
                  onClick={nextMonth}
                  style={{ borderWidth: "2px", borderColor: "#dddddd" }}>
                  <CaretRight size={20} />
                </Button>
              </div>
            </div>
            <div className="calendar">
              <div className="dates">
                {customDays.map((days, index) => (
                  <div key={index}>{days}</div>
                ))}
              </div>
              <div className="calendarDays">
                {renderCalendar().map((week, weekIndex) => (
                  <div
                    key={weekIndex}
                    className="week">
                    {week.map((day, dayIndex) => (
                      <div
                        key={dayIndex}
                        className="calendar-day">
                        <div className="day">{day}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="schedulesContainer">
            <div className="schedules-container-header">
              <label htmlFor="">Schedules</label>
              <Button
                variant="light"
                style={{
                  borderRadius: "50px",
                }}
                onClick={showAdd}>
                <Plus size={20} />
              </Button>
            </div>
            <div className="schedules">
              <div className="schedule-search">
                <InputGroup className="mb-3">
                  <InputGroup.Text id="basic-addon1">
                    <Button variant="link">
                      <MagnifyingGlass
                        color="black"
                        size={25}
                      />
                    </Button>
                  </InputGroup.Text>
                  <Form.Control
                    placeholder="Search"
                    aria-label="Username"
                    aria-describedby="basic-addon1"
                  />
                  <InputGroup.Text id="basic-addon1">
                    <Button variant="link">
                      <Sliders
                        color="black"
                        size={25}
                      />
                    </Button>
                  </InputGroup.Text>
                </InputGroup>
              </div>
              <div className="schedules-card">
                {[
                  "Primary",
                  "Secondary",
                  "Success",
                  "Danger",
                  "Warning",
                  "Info",
                  "Light",
                  "Dark",
                ].map((variant) => (
                  <Card
                    bg={variant.toLowerCase()}
                    key={variant}
                    text={variant.toLowerCase() === "light" ? "dark" : "white"}
                    className="mb-2">
                    <Card.Header>Header</Card.Header>
                    <Card.Body>
                      <Card.Title>{variant} Card Title </Card.Title>
                      <Card.Text>
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </Card.Text>
                    </Card.Body>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        show={addShow}
        onHide={hideAdd}
        dialogClassName="modal-90w"
        className="modal"
        size="lg"
        aria-labelledby="example-custom-modal-styling-title">
        <Modal.Body>
          <div className="modalHeader">
            <label htmlFor="">New Schedule</label>
            <X
              onClick={hideAdd}
              className="exit"
            />
          </div>
          <div className="bodyContainer">
            <div className="scheduleTypeGroup">
              <div className="scheduleType">
                <label>Schedule Type</label>
                <Form.Select
                  aria-label="Default select example"
                  value={employeeType}
                  onChange={handleEmployeeTypeChange}>
                  <option>Select Schedule Type</option>
                  <option value="1">Regular Employee</option>
                  <option value="2">Pakyawan Employee</option>
                </Form.Select>
              </div>
              <div className="groupName">
                <label>Group Name</label>
                <InputGroup className="mb-3">
                  <Form.Control aria-label="Text input with checkbox" />
                </InputGroup>
              </div>
            </div>
            <div className="empName">
              <label>Employee Name(s)</label>
              <Form.Select aria-label="Default select example">
                <option>Select Employee</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </Form.Select>
            </div>

            <Form>
              {employeeType === "1" ? (
                <div className="timeDay">
                  <div className="time">
                    <div className="labels">
                      <div className="dayLabel">
                        <label htmlFor="">Day(s)</label>
                      </div>
                      <div className="timeLabel">
                        <label htmlFor="">Time In</label>
                        <label htmlFor="">Time Out</label>
                      </div>
                    </div>
                    <Form>
                      {DatePicker.map((items, index) => (
                        <div
                          key={index}
                          className="DayTime">
                          <div className="Day">
                            <Form.Check.Input type={items.box} />
                            <Form.Check.Label>{items.day}</Form.Check.Label>
                          </div>
                          <div className="Time">
                            <InputGroup className="mb-3">
                              <Form.Control
                                aria-label="Text input with checkbox"
                                type={items.input}
                              />
                              <Form.Control
                                aria-label="Text input with checkbox"
                                type={items.input}
                              />
                            </InputGroup>
                          </div>
                        </div>
                      ))}
                    </Form>
                  </div>
                </div>
              ) : employeeType === "2" ? (
                <div className="timeDay">
                  <div className="time">
                    <div className="labels">
                      <div className="dayLabel">
                        <label htmlFor="">Date(s)</label>
                      </div>
                      <div className="timeLabel">
                        <label htmlFor="">Time In</label>
                        <label htmlFor="">Time Out</label>
                      </div>
                    </div>
                    <Form className="datesModal">
                      {Object.keys(dates).map((dateKey, index) => (
                        <div
                          className="DayTime"
                          key={dateKey}>
                          <div className="Date">
                            <Form.Check.Input type="checkbox" />
                            <Form.Control
                              aria-label={`Date ${index + 1}`}
                              type="date"
                              value={dates[dateKey]}
                              onChange={(e) => handleDateChange(e, dateKey)}
                            />
                          </div>
                          <div className="Time">
                            <InputGroup className="mb-3">
                              <Form.Control
                                aria-label="Text input with checkbox"
                                type="time"
                              />
                              <Form.Control
                                aria-label="Text input with checkbox"
                                type="time"
                              />
                            </InputGroup>
                          </div>
                        </div>
                      ))}
                    </Form>
                  </div>
                  <Button
                    variant="success"
                    onClick={addDateInput}>
                    Add Date Input
                  </Button>
                </div>
              ) : null}
            </Form>
          </div>
          <div className="buttonAdd">
            <Button variant="primary">Save</Button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

const months = [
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

function getPreviousMonth(currentMonth) {
  const currentIndex = months.indexOf(currentMonth);
  if (currentIndex === -1) {
    return null; // Handle invalid input
  }
  const previousIndex = (currentIndex - 1 + 12) % 12; // Ensure it wraps around to December
  return months[previousIndex];
}
function getNextMonth(currentMonth) {
  const currentIndex = months.indexOf(currentMonth);
  if (currentIndex === -1) {
    return null; // Handle invalid input
  }
  const nextIndex = (currentIndex + 1) % 12; // Ensure it wraps around to January
  return months[nextIndex];
}

export default ScheduleList;
