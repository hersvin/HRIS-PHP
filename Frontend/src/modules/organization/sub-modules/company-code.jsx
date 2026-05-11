import React, { useState, useEffect } from "react";
import "../styles/company-code.css";
import {
  X,
  MagnifyingGlass,
  Sliders,
  Eye,
  NotePencil,
  Trash,
} from "@phosphor-icons/react";

import axios from "axios";
import BASE_URL from "../../../link";

import {
  AddCompanyCode,
  //   DeleteCompanyCode,
  UpdateCompanyCode,
  ViewCompanyCode,
} from "./modal/company-code-modal/modals";
import swal from "sweetalert";

const CompanyCode = () => {
  const [comCode, setComCode] = useState(0);
  //Fetch position data
  const [companycode, setCompanyCode] = useState([]);
  const fetchCompanyCode = () => {
    axios
      .get(`${BASE_URL}/companycodes`)
      .then((res) => {
        // console.log(res);
        if (res.status === 200) {
          setCompanyCode(res.data.companycode);
        } else {
          return;
        }
      })
      .catch((e) => {
        console.error(e);
        return;
      });
  };

  useEffect(() => {
    return () => fetchCompanyCode();
  }, []);

  //add modal
  const [addModal, setAddModal] = useState();
  const addCompanyCode = () => {
    setAddModal(!addModal);
  };

  // view modal
  const [viewModal, setViewModal] = useState();
  const [companyEmployee, setCompanyEmployee] = useState([]);
  const viewCompanyCode = (companyCodeEmployee, companyCode) => {
    setViewModal(true);
    setComCode(companyCode);
    setCompanyEmployee(companyCodeEmployee);
  };
  const closeView = () => setViewModal(false);

  // update modal
  const [updateModal, setUpdateModal] = useState(false);

  const updateCompanyCode = (companyCode) => {
    setComCode(companyCode);
    setUpdateModal(true);
  };
  const disableUpdate = () => {
    setUpdateModal(false);
  };

  //delete:
  const deletePrompt = (id) => {
    swal({
      text: "Are you sure you want to delete this company code?",
      buttons: ["No", "Yes"],
    }).then((value) => {
      if (value) {
        console.log("value: ", value);
        deleteCompanyCode(id);
      }
      swal({
        text: "Company Code deleting Cancelled",
      });
    });
  };

  const deleteCompanyCode = (id) => {
    axios
      .delete(`${BASE_URL}/companycodes/delete/${id}`)
      .then((res) => {
        if (res.status === 200) {
          swal({
            title: "Success!",
            text: "Company Code Deleted...",
            icon: "succcess",
          });
        }
      })
      .catch((err) => {
        console.error(err);
        swal({
          text: "Company Code deleting failed",
          icon: "error",
        });
      });
  };

  //search
  const [selectedCompanyCode, setSelectedCompanyCode] = useState();
  const [searchQuery, setSearchQuery] = useState();

  const handleClearFilters = () => {
    setSelectedCompanyCode("");
    // setSearchQuery("");
  };
  const selectedFilterClear = () => {
    setSearchQuery("");
  };
  useEffect(() => {
    return () => selectedFilterClear();
  }, [setSearchQuery]);

  const handleSelectChange = (e) => {
    setSelectedCompanyCode(e.target.value);
  };

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const filteredCompanyCode = companycode
    .filter((CompCode) => {
      const matchSelecteCompanyCode =
        !selectedCompanyCode ||
        CompCode.companycode_name === selectedCompanyCode;
      const matchesSearchQuery =
        CompCode.companycode_name &&
        CompCode.companycode_name.toLowerCase().includes(searchQuery);

      return matchSelecteCompanyCode && matchesSearchQuery;
    })
    .slice(0, 100); // Limit to the first 5 items

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCompanyCode = filteredCompanyCode.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const numberOfEntries = companycode.length;

  return (
    <>
      <div className="company-code">
        <div className="company-code-header">
          <div className="company-code-title">COMPANY CODE</div>
          <div className="add-company-code">
            <button
              type="submit"
              onClick={addCompanyCode}>
              + Add Company Code
            </button>
          </div>
        </div>
        <div className="company-code-filter">
          <div className="select-company-code">
            <label htmlFor="">Company Code</label>
            <select
              name="companyCodeSelect"
              id="companyCodeSelect"
              value={selectedCompanyCode}
              onChange={handleSelectChange}>
              <option value="">Select Company Code</option>
              {companycode.map((cc, index) => (
                <option
                  key={index}
                  value={cc.companycode_name}>
                  {cc.companycode_name}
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
            type="submit"
            className="clear"
            onClick={handleClearFilters}>
            Clear Filters
          </button>
        </div>
        <div className="company-code-search">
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
            <div className="clear-search">
              <div className="search-people">
                <MagnifyingGlass size={30} />
              </div>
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
              <button className="">
                <Sliders size={30} />
              </button>
            </div>
          </div>
        </div>
        <div className="company-code-table">
          <table>
            <thead>
              <tr>
                <td>COMPANY CODE</td>
                <td>TOTAL EMPLOYEE</td>
                <td>ACTION</td>
              </tr>
            </thead>
            <tbody>
              {currentCompanyCode.map((cc, index) => (
                <tr key={`row-${index}`}>
                  <td className="name">{cc.companycode_name}</td>
                  <td className="totalEmp">{cc.designation}</td>
                  <td className="action">
                    <div className="view">
                      {/* View Branch */}

                      <button
                        onClick={() => {
                          viewCompanyCode(cc.employees, cc.companycode_id);
                        }}>
                        <Eye />
                      </button>
                    </div>
                    <div className="edit">
                      {/* Update Branch */}
                      <button
                        onClick={() => {
                          updateCompanyCode(cc.companycode_name);
                        }}>
                        <NotePencil />
                      </button>
                    </div>
                    <div className="delete">
                      {/* Delete Branch */}
                      <button
                        onClick={() => {
                          deletePrompt(cc.companycode_id);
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
        <div className="company-code-pagination">
          <div className="show">
            Showing {currentCompanyCode.length} out of {numberOfEntries} Entries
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
                Math.ceil(filteredCompanyCode.length / itemsPerPage)
              }>
              Next
            </button>
          </div>
        </div>
      </div>
      {/* {addModal && <AddNewCompanyCode toggleModal={addCompanyCode} />}
      {viewModal && <ViewCompanyCode toggleModal={viewCompanyCode} />}
      {updateModal && <UpdateCompanyCode toggleModal={updateCompanyCode} />} */}

      <AddCompanyCode
        isShow={addModal}
        modalToggle={addCompanyCode}
      />
      <UpdateCompanyCode
        isShow={updateModal}
        modalToggle={disableUpdate}
        comCode={comCode}
      />
      {/* <DeleteCompanyCode isShow={} /> */}
      <ViewCompanyCode
        isShow={viewModal}
        modalToggle={closeView}
        data={companyEmployee}
        code={comCode}
      />
    </>
  );
};

export default CompanyCode;
