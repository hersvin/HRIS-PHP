import React from "react";

const UpdateCompanyCode = ({ toggleModal }) => {
  return (
    <>
      <div className="modal">
        <div className="modal-content">
          <h2>Update Company Code</h2>
          <button onClick={toggleModal}>Close</button>
        </div>
      </div>
    </>
  );
};

export default UpdateCompanyCode;
