import React from "react";

const UpdatePositions = ({ toggleModal, posId, isShow }) => {
  return (
    <>
      <div className={`modal`}>
        <div className="modal-content">
          <h2>Update Position</h2>
          <button onClick={toggleModal}>Close</button>
        </div>
      </div>
    </>
  );
};

export default UpdatePositions;
