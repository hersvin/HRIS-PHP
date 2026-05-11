import { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import BASE_URL from "../../../../../link";
import axios from "axios";
import swal from "sweetalert";

function AddClassification({ isShow, modalToggle }){
    console.log("add classification: " , isShow  )
    const [classificationName, setClassification] = useState();

    const addClassification = () => {
        const url = `${BASE_URL}/classification/add`;
        axios.post(url, {
            classification : classificationName
        }).then((res) => {
            if(res.status === 200){
                swal({
                    text: 'Classification Added',
                    icon: 'success',
                })
            }else{
                swal({
                    text: 'Classification Adding Failed',
                    icon: 'error'
                })
            }
        }).catch((e) => {
            console.error(e);
            swal({
                text : 'Something went wrong. Please try again...',
                icon : 'error'
            })
        })
    }


    return (
        <>
            <Modal show={isShow}>
                <Modal.Header>
                    <Modal.Title>
                        New Classification
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form.Group>
                        <Form.Label>Classification</Form.Label>
                        <Form.Control type="text" value={classificationName} onChange={(e) => setClassification(e.target.value)}/>
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button onClick={addClassification}>Add</Button>
                    <Button onClick={modalToggle}>Close</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}

function ViewClassification({ isShow, modalToggle }){
    return (
        <>
            <Modal show={isShow}>
                <Modal.Header>

                </Modal.Header>
                <Modal.Body>

                </Modal.Body>
                <Modal.Footer>
                    <Button onClick={modalToggle}>Close</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}
function UpdateClassification({ isShow, modalToggle, colId }){
    const [classificationName, setClassificationName] = useState();
    console.log(colId);
    const updateClassification = () => {
        console.log(colId);
        const url = `${BASE_URL}/classification/update/${colId}`
        axios.put(url, {
            newClassificationName : classificationName
        }).then((res) => {
            if(res.status === 200){
                swal({
                    text: 'Classification Updated!',
                    icon: 'success'
                });
            }else{
                swal({
                    text: 'Updating Failed',
                    icon: 'error'
                });
            }
        }).catch((e) => {
            console.error(e);
            swal({
                text : 'Something went wrong',
                icon : 'error'
            })
        })
    }
    return (
        <>
            <Modal show={isShow}>
                <Modal.Header>

                </Modal.Header>
                <Modal.Body>
                    <Form.Group>
                        <Form.Label>Classification</Form.Label>
                        <Form.Control type="text" value={classificationName} onChange={(e) => setClassificationName(e.target.value)}/>
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button onClick={updateClassification}>Update</Button>
                    <Button onClick={modalToggle}>Close</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}
function DeleteClassification({ isShow, modalToggle }){
    return (
        <>
            <Modal show={isShow}>
                <Modal.Header>

                </Modal.Header>
                <Modal.Body>

                </Modal.Body>
                <Modal.Footer>
                    <Button onClick={modalToggle}>Close</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}
export { AddClassification, ViewClassification, UpdateClassification, DeleteClassification }
