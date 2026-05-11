import React, { useState, useEffect } from "react";
import "../styles/employeeList.css";
import Form from "react-bootstrap/Form";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import InputGroup from "react-bootstrap/InputGroup";
import { Plus, MagnifyingGlass, Sliders } from "@phosphor-icons/react";
import axios from "axios";
import { Pagination } from "antd";
// import { Table as AntdTable, Divider, Radio } from "antd";
const EmployeeList = () => {
  const [users, setUsers] = useState([]);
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
      <div className="employeeList">
        <div className="employeeList-title font-bold text-4xl">
          Employee List
        </div>
        <div className="employeeList-actions mb-3 mt-3">
          <div className="employeeList-dropdown">
            <div className="select-status mr-7">
              <label>Status</label>
              <Form.Select aria-label="Default select example">
                <option>Select Status</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </Form.Select>
            </div>
            <div className="select-department mr-7">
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
          <div className="employeeList-buttons">
            <div className="clearFilter mr-3">
              <Button variant="dark">Apply Filter</Button>
            </div>
            <div className="clearFilter mr-3">
              <Button variant="light">Clear Filter</Button>
            </div>

            <div className="addemployeeList">
              <Button variant="success">
                <Plus size={20} />
              </Button>
            </div>
          </div>
        </div>
        <div className="employeeList-search">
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
        <div className="employeeList-table">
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
                  <th>EMAIL</th>
                  <th>CONTACT NO.</th>
                  <th>EMPLOYEE TYPE</th>
                  <th>STATUS</th>
                  <th className="center">Action</th>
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

export default EmployeeList;
