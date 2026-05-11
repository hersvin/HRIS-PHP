import React from "react";
import "../../style/add.css";
import { X } from "@phosphor-icons/react";

const ViewPositions = ({ toggleModal }) => {
  return (
    <>
      <div className="modal-container">
        <div className="modal-content">
          <div className="modal-head">
            <h2>View Position</h2>
            <button onClick={toggleModal}>
              <X />
            </button>
          </div>

          <div className="button">
            <button
              className="close"
              onClick={toggleModal}>
              Close
            </button>
            {/* <button
              className="add"
              type="submit"
              //   onClick={View Posiion}
            >
              Add
            </button> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewPositions;
