import React, { useEffect, useState } from "react";
import {
  Eye,
  MagnifyingGlass,
  NotePencil,
  Sliders,
  Trash,
  X,
} from "@phosphor-icons/react";
import axios from "axios";
import "../styles/branch.css";
import BASE_URL from "../../../link";
import Modal from "react-bootstrap/Modal";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import swal from "sweetalert";

const Branch = () => {
  const [selectedBranch, setSelectedBranch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [branches, setBranches] = useState([]);

  //FETCHING BRANCH:
  const [isFetched, setFetched] = useState(false);
  const fetchData = async () => {
    axios
      .get(`${BASE_URL}/branch`)
      .then((data) => {
        console.log(data.data);
        setBranches(data.data);
        setFetched(true);
      })
      .catch((e) => console.error(e));
  };

  //ADD BRANCH INPUT FORM:
  const [BranchName, setBranchName] = useState();
  const [BranchAddress, setBranchAddress] = useState();
  const [Zipcode, setZipcode] = useState();
  const [Email, setEmail] = useState();
  const [Tel, setTel] = useState();

  //ADD MODAL:
  const [addShow, setAddShow] = useState(false);
  const showAdd = () => setAddShow(true);
  const hideAdd = () => setAddShow(false);

  // new
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // SUCCESS ALERT
  const AddSuccess = () => {
    swal({
      title: "Adding Success!",
      text: "Adding branch success!",
      icon: "success",
      button: "Ok",
    })
      .then(() => {
        hideAdd();
      })
      .then(() => {
        fetchData();
      });
  };
  // ADD BRANCH FUNCTION
  const submitAddForm = () => {
    axios
      .post(`${BASE_URL}/branch/add`, {
        branchName: BranchName,
        branchAddress: BranchAddress,
        zipcode: Zipcode,
        email: Email,
        telephone: Tel,
      })
      .then((d) => {
        if (d.data.succeed) {
          console.log(d);
          AddSuccess();
        }
      });
  };

  // DELETE BRANCH:
  const deleteBranch = (deleteId) => {
    axios
      .delete(`${BASE_URL}/branch/delete/${deleteId}`)
      .then((res) => {
        // console.log("deleting: ", deleteId)
        // console.log(res)
        if (res.data.succeed) {
          swal("File has been deleted.", {
            icon: "success",
          });
        }
      })
      .then(() => {
        fetchData();
      })
      .catch((e) => console.error(e));
  };

  // DELETE BRANCH FUNCTION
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
        deleteBranch(deleteId);
      } else {
        swal("Your file is safe.");
      }
    });
  };

  //UPDATE BRANCH:

  //UPDATE MODAL
  const [updateModal, setUpdateModal] = useState(false);
  const openUpdateModal = () => setUpdateModal(true);
  const closeUpdateModal = () => setUpdateModal(false);

  //FETCHED CURRENT DATA TO UPDATE:
  const [currentBranch, setCurrentBranch] = useState();

  const fetchCurrentBranch = (branchId) => {
    axios
      .get(`${BASE_URL}/branch/${branchId}`)
      .then((res) => {
        console.log(res.data.data);
        setCurrentBranch(res.data.data);
        console.log(currentBranch?.branch_name);
      })
      .catch((e) => {
        console.error(e);
      });
  };
  // UPDATE SUCCESS ALERT
  const handleUpdateSucceed = () => {
    swal({
      title: "Update Message",
      text: "Update Success!",
      icon: "success",
      buttons: {
        Ok: "Ok",
      },
    }).then(() => {
      closeUpdateModal();
      fetchData();
    });
  };

  //UPDATE/EDIT BRANCH INPUTS
  const [newBranchName, setNewBranchName] = useState();
  const [newBranchAddress, setNewBranchAddress] = useState();
  const [newZipCode, setNewZipCode] = useState();
  const [newEmail, setNewEmail] = useState();
  const [newTel, setNewTel] = useState();

  // UPDATE/EDIT BRANCH FUNCTION
  const editBranch = (branchId) => {
    axios
      .patch(`${BASE_URL}/branch/edit/${branchId}`, {
        branchName: newBranchName,
        branchAddress: newBranchAddress,
        zipcode: newZipCode,
        email: newEmail,
        telephone: newTel,
      })
      .then((res) => {
        if (res.data.succeed) {
          handleUpdateSucceed();
        }
      });
  };

  //VIEW BRANCH:

  //VIEW MODAL:
  const [viewModal, setViewModal] = useState(false);
  const showView = () => setViewModal(true);
  const hideView = () => setViewModal(false);

  const [branchEmployees, setBranchEmployees] = useState([]);
  const [theBranchName, setTheBranchName] = useState("");
  const fetchBranchEmployees = (branchId) => {
    axios
      .get(`${BASE_URL}/branch/users/${branchId}`)
      .then((res) => {
        console.log("Branch users: ", res.data.employees);
        setTheBranchName(res.data.branch_name);
        setBranchEmployees(res.data.employees);
      })
      .catch((e) => console.error(e));
  };

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  // Page Function
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  // Filtering Function to Limit Display at the Table
  const filteredBranches = branches
    .filter((branch) => {
      const matchesSelectedBranch =
        !selectedBranch || branch.branch_name === selectedBranch;
      const matchesSearchQuery =
        (branch.branch_name &&
          branch.branch_name
            .toLowerCase()
            .includes(searchQuery.toLowerCase())) ||
        (branch.email &&
          branch.email.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesSelectedBranch && matchesSearchQuery;
    })
    .slice(0, 100); // Limit to the first 5 items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBranches = filteredBranches.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const numberOfEntries = branches.length;

  // Select Branches
  const handleSelectChange = (e) => {
    setSelectedBranch(e.target.value);
  };

  // Clear Select Filter
  //   const filteredEntries = filteredBranches.length;

  const handleClearFilters = () => {
    setSelectedBranch("");
  };

  // Search Branches
  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Clear Search Filter
  const selectedFilterClear = () => {
    setSearchQuery("");
  };

  useEffect(() => {
    fetchData();
  }, [isFetched]);

  const handleKeyPress = (e) => {
    // Prevent "e" and other non-numeric characters
    if (e.key === "e" || isNaN(e.key)) {
      e.preventDefault();
    }
  };

  //new
  useEffect(() => {
    // Function to fetch products
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost/api/api/products");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []); // Empty dependency array means this effect runs once after the initial render

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      <div className="branch module-content">
        <div className="branch-header">
          <div className="branch-title">BRANCH</div>
          <div className="add-branch">
            <button onClick={showAdd}>+ Add New Branch</button>
          </div>
        </div>
        <div className="branch-filter">
          <div className="select-branch">
            <label htmlFor="">Branch</label>
            <select
              name="branchSelect"
              id="branchSelect"
              value={selectedBranch}
              onChange={handleSelectChange}>
              <option value="">Select Branch</option>
              {branches.map((branch, index) => (
                <option key={index} value={branch.branch_name}>
                  {branch.branch_name}
                </option>
              ))}
            </select>
          </div>
          {/* <button
            type="button"
            className="filter"
            onClick={handleApplyFilter}>
            Apply Filter
          </button> */}
          <button type="button" className="clear" onClick={handleClearFilters}>
            Clear Filters
          </button>
        </div>
        <div className="branch-search">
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
              <MagnifyingGlass size={30} set="light" />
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
        <div className="branch-table">
          <table>
            <thead>
              <tr>
                <td className="name">BRANCH NAME</td>
                <td className="address">BRANCH ADDRESS</td>
                <td className="zipcode">ZIPCODE</td>
                <td className="email">EMAIL</td>
                <td className="telephone">TELEPHONE</td>
                <td className="designation">DESIGNATION</td>
                <td className="action">ACTION</td>
              </tr>
            </thead>
            <tbody>
              {currentBranches.map((branch, index) => (
                <tr key={index}>
                  <td className="name">{branch.branch_name}</td>
                  <td className="address">{branch.branch_address}</td>
                  <td className="zipcode">{branch.zip_code}</td>
                  <td className="email">{branch.email}</td>
                  <td className="telephone">{branch.telephone_no}</td>
                  <td className="designation">{branch.designation || 0}</td>
                  <td className="action">
                    <div className="view">
                      <button
                        variant="primary"
                        onClick={() => {
                          fetchBranchEmployees(branch.branchId);
                          showView();
                        }}>
                        <Eye />
                      </button>
                    </div>
                    <div className="edit">
                      <button
                        variant="success"
                        onClick={() => {
                          fetchCurrentBranch(branch.branchId);
                          openUpdateModal();
                        }}>
                        <NotePencil />
                      </button>
                    </div>
                    <div className="delete">
                      <button
                        variant="danger"
                        onClick={() => {
                          handleDelete(branch.branchId);
                        }}>
                        <Trash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="branch-pagination">
          <div className="show">
            Showing {currentBranches.length} out of {numberOfEntries} Entries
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
                Math.ceil(filteredBranches.length / itemsPerPage)
              }>
              Next
            </button>
          </div>
        </div>
        <div>
          <h1>Products List</h1>
          <ul>
            {products.map((product) => (
              <li key={product.id}>
                {product.name} | {product.price}{" "}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Add Modal */}
      <Modal show={addShow} onHide={hideAdd} backdrop="static" keyboard={true}>
        <Modal.Header closeButton>
          <Modal.Title>Add Branch</Modal.Title>
        </Modal.Header>
        {/* <form onSubmit={submitAddForm}> */}
        <Modal.Body>
          <div className="p-3">
            <Row className="mb-3">
              <Col>
                <div className="from-group">
                  <label htmlFor="">Branch Name</label>
                  <br />
                  <input
                    type="text"
                    name=""
                    id=""
                    className="form-control"
                    value={BranchName}
                    required
                    onChange={(e) => {
                      setBranchName(e.target.value);
                    }}
                  />
                </div>
              </Col>
              <Col>
                <div className="from-group">
                  <label htmlFor="">Branch Address</label>
                  <br />
                  <input
                    type="text"
                    name=""
                    id=""
                    className="form-control"
                    value={BranchAddress}
                    onChange={(e) => {
                      setBranchAddress(e.target.value);
                    }}
                    required
                  />
                </div>
              </Col>
            </Row>
            <Row>
              <Col>
                <div className="from-group">
                  <label htmlFor="">Zip Code:</label>
                  <br />
                  <input
                    type="number"
                    name=""
                    id="mnumber"
                    value={Zipcode}
                    className="form-control"
                    onKeyPress={handleKeyPress}
                    required
                    // value={Zipcode}
                    onChange={(e) => {
                      setZipcode(e.target.value);
                    }}
                  />
                </div>
              </Col>
              <Col>
                <div className="from-group">
                  <label htmlFor="">Email: </label>
                  <br />
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="form-control"
                    required
                    value={Email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                    }}
                    pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}"
                  />
                </div>
              </Col>
            </Row>
            <Row className="mt-3">
              <Col>
                <div className="form-group">
                  <label htmlFor="">Telephone</label>
                  <br />
                  <input
                    type="number"
                    name=""
                    id=""
                    className="form-control"
                    required
                    onKeyPress={handleKeyPress}
                    value={Tel}
                    onChange={(e) => {
                      setTel(e.target.value);
                    }}
                  />
                </div>
              </Col>
            </Row>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn" variant="secondary" onClick={hideAdd}>
            Close
          </button>
          <button
            className="btn btn-primary"
            type="submit"
            onClick={submitAddForm}
            variant="primary">
            Add
          </button>
        </Modal.Footer>
        {/* </form> */}
      </Modal>

      {/* Update Modal */}
      <Modal
        show={updateModal}
        onHide={closeUpdateModal}
        backdrop="static"
        keyboard={true}>
        <Modal.Header closeButton>
          <Modal.Title>Edit</Modal.Title>
        </Modal.Header>
        {/* type='submit' */}
        {/* onSubmit={} */}
        {/* <form > */}
        <Modal.Body>
          <div className="p-3">
            <Row className="mb-3">
              <Col>
                <div className="from-group">
                  <label htmlFor="">Branch Name</label>
                  <br />
                  <input
                    type="text"
                    name=""
                    id=""
                    className="form-control"
                    placeholder={
                      newBranchName ||
                      (currentBranch && currentBranch?.branch_name)
                    }
                    onChange={(e) => {
                      setNewBranchName(e.target.value);
                    }}
                    required
                  />
                </div>
              </Col>
              <Col>
                <div className="from-group">
                  <label htmlFor="">Branch Address</label>
                  <br />
                  <input
                    type="text"
                    name=""
                    id=""
                    className="form-control"
                    placeholder={
                      newBranchAddress ||
                      (currentBranch && currentBranch?.branch_address)
                    }
                    onChange={(e) => {
                      setNewBranchAddress(e.target.value);
                    }}
                    required
                  />
                </div>
              </Col>
            </Row>
            <Row>
              <Col>
                <div className="from-group">
                  <label htmlFor="">Zip Code:</label>
                  <br />
                  <input
                    type="number"
                    name=""
                    id=""
                    className="form-control"
                    onKeyPress={handleKeyPress}
                    placeholder={
                      newZipCode || (currentBranch && currentBranch?.zip_code)
                    }
                    onChange={(e) => {
                      setNewZipCode(e.target.value);
                    }}
                    required
                  />
                </div>
              </Col>
              <Col>
                <div className="from-group">
                  <label htmlFor="">Email: </label>
                  <br />
                  <input
                    type="email"
                    name=""
                    id=""
                    className="form-control"
                    placeholder={
                      newEmail || (currentBranch && currentBranch?.email)
                    }
                    onChange={(e) => {
                      setNewEmail(e.target.value);
                    }}
                    required
                  />
                </div>
              </Col>
            </Row>
            <Row className="mt-3">
              <Col>
                <div className="form-group">
                  <label htmlFor="">Telephone</label>
                  <br />
                  <input
                    type="number"
                    name=""
                    id=""
                    className="form-control"
                    placeholder={
                      newTel || (currentBranch && currentBranch?.telephone_no)
                    }
                    onKeyPress={handleKeyPress}
                    onChange={(e) => {
                      setNewTel(e.target.value);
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
              editBranch(currentBranch.branchId);
            }}
            variant="primary">
            Update
          </button>
        </Modal.Footer>
      </Modal>

      {/* Branch Employee Modal */}
      <Modal
        show={viewModal}
        onHide={hideView}
        backdrop="static"
        keyboard={true}
        size="xl"

        // fullscreen= {true}
      >
        <div className=" ">
          <Modal.Header closeButton>
            <Modal.Title>View Branch</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="table-responsive view-table">
              <table className="w-100">
                <thead className="">
                  <tr>
                    <th className="p-3">BRANCH</th>
                    <th className="p-3">Name</th>
                  </tr>
                </thead>
                <tbody className="">
                  {branchEmployees?.length === 0 ||
                  branchEmployees === undefined ? (
                    <tr>
                      <td colSpan={2} className="p-3 border-bottom text-center">
                        No Employees Available on this Branch
                      </td>
                    </tr>
                  ) : (
                    branchEmployees.map((view, index) => (
                      <tr key={index}>
                        <td className="p-3 border-bottom">{theBranchName}</td>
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
            <button variant="secondary" className="btn" onClick={hideView}>
              Close
            </button>
          </Modal.Footer>
        </div>
      </Modal>
    </>
  );
};

export default Branch;
