import axios from "axios";
import React, { useState } from "react";
import BASE_URL from "../../../../../link";

const UpdateClassifications = ({ toggleModal, classID }) => {

  const [newName, setNewName] = useState();
  const updateClassification = () => {
    axios.post(`${BASE_URL}/classification/update/${classID}`, {
      newClassificationName : newName
    }).then((message) => {
      console.log(message);
    }).catch((err) => {
      console.error(err);
    })
  }

const UpdateClassifications = ({ toggleModal }) => {
  return (
    <>
      <div className="modal">
        <div className="modal-content">
          <h2>Update Classification</h2>
          <button onClick={toggleModal}>Close</button>
        </div>
      </div>
    </>
  );
};

export default UpdateClassifications;
