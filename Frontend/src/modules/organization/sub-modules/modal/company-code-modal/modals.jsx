import { Modal, Button, Form } from "react-bootstrap";
import BASE_URL from "../../../../../link";
import axios from "axios";
import swal from "sweetalert";
import { useState, useEffect } from "react";
function AddCompanyCode({ isShow, modalToggle }) {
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
      modalToggle();
    });
  };

  useEffect(() => {
    return () => setCompanyCode("");
  }, [modalToggle]);

  return (
    <>
      <Modal show={isShow}>
        <Modal.Header>New Company Code</Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Company Code</Form.Label>
            <Form.Control
              type="text"
              id="positionName"
              placeholder="Enter Company Code"
              value={companyCode}
              onChange={(e) => {
                // Limit the input to 10 characters
                if (e.target.value.length <= 10) {
                  setCompanyCode(e.target.value);
                }
              }}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button
            className="add"
            type="submit"
            onClick={addCompanyCode}>
            Add
          </Button>
          <Button onClick={modalToggle}>Close</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

function UpdateCompanyCode({ isShow, modalToggle }) {
  return (
    <>
      <Modal show={isShow}>
        <Modal.Header></Modal.Header>
        <Modal.Body></Modal.Body>
        <Modal.Footer>
          <Button onClick={modalToggle}>Close</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

function DeleteCompanyCode({ isShow, modalToggle }) {
  return (
    <>
      <Modal show={isShow}>
        <Modal.Header></Modal.Header>
        <Modal.Body></Modal.Body>
        <Modal.Footer>
          <Button onClick={modalToggle}>Close</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
function ViewCompanyCode({ isShow, modalToggle }) {
  return (
    <>
      <Modal show={isShow}>
        <Modal.Header></Modal.Header>
        <Modal.Body></Modal.Body>
        <Modal.Footer>
          <Button onClick={modalToggle}>Close</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export {
  AddCompanyCode,
  UpdateCompanyCode,
  DeleteCompanyCode,
  ViewCompanyCode,
};
