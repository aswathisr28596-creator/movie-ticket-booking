// import { useContext } from "react";
import { Container } from "react-bootstrap";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import './SeatLayout.css'
import ButtonBtn from "../components/ButtonBtn";

const SeatLayout = () => {

    const location = useLocation()
     const { id } = useParams();

const storedBooking = JSON.parse(sessionStorage.getItem("bookingData"));

    const [bookingData, setBookingData] = useState(
        location.state?.bookingData || storedBooking||{     //default object method for safty, 
            movieId: null,
            theater: null,
            totalSeats: 0,
            date: null,
            time: null,
            seats: 0,
            selectedSeats: [],
            totalAmount: 0
        }
    );

    if (bookingData.movieId !== id) {
        return <h2>Movie ID mismatch</h2>;
    }


    const [bookedSeats, setBookedSeats] = useState([]);  //store permanently booked seats

    const formattedDate = bookingData.date ?
        new Date(bookingData.date).toLocaleDateString() : "";

    const storageKey = `${bookingData.movieId}-${bookingData.theater}-${formattedDate}-${bookingData.time}`;

    //Read session storage
    useEffect(() => {
        const storedSeats =
            JSON.parse(sessionStorage.getItem(storageKey)) || [];

        setBookedSeats(storedSeats);
    }, [storageKey]);


    const navigate = useNavigate();



    const handleSelect = (seat) => {

        if (bookedSeats.includes(seat)) {
            return;
        }

        //removing seat
        if (bookingData.selectedSeats?.includes(seat)) {
            setBookingData((prev) => ({
                ...prev,
                selectedSeats: prev.selectedSeats.filter((s) => s !== seat)
            }));

            //adding seat
        } else if (bookingData.selectedSeats.length < bookingData.seats) {
            setBookingData((prev) => ({
                ...prev,
                selectedSeats: [
                    ...prev.selectedSeats,
                    seat
                ]
            }));
        }
    };

    const ticketPrice = 100;

    const handleConfirmBooking = () => {

        if (bookingData.selectedSeats.length === 0) {
            alert("Please select seats");
            return;
        }

        const totalAmount = bookingData.selectedSeats.length * ticketPrice;

        const updatedBookingData = {
            ...bookingData,
            totalAmount
        };
        sessionStorage.setItem("confirmationBooking", JSON.stringify(updatedBookingData))

         navigate(`/confirmation/${bookingData.movieId}`, {
            state: { bookingData: updatedBookingData }
        });
    };

    console.log(bookingData)
    console.log("Booked seates", bookedSeats);


    return (
        <Container>
            <h2 className="d-flex justify-content-center ">Screen</h2>
            <div className="seat-container">
                
                {[...Array(Number(bookingData.totalSeats)|| 0)].map((_, i) => {    //(_, i)  ===> ignore value, use index

                    const seatNumber = i + 1;

                    return (
                        <button
                            key={i}
                            onClick={() => handleSelect(seatNumber)}
                            style={{
                                // margin: "5px",

                                backgroundColor: bookedSeats.includes(seatNumber)
                                    ? "orange"
                                    : bookingData.selectedSeats.includes(seatNumber)
                                        ? "green"
                                        : "white"
                            }}
                        >
                            {seatNumber}
                        </button>
                    );
                })}
            </div>
            <div className="d-flex justify-content-center">

                <ButtonBtn
                    text="Confirm Booking"
                    onClick={handleConfirmBooking}
                />

            </div>
        </Container>
    );
};
export default SeatLayout;