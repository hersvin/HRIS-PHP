import React, { useState, useEffect } from "react";
import "../../style/add.css";
import { X } from "@phosphor-icons/react";

import axios from "axios";
import BASE_URL from "../../../../../link";
import swal from "sweetalert";
const AddNewClassifications = ({ toggleModal }) => {
  const [companyCode, setCompanyCode] = useState("");

  const addCompanyCode = () => {
    axios
      .post(`${BASE_URL}/companycodes/add`, {
        companyCodeName: companyCode,
      })
      .then((res) => {
        if (res.status === 200) {
          AddSuccess();
        }
      })
      .catch((e) => {
        console.error(e);
        swal({
          title: "Company Code Already Exists",
          text: "Please add another company code",
          icon: "warning",
          button: "OK",
        });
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
    return () => setCompanyCode("");
  }, [toggleModal]);

  return (
    <>
      <div className="modal-container">
        <div className="modal-content">
          <div className="modal-head">
            <h2>NEW COMPANY CODE</h2>
            <button onClick={toggleModal}>
              <X />
            </button>
          </div>
          <form>
            <label htmlFor="positionName">Company Code</label>
            <input
              type="text"
              id="positionName"
              placeholder="Enter Company Code"
              value={companyCode}
              onChange={(e) => setCompanyCode(e.target.value)}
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
              type="submit"
              onClick={addCompanyCode}>
              Add
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddNewClassifications;
