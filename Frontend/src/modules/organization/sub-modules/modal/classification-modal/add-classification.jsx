import React, { useState, useEffect } from "react";
import "../../style/add.css";
import { X } from "@phosphor-icons/react";
import BASE_URL from "../../../../../link";
import axios from "axios";
import swal from "sweetalert";

const AddNewClassifications = ({ toggleModal }) => {
  const [classfificationName, setClassificationName] = useState();
  const addClassification = () => {
    axios
      .post(`${BASE_URL}/classification/add`, {
        classification: classfificationName,
      })
      .then((res) => {
        console.log(res);
        if (res.status === 200) {
          AddSuccess();
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };
  const AddSuccess = () => {
    swal({
      title: "Adding Success!",
      text: "Adding branch success!",
      icon: "success",
      button: "Ok",
    }).then(() => {
      toggleModal();
    });
  };

  useEffect(() => {
    return () => setClassificationName("");
  }, [toggleModal]);

  return (
    <>
      <div className="modal-container">
        <div className="modal-content">
          <div className="modal-head">
            <h2>NEW CLASSIFICATION</h2>
            <button onClick={toggleModal}>
              <X />
            </button>
          </div>
          <form>
            <label htmlFor="positionName">Classification Name:</label>
            <input
              type="text"
              id="positionName"
              value={classfificationName}
              onChange={(e) => setClassificationName(e.target.value)}
            />
            {/* <button
              type="submit"
              onClick={addClassification}>
              Add Classification
            </button> */}
          </form>
          <div className="button">
            <button
              className="close"
              onClick={toggleModal}>
              Close
            </button>
            <button
              className="add"
              type="submit"
              onClick={addClassification}>
              Add
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddNewClassifications;
