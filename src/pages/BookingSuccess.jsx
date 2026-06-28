import { Card, CardBody, CardTitle, Container } from "react-bootstrap";
import { useLocation } from "react-router-dom";

const BookingSuccess = () => {

    const location = useLocation();

    const { bookingData } = location.state || {};
    return (
        <Container className="d-flex justify-content-center mt-5">
            <Card className="p-5 shadow"  >
                <CardTitle style={{ color: "purple" }}>
                    Payment Successful ✅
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
                    <p style={{ color: "green", fontWeight: "bold" }}>
                        Your ticket has been booked successfully!
                    </p>

                </CardBody>
    
            </Card>
        </Container>
    )
}
export default BookingSuccess;