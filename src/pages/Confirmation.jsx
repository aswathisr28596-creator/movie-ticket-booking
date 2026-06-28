import { Card, CardBody, CardTitle, Container } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import ButtonBtn from "../components/ButtonBtn";
import { useState } from "react";
import TermsConditionModal from "../components/TermsConditionModal";


const Confirmation = () => {

    const location = useLocation();

    const bookingData = location.state?.bookingData ||
    JSON.parse(sessionStorage.getItem("confirmationBooking"));

    // console.log(bookingData

    const [showModal, setShowModal] = useState(false);


    return (
        <Container className="d-flex justify-content-center mt-5">
            <Card className="p-4 shadow"  >
                <CardTitle style={{ color: "purple" }}>
                    <h1>Booking Details</h1>
                </CardTitle>
                <CardBody>
                    <p>
                        <strong>Movie: </strong>
                        {" "}
                        {bookingData.movieName}
                    </p>
                    <p>
                        <strong>Theater:</strong>
                        {" "}
                        {bookingData.theaterName}
                    </p>
                    <p>
                        <strong>Date:</strong>
                        {" "}
                        {new Date(bookingData.date).toLocaleDateString()}
                    </p>
                    <p>
                        <strong>Time:</strong>
                        {" "}
                        {bookingData.time}
                    </p>
                    <p>
                        <strong>Seats:</strong>
                        {" "}
                        {bookingData.selectedSeats.join(", ")}
                    </p>
                    <p>
                        <strong>Total Amount:</strong>
                        {" "}
                        {bookingData.totalAmount}
                    </p>
                    {/* Convert array items into a single string separated by commas. */}
                </CardBody>
                <div>
                    <ButtonBtn
                        text="Pay Now"
                        // onClick={handlePayment}
                        onClick={() => setShowModal(true)}
                    />
                    <TermsConditionModal
                        show={showModal}
                        setShow={setShowModal}
                        bookingData={bookingData}
                    />

                </div>



            </Card>
        </Container>
    )
}
export default Confirmation;


