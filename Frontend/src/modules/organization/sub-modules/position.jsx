import React, { useEffect, useState } from "react";
import "../styles/position.css";
import axios from "axios";
import {
  MagnifyingGlass,
  Sliders,
  Eye,
  NotePencil,
  Trash,
  X,
} from "@phosphor-icons/react";
import swal from "sweetalert";

// import AddNewPositions from "./modal/position-modal/add-modal";
// import ViewPositions from "./modal/position-modal/view-modal";
// import UpdatePositions from "./modal/position-modal/update-modal";
import {
  ViewPositions,
  AddPositions,
  UpdatePositions,
  //   DeletePositions,
} from "./modal/position-modal/modals";
import BASE_URL from "../../../link";

const Position = () => {
  //Fetch position data
  const [positionData, setPositionData] = useState([]);
  const fetchPosition = () => {
    axios
      .get(`${BASE_URL}/position`)
      .then((res) => {
        if (res.status === 200) {
          setPositionData(res.data.position);
        } else {
          return;
        }
      })
      .catch((e) => {
        console.error(e);
        return;
      });
  };

  // MODAL STATE
  const [addModal, setAddModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);

  // Add your event handlers for modals here
  const toggleAddModal = () => {
    setAddModal(!addModal);
  };

  const toggleViewModal = () => {
    setViewModal(!viewModal);
  };

  const toggleUpdateModal = () => {
    setUpdateModal(!updateModal);
  };

  //search
  const [selectedPosition, setSelectedPosition] = useState();
  const [searchQuery, setSearchQuery] = useState();

  const handleClearFilters = () => {
    setSelectedPosition("");
  };
  const selectedFilterClear = () => {
    setSearchQuery("");
  };
  useEffect(() => {
    return () => selectedFilterClear();
  }, []);
  const handleSelectChange = (e) => {
    setSelectedPosition(e.target.value);
  };

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const [targetPosId, setTargetPosId] = useState(0);

  const deletePosition = (deleteId) => {
    const url = `${BASE_URL}/position/delete/${deleteId}`;
    axios
      .delete(url)
      .then((res) => {
        if (res.status === 200) {
          swal({
            text: "Position deleted sucessfully",
            icon: "success",
          });
        } else {
          swal({
            text: "Position deleted failed",
            icon: "error",
          });
        }
      })
      .catch((e) => {
        console.error(e);
        swal({
          text: "Something went wrong...",
          icon: "error",
        });
      });
  };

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
        // swal("File has been deleted.", {
        //   icon: "success",
        // });
        // Here, you can add the logic to delete the file or perform other actions.
        // console.log("wews: ", deleteId) // deleteId is 0
        // window.location.reload()
        deletePosition(deleteId);
      } else {
        swal("Your file is safe.");
      }
    });
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const filteredPositions = positionData
    .filter((pos) => {
      const matchSelectedPosition =
        !selectedPosition || pos.col_positionName === selectedPosition;
    const matchesSearchQuery =
      pos.col_positionName &&
      pos.col_positionName.toLowerCase().includes(searchQuery.toLowerCase());


      return matchSelectedPosition && matchesSearchQuery;
    })
    .slice(0, 100); // Limit to the first 5 items

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentPosition = filteredPositions.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const numberOfEntries = positionData.length;

  useEffect(() => {
    return () => fetchPosition();
  }, []);

  console.log(positionData);
  console.log(filteredPositions);
  console.log(currentPosition);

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
              name="positionSelect"
              id="positionSelect"
              value={selectedPosition}
              onChange={handleSelectChange}>
              <option value="">Select Position</option>
              {positionData.map((pos, index) => (
                <option
                  key={index}
                  value={pos.col_positionName}>
                  {pos.col_positionName}
                </option>
              ))}
            </select>
          </div>
          {/* <button
            type="button"
            className="filter"
            onClick={fetchPosition} // Trigger fetch with filters
          >
            Apply Filter
          </button> */}
          <button
            type="submit"
            className="clear"
            onClick={handleClearFilters}>
            Clear Filters
          </button>
        </div>
        <div className="position-search">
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
              {currentPosition.length > 0 ? (
                currentPosition.map((pos, index) => (
                  <tr key={index}>
                    <td className="name">{pos.col_positionName}</td>
                    <td>{pos.designation}</td>
                    <td className="action">
                      <button
                        className="view"
                        onClick={() => {
                          //   fetchBranchEmployees(branch.branchId);
                          toggleViewModal();
                        }}>
                        <Eye />
                      </button>
                      <button
                        className="edit"
                        onClick={() => {
                          //   fetchBranchEmployees(branch.branchId);
                          toggleUpdateModal();
                          // console.log(pos.col_id)
                          setTargetPosId(pos.col_id);
                          // console.log(targetPosId)
                        }}>
                        <NotePencil />
                      </button>
                      <button
                        className="delete"
                        onClick={() => {
                          // setTargetPosId(pos.col_id)
                          handleDelete(pos.col_id);
                        }}>
                        <Trash />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <p>No Data</p>
              )}
            </tbody>
          </table>
        </div>
        <div className="position-pagination">
          <div className="show">
            Showing {currentPosition.length} out of {numberOfEntries} Entries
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
                Math.ceil(filteredPositions.length / itemsPerPage)
              }>
              Next
            </button>
          </div>
        </div>
      </div>
      {/* {addModal && <AddNewPositions toggleModal={toggleAddModal} />} */}
      {/* {viewModal && <ViewPositions toggleModal={toggleViewModal} />} */}
      {/* {updateModal && <UpdatePositions toggleModal={toggleUpdateModal} />} */}

      <ViewPositions
        isShow={viewModal}
        modalToggle={toggleViewModal}
      />
      <UpdatePositions
        isShow={updateModal}
        modalToggle={toggleUpdateModal}
        posId={targetPosId}
      />
      <AddPositions
        isShow={addModal}
        modalToggle={toggleAddModal}
      />
      {/* <DeletePositions isShow={} modalToggle={}/> */}
    </>
  );
};

export default Position;
