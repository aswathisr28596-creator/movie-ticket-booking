import { Button, Col, Container, Image, Modal, Row } from "react-bootstrap";
import gpay from "../assets/images/gpay.jpg";
import phonepe from "../assets/images/phonepe.png";
import paytm from "../assets/images/paytm.png"
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import ButtonBtn from "../components/ButtonBtn";

const Payment = () => {

    const location = useLocation();

    const { bookingData } = location.state || {};

    const [show, setShow] = useState(false);

    const [selectedPayment, setSelectedPayment] = useState("");

    const [email, setEmail] = useState("");

    const [phone, setPhone] = useState("");

    const [generatedOtp, setGeneratedOtp] = useState("");

    const [otpSent, setOtpSent] = useState(false);

    const [enteredOtp, setEnteredOtp] = useState("");

    const [paymentStatus, setPaymentStatus] = useState("");

    const navigate = useNavigate();

    const {id} = useParams


    const openModal = (method) => {
        setSelectedPayment(method)
        setShow(true)
    }

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);    //Regular Expression (Regex). Is a pattern used to validate, search, or match text formats.
    };

    const validatePhone = (phone) => {
        return /^[0-9]{10}$/.test(phone);
    };

    const sendOtp = () => {

        if (!validateEmail(email)) {
            alert("Please enter a valid email");
            return;
        }

        if (!validatePhone(phone)) {
            alert("Please enter a valid 10-digit phone number");
            return;
        }

        const otp = Math.floor(1000 + Math.random() * 9000);
        setGeneratedOtp(otp.toString());
        setOtpSent(true);
        alert(`Your OTP is ${otp}`);
    }

    const handlePayment = () => {

        if (enteredOtp === generatedOtp) {

            setPaymentStatus("processing");

            setTimeout(() => {

                setPaymentStatus("success");

                const formattedDate = bookingData.date
                    ? new Date(bookingData.date).toLocaleDateString()
                    : "";

                const storageKey =
                    `${bookingData.movieId}-${bookingData.theater}-${formattedDate}-${bookingData.time}`;

                // Already booked seats
                const existingSeats =
                    JSON.parse(sessionStorage.getItem(storageKey)) || [];

                // Add new booked seats
                const updatedBookedSeats = [
                    ...existingSeats,
                    ...bookingData.selectedSeats
                ];

                // Save permanently
                sessionStorage.setItem( storageKey, JSON.stringify(updatedBookedSeats));

                navigate(`/bookingsuccess/${bookingData.movieId}`, {
                    state: { bookingData }
                });

            }, 3000);

        } else {

            alert("Invalid OTP");

        }
    }



    return (
        <Container>
            <h2 className="d-flex justify-content-center mb-5">
                Payment Methods
            </h2>

            <Row className="mb-3">
                <Col>
                    <Image
                        src={gpay}
                        onClick={() => openModal("Google Pay")}
                        width={120}
                    />
                </Col>
            </Row>

            <Row className="mb-5">
                <Col>
                    <Image
                        src={phonepe}
                        onClick={() => openModal("PhonePe")}
                        width={120}
                    />
                </Col>
            </Row>

            <Row className="mb-3">
                <Col>
                    <Image
                        src={paytm}
                        onClick={() => openModal("Paytm")}
                        width={100}
                    />
                </Col>
            </Row>



            <Modal show={show} onHide={() => setShow(false)}>

                <Modal.Header closeButton>
                    <Modal.Title>
                        {selectedPayment}
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <h5 className="d-flex justify-content-center" style={{ color: "purple" }}>
                        Total Amount: {bookingData.totalAmount}
                    </h5>

                    <input
                        type="email"
                        placeholder="Enter your Email"
                        className="form-control mb-3"
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Enter your Phone"
                        className="form-control mb-3"
                        onChange={(e) => setPhone(e.target.value)}
                    />

                    <ButtonBtn
                        text="Sent OTP"
                        onClick={sendOtp}
                    />

                    {
                        otpSent && (
                            <>
                                <input
                                    type="text"
                                    placeholder="Enter OTP"
                                    className="form-control mt-3 mb-3"
                                    onChange={(e) => setEnteredOtp(e.target.value)}
                                />

                                <ButtonBtn
                                    text="Pay Now"
                                    onClick={handlePayment}
                                />
                            </>
                        )
                    }
                    {
                        paymentStatus === "processing" &&
                        <h4 className="mt-3">
                            Processing Payment...
                        </h4>
                    }

                </Modal.Body>

            </Modal>


        </Container>
    )
}
export default Payment;