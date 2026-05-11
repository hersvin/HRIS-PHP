import axios from "axios";
import { Modal, Button, Form } from "react-bootstrap";
import BASE_URL from "../../../../../link";
import { useState } from "react";
import swal from "sweetalert";

function AddPositions({ isShow, modalToggle }){
    const [posName, setPosName] = useState();

    const addPosition = () => {
        const url = `${BASE_URL}/position/add`;
        console.log(url)
        axios.post(url, {
            positionName : posName
        }).then((res) => {
            if(res.status === 200){
                swal({
                    text: "Position Added Successfuly",
                    icon: 'success'
                }).then(() => {
                    modalToggle()
                })
            }
            else
            {
                swal({
                    text: "Adding Failed",
                    icon: 'error'
                }).then(() => {
                    modalToggle();
                })
            }
        }).catch((e) => {
            console.error(e)
            swal({
                text: "Something went wrong. Please try again",
                icon: 'error'
            }).then(() => {
                modalToggle();
            })
        })
    }

    return (
        <>
            <Modal show={isShow}>
                <Modal.Header>
                    <Modal.Title>
                        Add Position
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form.Group>
                        <Form.Label>Position</Form.Label>
                        <Form.Control type="text" value={posName} onChange={(e) => setPosName(e.target.value)}/>
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button onClick={addPosition}>Add</Button>
                    <Button onClick={modalToggle}>Close</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}


function UpdatePositions({ isShow, modalToggle, posId }){

    // console.log(posId);
    const [newPos, setNewPos] = useState();

    const updatePos = () => {
        const url = `${BASE_URL}/position/update/${posId}`;
        console.log(url);
        axios.put(url,{
            positionName : newPos
        }).then((res) => {
            console.log(res);
            if(res.status === 200){
                swal({
                    text: 'Update success',
                    icon: 'success'
                }).then(() => {
                    modalToggle();
                });
            }else
            {
                swal({
                    text: 'Update Failed',
                    icon: 'error'
                }).then(() => {
                    modalToggle();
                });
            }
        }).catch((e) => {
            console.error(e)
            swal({
                text: 'Something went wrong',
                icon: 'error'
            }).then(() => {
                modalToggle();
            })
        })
    }

    return (
        <>
            <Modal show={isShow}>
                <Modal.Header>
                    <Modal.Title>
                        Update Position
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                        <Form.Group>
                            <Form.Label>Position</Form.Label>
                            <Form.Control type="text" value={newPos} onChange={(e) => setNewPos(e.target.value)}/>
                        </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button className="" onClick={updatePos}>Submit</Button>
                    <Button onClick={modalToggle}>Close</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}


function ViewPositions({ isShow, modalToggle }){
    return (
        <>
            <Modal show={isShow}>
                <Modal.Header>
                    <Modal.Title>
                        View Position
                    </Modal.Title>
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

function DeletePositions({ isShow, modalToggle }){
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

export { AddPositions, UpdatePositions, ViewPositions, DeletePositions}
