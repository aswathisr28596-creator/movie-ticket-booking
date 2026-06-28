import { useState } from "react";
import { Button, Col, Offcanvas, Row } from "react-bootstrap";
import ButtonBtn from "../components/ButtonBtn";
import { Link } from "react-router-dom";
import SidebarContents from "./SidebarContents";

const AdminHome = () => {
    const [show, setShow] = useState(false);

    const handleShow = () => setShow(true);

    const handleClose = () => setShow(false);


    return (
        <>
            {/* Desktop Sidebar */}
            <div
                className="d-none d-lg-block text-white p-3"
                style={{
                    width: "250px",
                    height: "100vh",
                    position: "fixed",
                    backgroundColor: "purple"
                }}
            >
                <h4 className="py-5">
                    Admin Panel
                </h4>
                <SidebarContents />
            </div>



            {/* Mobile Menu Button */}
            <div className="d-lg-none p-2">
                <ButtonBtn
                    text="☰ Menu"
                    onClick={handleShow}
                />
            </div>

            <Offcanvas                     //sliding sidebar.
                show={show}
                onHide={handleClose}
                style={{ backgroundColor: "purple" }}
            >
                <Offcanvas.Header closeButton closeVariant="white">
                    <Offcanvas.Title className="text-white">Admin Panel</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    <SidebarContents />
                </Offcanvas.Body>
            </Offcanvas>



            {/* Main Content */}
            <div
                style={{
                    marginLeft: "250px",
                    width: "100%",
                    padding: "20px"
                }}
                className=""
            >
                <h1 style={{ color: "purple", paddingLeft: "400px" }} >
                    Admin Home
                </h1>

                <Row>
                    <Col>
                        <Link
                            to="/adminmovies"
                            style={{ textDecoration: "none" }}
                        >
                            <div style={{ fontSize: "150px" }}>➕ </div>
                            <h5 style={{ color: "purple" }}>Add Movie</h5>
                        </Link>
                    </Col>

                    <Col>
                        <Link
                            to="/addtheater"
                            style={{ textDecoration: "none" }}
                        >
                            <div style={{ fontSize: "150px" }}>🎭 </div>
                            <h5 style={{ color: "purple" }}>Add Theaters</h5>
                        </Link>
                    </Col>

                    <Col>
                        <Link
                            to="/usersdetails"
                            style={{ textDecoration: "none" }}
                        >
                            <div style={{ fontSize: "150px" }}>👥 </div>
                            <h5 style={{ color: "purple" }}>Users List</h5>
                        </Link>
                    </Col>

                </Row>

                <Row>
                    <Col>
                        <Link
                            to="/nowshowingmovies"
                            style={{ textDecoration: "none" }}
                        >
                            <div style={{ fontSize: "150px" }}>🎬 </div>
                            <h5 style={{ color: "purple" }}>Now Showing</h5>
                        </Link>
                    </Col>

                    <Col>
                        <Link
                            to="/comingsoonmovies"
                            style={{ textDecoration: "none" }}
                        >
                            <div style={{ fontSize: "150px" }}>⏳ </div>
                            <h5 style={{ color: "purple" }}>Coming Soon Movies</h5>
                        </Link>
                    </Col>

                    <Col>
                        <Link
                            to="/admintheaterdetails"
                            style={{ textDecoration: "none" }}
                        >
                            <div style={{ fontSize: "150px" }}>🏢 </div>
                            <h5 style={{ color: "purple" }}>Theater Details</h5>
                        </Link>
                    </Col>
                </Row>

            </div>


        </>
    )
}
export default AdminHome; 