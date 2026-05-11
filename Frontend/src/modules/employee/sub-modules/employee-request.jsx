import React, { useState, useEffect } from "react";
import "../styles/employeeRequest.css";
import Form from "react-bootstrap/Form";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import InputGroup from "react-bootstrap/InputGroup";
import { Export, MagnifyingGlass, Sliders } from "@phosphor-icons/react";
import { Pagination } from "antd";
import { NormalPicker } from "../../../constants/DatePicker";
import axios from "axios";

const EmployeeRequest = () => {
  const [users, setusers] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setusers(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);

  const toggleRowSelection = (userId) => {
    if (selectedRows.includes(userId)) {
      setSelectedRows(selectedRows.filter((id) => id !== userId));
    } else {
      setSelectedRows([...selectedRows, userId]);
    }
  };
  const handleDeleteClick = (user) => {
    setSelectedUser(user);
  };
  const onShowSizeChange = (current, pageSize) => {
    console.log(current, pageSize);
  };
  return (
    <>
      <div className="employeeRequest">
        <div className="employeeRequest-title font-bold text-4xl">
          Employee Request
        </div>
        <div className="employeeList-actions mb-3 mt-3">
          <div className="employeeRequest-dropdown">
            <div className="select-department mr-7">
              <label>Department</label>
              <Form.Select aria-label="Default select example">
                <option>Select Department</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </Form.Select>
            </div>
            <div className="select-employee mr-7">
              <label>Employee</label>
              <Form.Select aria-label="Default select example">
                <option>Select Employee</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </Form.Select>
            </div>
            <div className="select-status mr-7">
              <label>Status</label>
              <Form.Select aria-label="Default select example">
                <option>Select Status</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </Form.Select>
            </div>
            <div className="calendarCard  mr-5">
              <label>From</label>
              <NormalPicker />
            </div>
            <div className="calendarCard">
              <label>To</label>
              <div className="">
                <NormalPicker />
              </div>
            </div>
          </div>
          <div className="employeeRequest-buttons">
            <div className="clearFilter mr-3">
              <Button variant="dark">Apply Filter</Button>
            </div>
            <div className="clearFilter mr-3">
              <Button variant="light">Clear Filter</Button>
            </div>

            <div className="export">
              <button className="btnExport">
                <Export
                  size={25}
                  weight="bold"
                />
              </button>
            </div>
          </div>
        </div>
        <div className="employeeRequest-search">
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

        <div className="employeeRequest-table">
          <div>
            <Table
              striped
              bordered
              size="sm">
              <thead>
                <tr>
                  <th className="center">
                    <Form.Check
                      type="checkbox"
                      onClick={() => {
                        // Toggle the selection of all rows when the header checkbox is clicked
                        if (selectedRows.length === users.length) {
                          // If all rows are selected, deselect all
                          setSelectedRows([]);
                          // Perform the delete action here if needed
                          handleDeleteClick([]);
                        } else {
                          // If not all rows are selected, select all
                          setSelectedRows(users.map((user) => user.id));
                          // Perform the delete action here if needed
                          handleDeleteClick(users);
                        }
                      }}
                      checked={selectedRows.length === users.length}
                    />
                  </th>
                  <th className="center">EMPLOYEE ID</th>
                  <th>EMPLOYEE NAME</th>
                  <th>POSITION</th>
                  <th>DEPARTMENT</th>
                  <th>DATE FILLED</th>
                  <th>REQUEST TYPE</th>
                  <th className="center">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((user) => (
                    <tr key={user.id}>
                      <td className="center">
                        {selectedUser && (
                          <Form.Check
                            type="checkbox"
                            //   label="Delete"
                            onClick={() => toggleRowSelection(user.id)}
                            checked={selectedRows.includes(user.id)}
                          />
                        )}
                      </td>
                      <td className="center">{user.id}</td>
                      <td>{user.name}</td>
                      <td></td>
                      <td></td>
                      <td></td>
                      <td></td>
                      <td></td>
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
          <div className="employeeList-pagination">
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

export default EmployeeRequest;
