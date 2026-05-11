import React, { useEffect, useState } from "react";
import "../styles/classification.css";
import {
  MagnifyingGlass,
  Sliders,
  Eye,
  NotePencil,
  Trash,
  X,
} from "@phosphor-icons/react";

// import AddNewClassifications from "./modal/classification-modal/add-classification";
// import ViewClassification from "./modal/classification-modal/view-classification";
// import UpdateClassification from "./modal/classification-modal/update-classification";
import axios from "axios";
import BASE_URL from "../../../link";
// import UpdateClassifications from "./modal/classification-modal/update-classification";
import {
  AddClassification,
  ViewClassification,
  UpdateClassification,
} from "./modal/classification-modal/modals";

const Classification = () => {
  //add modal
  const [addModal, setAddModal] = useState();
  const addClassification = () => {
    setAddModal(true);
  };
  const disableClassification = () => {
    setAddModal(false);
  };

  // view modal
  const [viewModal, setViewModal] = useState();
  const viewClassification = () => {
    setViewModal(true);
  };
  const disableView = () => {
    setViewModal(false);
  };

  // update modal
  const [cl_id, setCl_id] = useState();
  const [updateModal, setUpdateModal] = useState();
  const updateClassification = (colId) => {
    console.log("id: ", colId);
    setCl_id(colId);
    setUpdateModal(true);
  };
  const disableUpdate = () => {
    setUpdateModal(false);
  };

  const [classification, setClassification] = useState();

  const fectchClassification = () => {
    axios
      .get(`${BASE_URL}/classification`)
      .then((res) => {
        const data = res.data.classification;
        // console.log("data: ",data)
        if (data) {
          setClassification(data);
        } else {
          console.log("no data");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  useEffect(() => {
    return () => fectchClassification();
  }, []);
  console.log(classification);
  //search
  const [selectedClassification, setSelectedClassification] = useState();
  const [searchQuery, setSearchQuery] = useState();
  const handleClearFilters = () => {
    setSelectedClassification("");
    setSearchQuery("");
  };
  const selectedFilterClear = () => {
    setSearchQuery("");
  };
  useEffect(() => {
    return () => selectedFilterClear();
  }, [setSearchQuery]);

  const handleSelectChange = (e) => {
    setSelectedClassification(e.target.value);
  };

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  console.log("cl", classification);

  const filteredClassification = classification
    ?.filter((classif) => {
      const matchSelectedClassification =
        !selectedClassification ||
        classif.col_classificationName === selectedClassification;
      const matchesSearchQuery =
        classif.col_classificationName &&
        classif.col_classificationName
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      return matchSelectedClassification && matchesSearchQuery;
    })
    .slice(0, 100); // Limit to the first 5 items
  //   console.log("filtered ", filteredClassification);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentClassification = filteredClassification?.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  //   console.log("current: ", currentClassification);
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };
  const numberOfEntries = classification?.length;
  return (
    <>
      <div className="classification">
        <div className="classification-header">
          <div className="classification-title">CLASSIFICATION</div>
          <div className="add-classification">
            <button
              type="submit"
              onClick={addClassification}>
              + Add New Classification
            </button>
          </div>
        </div>
        <div className="classification-filter">
          <div className="select-classification">
            <label htmlFor="">Department</label>
            <select
              name="classificationSelect"
              id="classificationSelect"
              value={selectedClassification}
              onChange={handleSelectChange}>
              <option value="">Select Classification</option>
              {classification?.map((classif, index) => (
                <option
                  key={index}
                  value={classif.companycode_name}>
                  {classif.companycode_name}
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
        <div className="classification-search">
          <div className="table-page">
            <label htmlFor="">Show</label>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(parseInt(e.target.value));
                setCurrentPage(1);
              }}>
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
              <button className="">
                <Sliders size={30} />
              </button>
            </div>
          </div>
        </div>
        <div className="classification-table">
          <table>
            <thead>
              <tr>
                <td>EMPLOYMENT CLASSIFICATION</td>
                <td>DESIGNATION</td>
                <td>ACTION</td>
              </tr>
            </thead>
            <tbody>
              {currentClassification?.map((clas, index) => (
                <tr key={`row-${index}`}>
                  <td className="name">{clas.col_classificationName}</td>
                  <td className="designation">{clas.designation}</td>
                  <td className="action">
                    <div className="view">
                      {/* View Branch Employees */}
                      <button
                        onClick={() => {
                          //   fetchBranchEmployees(branch.branchId);
                          // showView();
                          viewClassification();
                        }}>
                        <Eye />
                      </button>
                    </div>
                    <div className="edit">
                      {/* Update Branch */}
                      <button
                        onClick={() => {
                          // fetchCurrentBranch(branch.branchId);
                          // openUpdateModal();
                          // console.log(clas.col_id)
                          // setCl_id(clas.col_id)
                          // console.log(cl_id);
                          updateClassification(clas.col_id);
                        }}>
                        <NotePencil />
                      </button>
                    </div>
                    <div className="delete">
                      {/* Delete Branch */}
                      <button
                        onClick={() => {
                          // console.log(branch.branchId);
                          // handleDelete(branch.branchId);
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
        <div className="classification-pagination">
          <div className="show">
            Showing {currentClassification?.length} out of {numberOfEntries}{" "}
            Entries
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
                Math.ceil(filteredClassification?.length / itemsPerPage)
              }>
              Next
            </button>
          </div>
        </div>
      </div>
      {/* {addModal && <AddNewClassification toggleModal={addClassification} />}
      {viewModal && <ViewClassification toggleModal={viewClassification} />}
      {updateModal && (
        <UpdateClassification toggleModal={updateClassification} />
      )} */}
      <AddClassification
        isShow={addModal}
        modalToggle={disableClassification}
      />
      <UpdateClassification
        isShow={updateModal}
        modalToggle={disableUpdate}
        colId={cl_id}
      />
      <ViewClassification
        isShow={viewModal}
        modalToggle={disableView}
      />
    </>
  );
};

export default Classification;
