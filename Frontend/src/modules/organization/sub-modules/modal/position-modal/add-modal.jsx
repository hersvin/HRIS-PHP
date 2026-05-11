import React from "react";
import "../../style/add.css";
import { X } from "@phosphor-icons/react";
import { useState, useEffect } from "react";
import axios from "axios";
import BASE_URL from "../../../../../link";
import swal from "sweetalert";

const AddNewPositions = ({ toggleModal }) => {
  const [positionField, setPositionField] = useState("");

  const addPosition = () => {
    axios
      .post(`${BASE_URL}/position/add`, {
        positionName: positionField,
      })
      .then((res) => {
        if (res.status === 200) {
          AddSuccess();
        }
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
    return () => setPositionField("");
  }, [toggleModal]);

  return (
    <>
      <div className="modal-container">
        <div className="modal-content">
          <div className="modal-head">
            <h2>NEW POSITION</h2>
            <button onClick={toggleModal}>
              <X />
            </button>
          </div>
          <form>
            <label htmlFor="positionName">Position</label>
            <input
              type="text"
              id="positionName"
              placeholder="Enter Position"
              value={positionField}
              onChange={(e) => setPositionField(e.target.value)}
            />
          </form>
          <div className="button">
            <button
              className="close"
              onClick={toggleModal}>
              Close
            </button>
            <button
              className="add"
<<<<<<< HEAD
              type="submit"
              onClick={addPosition}>
=======
              type="submit">
>>>>>>> origin/Marjon
              Add
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddNewPositions;
