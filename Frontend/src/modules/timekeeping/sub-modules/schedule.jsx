import React, { useState, useEffect } from "react";
import "../styles/schedule.css";
import Form from "react-bootstrap/Form";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import InputGroup from "react-bootstrap/InputGroup";
import { Pagination } from "antd";
import { Plus, MagnifyingGlass, Sliders, Eye } from "@phosphor-icons/react";
import axios from "axios";
import { Link } from "react-router-dom";

const Schedule = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const onShowSizeChange = (current, pageSize) => {
    console.log(current, pageSize);
  };
  return (
    <>
      <div className="schedule">
        <div className="schedule-title font-bold text-4xl">Schedule</div>
        <div className="schedule-actions mb-3 mt-3">
          <div className="schedule-dropdown">
            <div className="select-department mr-3">
              <label>Department</label>
              <Form.Select aria-label="Default select example">
                <option>Select Department</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </Form.Select>
            </div>
            <div className="select-employee">
              <label>Employee</label>
              <Form.Select aria-label="Default select example">
                <option>Select Employee</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </Form.Select>
            </div>
          </div>
          <div className="schedule-buttons">
            <div className="clearFilter mr-3">
              <Button variant="dark">Apply Filter</Button>
            </div>
            <div className="clearFilter mr-3">
              <Button variant="light">Clear Filter</Button>
            </div>

            <div className="addSchedule">
              <Button
                variant="success"
                style={{
                  borderRadius: "50px",
                  color: "white",
                  //   backgroundImage: "linear-gradient(to right, black , yellow)",
                }}>
                <Link
                  to="/schedule-list"
                  style={{ color: "white" }}>
                  <Plus size={20} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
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
        <div className="schedule-table">
          <div>
            <Table
              striped
              bordered
              size="sm">
              <thead>
                <tr>
                  <th className="center">EMPLOYEE ID</th>
                  <th className="center">Employee Name</th>
                  <th className="center">Time In</th>
                  <th className="center">Time Out</th>
                  <th className="center">Rest Day(s)</th>
                  <th className="center">Schedule Type</th>
                  <th className="center">Start Date</th>
                  <th className="center">End Date</th>
                  <th className="center">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((user) => (
                    <tr key={user.id}>
                      <td className="center">STS-{user.id}</td>
                      <td>{user.name}</td>
                      <td></td>
                      <td></td>
                      <td className="items-center">
                        <div>
                          <Eye size={20} />
                        </div>
                      </td>
                      <td></td>
                      <td></td>
                      <td></td>
                      <td className="center">
                        <button type="submit">Update</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      className="noData"
                      colSpan={8}>
                      No data
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
          <div></div>
          <div className="schedule-pagination">
            <Pagination
              showSizeChanger
              onShowSizeChange={onShowSizeChange}
              defaultCurrent={3}
              total={500}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Schedule;
