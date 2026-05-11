import axios from "axios";
import React, { useEffect } from "react";
import BASE_URL from "../../../../../link";

const ViewClassifications = ({ toggleModal, classificationId }) => {
  useEffect(() => {
    return () => {
      axios.get(`${BASE_URL}/classfification/users/${classificationId}`).then((res) => {
        console.log(res)
      }).catch((err) => {
        console.error(err);
      });
    }
  });

const ViewClassifications = ({ toggleModal }) => {
  return (
    <>
      <div className="modal">
        <div className="modal-content">
          <h2>View Classification</h2>
          {/* Your form and input fields go here */}
          <button onClick={toggleModal}>Close</button>
        </div>
      </div>
    </>
  );
};

export default ViewClassifications;
