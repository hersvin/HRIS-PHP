import React, { useEffect, useState } from "react";
import "../styles/department.css";
import {
  MagnifyingGlass,
  NotePencil,
  Sliders,
  Eye,
  Trash,
  X,
} from "@phosphor-icons/react";
import axios from "axios";
import BASE_URL from "../../../link";
import { Modal, Row, Col } from "react-bootstrap";
import swal from "sweetalert";

const Department = () => {
  //search
  const [searchQuery, setSearchQuery] = useState("");
  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  //Add Dept Modal:
  const [addModal, setAddModal] = useState(false);
  const showAdd = () => setAddModal(true);
  const closeAdd = () => setAddModal(false);

  //add success:
  const AddSuccess = () => {
    swal({
      title: "Succees!",
      text: "Department Added!",
      icon: "success",
      buttons: {
        Ok: "ok",
      },
    }).then(() => {
      fetchDept();
    });
  };

  //Add dept functions:
  const [deptName, setDeptName] = useState("");
  const addDept = () => {
    axios
      .post(`${BASE_URL}/department/deptAdd`, {
        departmentName: deptName,
      })
      .then((res) => {
        console.log(res);
        const data = res.data;
        if (data.success) {
          AddSuccess();
          closeAdd();
        }
      })
      .catch((e) => {
        console.error(e);
        console.log(e.response);
        if (e.response.data.error === "empty department name") {
          swal({
            title: "Department Name is Required",
            text: "Please add department",
            icon: "error",
            button: "OK",
          });
          return;
        }
        swal({
          title: "Department Already Exists",
          text: "Please add another department",
          icon: "warning",
          button: "OK",
        });
      });
  };

  //Action Modal view modal
  const [actionModalShow, setActionModalshow] = useState(false);
  const showView = () => setActionModalshow(true);
  const hideView = () => setActionModalshow(false);

  const [deptEmployees, setdeptEmployees] = useState([]);
  const [thedeptName, setThedeptName] = useState("");

  const toggleAndHandleAction = (deptId) => {
    axios
      .get(`${BASE_URL}/department/designation/${deptId}`)
      .then((res) => {
        console.log("dept users: ", res.data.employees);
        setThedeptName(res.data.col_departmentName);
        setdeptEmployees(res.data.employees);
      })
      .catch((e) => console.error(e));
  };
  // const disableActionModal = () => setActionModal(false);

  const [departmentTable, setTable] = useState([]);
  const [totalEmployees, setTotalEmployees] = useState({});

  // Function to fetch total employee count
  const fetchTotalEmployees = async () => {
    try {
      const responseTotalEMp = await axios.get(
        BASE_URL + "/department/totalEmployees"
      );
      setTotalEmployees(responseTotalEMp.data);
    } catch (error) {
      console.error("Error fetching total employees:", error);
    }
  };
  const [isFetched, setFetched] = useState(false);

  //fetch Department:
  const fetchDept = () => {
    axios.get(`${BASE_URL}/department`).then((res) => {
      console.log(res.data);
      const data = res.data;
      if (data.success) {
        setTable(data.departments);
        // fetchTotalEmployees();
        setFetched(true);
      }
    });
  };

  useEffect(() => {
    fetchDept();
    fetchTotalEmployees();
  }, [isFetched]);

  //Update/edit Branch
  const [updateModal, setUpdateModal] = useState(false);
  const openUpdateModal = () => setUpdateModal(true);
  const closeUpdateModal = () => setUpdateModal(false);

  //fetched current data:
  const [currentDepartment, setCurrentDepartment] = useState();

  //fetch Current edit data:
  const fetchCurrentDepartment = (departmentId) => {
    axios
      .get(`${BASE_URL}/department/fetchEDIT/${departmentId}`)
      .then((res) => {
        console.log(res.data.data);
        setCurrentDepartment(res.data.data);
        console.log(currentDepartment?.col_departmentName);
      })
      .catch((e) => {
        console.error(e);
      });
  };

  const handleUpdateSucceed = () => {
    swal({
      title: "Update Department",
      text: "Update Success!",
      icon: "success",
      buttons: {
        Ok: "Ok",
      },
    }).then(() => {
      closeUpdateModal();
      fetchDept();
    });
  };

  const [newDepartmentName, setNewDepartmentName] = useState();

  const editDepartment = (updateDepartment) => {
    axios
      .patch(`${BASE_URL}/department/UpdateDept/${updateDepartment}`, {
        col_departmentName: newDepartmentName,
      })
      .then((res) => {
        console.log(res);
        const data = res.data;
        if (data.success) {
          handleUpdateSucceed();
          closeAdd();
        }
      })
      .catch((e) => {
        console.error(e);
        console.log(e.response);
        if (e.response.data.error === "empty department name") {
          swal({
            title: "Department Already Exists",
            text: "Please add another department",
            icon: "warning",
            button: "OK",
          });
          return;
        }
      });
  };
  //Delete Department
  // Delete

  const deleteDepartment = (deleteId) => {
    axios
      .delete(`${BASE_URL}/department/deleteDept/${deleteId}`)
      .then((res) => {
        if (res.status === 202) {
          swal({
            title: "Restricted to Delete",
            text: "You cannot delete a department that was already designated to an employee",
            icon: "error",
          });
        } else if (res.status === 200) {
          // Department deleted successfully, update the table state
          const updatedTable = departmentTable.filter(
            (dept) => dept.col_id !== deleteId
          );
          setTable(updatedTable);

          swal({
            title: "Deleted Successfully",
            text: "Poof! The User has been deleted!",
            icon: "success",
            buttons: {
              Ok: "ok",
            },
          }).then(() => {
            // No need to fetch the data again, as it's already updated locally
          });
        } else if (res.status === 400) {
          swal({
            title: "Something went wrong",
            text: "Please contact our support team",
            icon: "error",
          }).then(() => {
            window.location.reload();
          });
        } else {
          swal("Error: An unexpected error occurred", "error");
        }
      })
      .catch((e) => console.error(e));
  };

  // Validations Delete
  const handleDelete = (deleteId) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, it will take some time to recover the data!",
      icon: "warning",
      buttons: {
        cancel: "Cancel",
        confirm: "Delete",
      },
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        deleteDepartment(deleteId);
      } else {
        swal("Your file is safe.");
      }
    });
  };
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const filteredDepartments = departmentTable
    .filter((dept) => {
      const matchesSelectedBranch =
        !selectedDepartment || dept.col_departmentName === selectedDepartment;
      const matchesSearchQuery =
        dept.col_departmentName &&
        dept.col_departmentName
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
      return matchesSelectedBranch && matchesSearchQuery;
    })
    .slice(0, 100); // Limit to the first 5 items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentDept = filteredDepartments.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };
  const handleSelectChange = (e) => {
    setSelectedDepartment(e.target.value);
  };

  const handleClearFilters = () => {
    setSelectedDepartment("");
  };
  //   const filteredEntries = filteredBranches.length;
  const selectedFilterClear = () => {
    setSearchQuery("");
  };
  const numberOfEntries = departmentTable.length;

  return (
    <>
      <div className="department">
        <div className="department-header">
          <div className="department-title">DEPARTMENT</div>
          <div className="add-department">
            <button onClick={showAdd}>+ Add New Department</button>
          </div>
        </div>
        <div className="department-filter">
          <div className="select-department">
            <label htmlFor="">Department</label>
            <select
              name="branchSelect"
              id="branchSelect"
              value={selectedDepartment}
              onChange={handleSelectChange}>
              <option value="">Select Branch</option>
              {departmentTable.map((dept, index) => (
                <option
                  key={index}
                  value={dept.col_departmentName}>
                  {dept.col_departmentName}
                </option>
              ))}
            </select>
          </div>
          {/* <button
            type="submit"
            className="filter">
            Apply Filter
          </button> */}
          <button
            type="button"
            className="clear"
            onClick={handleClearFilters}>
            Clear Filters
          </button>
        </div>
        <div className="department-search">
          <div className="table-page">
            <label htmlFor="">Show</label>
            <select
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(parseInt(e.target.value))}>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={numberOfEntries}>All</option>
            </select>
          </div>
          <div className="search">
            <div className="search-people">
              <MagnifyingGlass size={30} />
            </div>
            <div className="clear-search">
              <input
                type="text"
                className="input-search"
                value={searchQuery}
                onChange={handleInputChange}
                placeholder="Search"
              />
              {searchQuery && (
                <X
                  className="icon-delete-search"
                  style={{ color: "gray", fontSize: "15px" }}
                  onClick={selectedFilterClear}
                />
              )}
            </div>
            <div className="search-settings">
              <Sliders size={30} />
            </div>
          </div>
        </div>
        <div className="department-table">
          <table>
            <thead>
              <tr>
                {/* <td>ID</td> */}
                <td>DEPARTMENT</td>
                <td>TOTAL EMPLOYEE</td>
                <td className="action">ACTION</td>
              </tr>
            </thead>
            <tbody>
              {currentDept.length > 0 ? (
                currentDept.map((dept, index) => (
                  <tr key={index}>
                    {/* <td>{dept.col_id}</td> */}
                    <td className="dept-name">{dept.col_departmentName}</td>
                    <td className="totalEmp">
                      {totalEmployees[dept.col_id] || 0}
                    </td>
                    <td className="action">
                      <div className="view">
                        <button
                          onClick={() => {
                            toggleAndHandleAction(dept.col_id);
                            showView();
                          }}>
                          <Eye />
                        </button>
                      </div>
                      <div className="edit">
                        <button
                          onClick={() => {
                            fetchCurrentDepartment(dept.col_id);
                            openUpdateModal();
                          }}>
                          <NotePencil />
                        </button>
                      </div>
                      <div className="delete">
                        <button
                          onClick={() => {
                            console.log(dept.col_id);
                            handleDelete(dept.col_id);
                          }}>
                          <Trash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <p>No data</p>
              )}
            </tbody>
          </table>
        </div>
        <div className="department-pagination">
          <div className="show">
            Showing {currentDept.length} out of {numberOfEntries} Entries
          </div>
          <div className="page">
            <button
              className="prev"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}>
              Previous
            </button>

            <span className="number-page">{currentPage}</span>

            <button
              className="next"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={
                currentPage ===
                Math.ceil(filteredDepartments.length / itemsPerPage)
              }>
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {/* Add Dept */}
      <Modal
        show={addModal}
        onHide={closeAdd}
        backdrop="static"
        keyboard={true}>
        <Modal.Header closeButton>
          <Modal.Title>Add Department</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="p-3">
            <Row>
              <Col>
                <label htmlFor="">Name:</label>
                <br />
                <div className="input-group">
                  <input
                    type="text"
                    name=""
                    id=""
                    className="form-control"
                    value={deptName}
                    onChange={(e) => {
                      setDeptName(e.target.value);
                    }}
                    required
                  />
                  <span className="input-group-text">Department</span>
                </div>
              </Col>
            </Row>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn"
            variant="secondary"
            onClick={closeAdd}>
            Close
          </button>
          <button
            className="btn btn-primary"
            onClick={addDept}
            variant="primary">
            Add
          </button>
        </Modal.Footer>
      </Modal>

      {/* Update Modal */}
      <Modal
        show={updateModal}
        onHide={closeUpdateModal}
        backdrop="static"
        keyboard={true}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Department</Modal.Title>
        </Modal.Header>
        {/* type='submit' */}
        {/* onSubmit={} */}
        {/* <form > */}
        <Modal.Body>
          <div className="p-3">
            <Row>
              <Col>
                <div className="from-group">
                  <label htmlFor="">Department Name:</label>
                  <br />
                  <input
                    type="text"
                    name=""
                    id=""
                    className="form-control"
                    placeholder={
                      newDepartmentName ||
                      (currentDepartment &&
                        currentDepartment?.col_departmentName)
                    }
                    // placeholder={currentDepartment?.col_departmentName}
                    onChange={(e) => {
                      setNewDepartmentName(e.target.value);
                    }}
                    required
                  />
                </div>
              </Col>
            </Row>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            className="btn"
            variant="secondary"
            onClick={closeUpdateModal}>
            Close
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              editDepartment(currentDepartment.col_id);
            }}
            variant="primary">
            Update
          </button>
        </Modal.Footer>
      </Modal>

      {/* VIEW Modal */}
      <Modal
        show={actionModalShow}
        onHide={hideView}
        backdrop="static"
        keyboard={true}
        size="xl"

        // fullscreen= {true}
      >
        <div className=" ">
          <Modal.Header closeButton>
            <Modal.Title>View Department</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="table-responsive view-table">
              <table className="w-100">
                <thead className="">
                  <tr>
                    <th className="p-3">DEPARTMENT</th>
                    <th className="p-3">Name</th>
                  </tr>
                </thead>
                <tbody className="">
                  {deptEmployees?.length === 0 ||
                  deptEmployees === undefined ? (
                    <tr>
                      <td
                        colSpan={2}
                        className="p-3 border-bottom text-center">
                        No Employees Designated in this Department
                      </td>
                    </tr>
                  ) : (
                    deptEmployees.map((view, index) => (
                      <tr key={index}>
                        <td className="p-3 border-bottom">{thedeptName}</td>
                        <td className="p-3 border-bottom">
                          {view.col_Fname} {view.col_Mname || " "}{" "}
                          {view.col_Lname}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
                {/* <EmployeeBranch branchId={branchId}/> */}
              </table>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <button
              variant="secondary"
              className="btn"
              onClick={hideView}>
              Close
            </button>
          </Modal.Footer>
        </div>
      </Modal>
    </>
  );
};

export default Department;
