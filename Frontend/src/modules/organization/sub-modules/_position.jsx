import React, { useEffect, useState } from "react";
import "../styles/position.css";
import axios from "axios";
import {
  MagnifyingGlass,
  Sliders,
  Eye,
  NotePencil,
  Trash,
} from "@phosphor-icons/react";

import AddNewPositions from "./modal/position-modal/add-modal";
import ViewPositions from "./modal/position-modal/view-modal";
import UpdatePositions from "./modal/position-modal/update-modal";
import BASE_URL from "../../../link";

const Position = () => {

  //Fetch position data
  const [positionData, setPositionData] = useState([])
  const fetchPosition = () => {
      axios.get(`${BASE_URL}/position/`).then((res) => {
        if(res.status === 200){
            setPositionData(res.data.position)
        }
        else{
          return
        }
      }).catch((e) => {
        console.error(e)
        return
      })
  }



  // console.log(positionData)




  // Add your state variables for table data, search, select filter, and pagination here
  //   const [positionData, setPositionData] = useState([]); //ADD POSITION
  //   const [searchText, setSearchText] = useState(""); //SEARCH FILTER
  //   const [selectedFilter, setSelectedFilter] = useState(""); //SELECT FILTER
  //   const [currentPage, setCurrentPage] = useState(1); // CURRENT PAGE STATE
  //   const [itemsPerPage, setItemsPerPage] = useState(10); // ITEMS PER PAGE

  // MODAL STATE
  const [addModal, setAddModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);


  // Add your event handlers for modals here
  const toggleAddModal = () => {
    setAddModal(!addModal);
  };

  const toggleViewModal = () => {
    console.log("view modal");
    setViewModal(!viewModal);
  };

  const toggleUpdateModal = () => {
    setUpdateModal(!updateModal);
  };

  useEffect(() => {
    return () => fetchPosition()
  }, [addModal])


  return (
    <>
      <div className="position">
        <div className="position-header">
          <div className="position-title">POSITION</div>
          <div className="add-position">
            <button
              type="submit"
              onClick={toggleAddModal}>
              + Add New Position
            </button>
          </div>
        </div>
        <div className="position-filter">
          <div className="select-position">
            <label htmlFor="">Position</label>
            <select
              name="branchSelect"
              id="branchSelect">
              <option value="">Select Position</option>
            </select>
          </div>
          <button
            type="button"
            className="filter">
            Apply Filter
          </button>
          <button
            type="button"
            className="clear">
            Clear Filters
          </button>
        </div>
        <div className="position-search">
          <div className="table-page">
            <label htmlFor="">Show</label>
            <input
              className="show"
              type="number"
              placeholder="0"
            />
          </div>
          <div className="search">
            <div className="search-people">
              <MagnifyingGlass size={30} />
            </div>
            <input
              type="text"
              placeholder="Search"
            />
            <div className="search-settings">
              <Sliders size={30} />
            </div>
          </div>
        </div>
        <div className="position-table">
          <table>
            <thead>
              <tr>
                <td>POSITION</td>
                <td>TOTAL EMPLOYEE</td>
                <td>ACTION</td>
              </tr>
            </thead>
            <tbody>
              {positionData.map((pos, index) => (
                <tr key={index}>
                  <td className="name">{pos.col_positionName}</td>
                  <td className="">{pos.designation}</td>
                  <td className="action">
                    <button
                      className="view"
                      onClick={toggleViewModal}>
                      <Eye />
                    </button>
                    <button
                      className="edit"
                      onClick={toggleUpdateModal}>
                      <NotePencil />
                    </button>
                    <div className="delete">
                      <Trash />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="position-pagination">
          <div className="show">Showing out of Entries</div>
          <div className="page">
            <button
              className="prev"
              type="submit">
              Previous
            </button>
            <button
              className="number-page"
              type="submit">
              1
            </button>
            <button
              className="next"
              type="submit">
              Next
            </button>
          </div>
        </div>
      </div>
      {addModal && <AddNewPositions toggleModal={toggleAddModal} />}
      {viewModal && <ViewPositions toggleModal={toggleViewModal} />}
      {updateModal && <UpdatePositions toggleModal={toggleUpdateModal} />}
    </>
  );
};

export default Position;
