import { useContext, useEffect, useState } from "react"
import { MovieContext } from "../context/MovieProvider"
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import SeatSelector from "../components/SeatSelector";


const Theaters = () => {
    const { theaters, movies, homeMovies } = useContext(MovieContext);

    const { id } = useParams()         //id always string

    const location = useLocation();    //gives you information about the current page (URL + extra data).

    const navigate = useNavigate();

    const selectedMovie =
        location.state?.details ||
        movies?.Search?.find(m => m.imdbID === id);   //fallback. It's a backup mechanism.


    //Add Theater
    // Get movie from homeMovies
    const movieData = homeMovies.find((movie) => movie.imdbID === id);
    // console.log(movieData)

    // Get theater ids assigned by admin
    const assignedTheaterIds = movieData?.theaters || [];    //got theater id only

    // Get actual theater objects
    const finalTheaters = theaters.filter((t) => assignedTheaterIds.includes(t.id));

    const movieId = parseInt(id.replace(/\D/g, "")) || 1;  //Remove all non-digits and string. for mathematical calculation



    const [bookingData, setBookingData] = useState(() => {

        const stored = sessionStorage.getItem("bookingData");
        if (stored) {
            const parsed = JSON.parse(stored);   //string to object

            if (parsed.movieId === id) {
                return {
                    ...parsed,       //restore data
                    date: parsed.date ? new Date(parsed.date) : null     //Date(parsed.date) bcz, Stored date = string but need = Date object
                };
            }
        }
        return {
            date: null,
            time: null,
            movieId: id,
            movieName: selectedMovie?.Title || "",
            theater: null,
            theaterName: "",
            seats: 0,
            selectedSeats: [],
            totalAmount: 0
        }

    });


    useEffect(() => {
        sessionStorage.setItem("bookingData", JSON.stringify({
            ...bookingData,
            movieId: id,
            date: bookingData.date ? bookingData.date.toISOString() : null    //toISOString() = “convert Date → string format for storage”
        }));
    }, [bookingData, id]);




    //Day selection
    const getDays = () => {
        const dates = [];   //local variable , Variables inside function are not accessible outside
        for (let i = 0; i < 5; i++) {
            const today = new Date();    //Fri May 02 2026 22:00:00 GMT+0530 -> not user friendly
            today.setDate(today.getDate() + i);   //Take today’s date, add i days, and update the date
            dates.push(today)
        }
        return dates;
    };

    const formatDate = (date) => {
        return date.toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
            month: "short"
        });
    };
    const dates = getDays();  //function call and Saves the result inside dates. this variable dates are different from dates inside fun.


    //Time selection    
    const getTimeSlots = (movieId, theaterId) => {
        const value = (movieId * theaterId) % 3;
        if (value === 0)
            return ["10:00 AM", "1:30 PM",];
        if (value === 1)
            return ["1:30 PM", "4:00 PM"];
        return ["4:00 PM", "7:30 PM"];
    };



    const currentTime = (date, timeStr) => {
        const [time, modifier] = timeStr.split(" ");   //"10:00 AM" → time = "10:00" , modifier = "AM"
        let [hours, minutes] = time.split(":");          //"10:00" → hours = "10" , minutes = "00"
        hours = parseInt(hours);
        minutes = parseInt(minutes);     //Convert string → number

        if (modifier === "PM" && hours !== 12) {
            hours += 12;
        }
        if (modifier === "AM" && hours === 12) {
            hours = 0;
        }

        const newDate = new Date(date);
        newDate.setHours(hours, minutes, 0, 0);    //setHours(hour, minute, second, millisecond)

        return newDate;
    }

    //     const now = new Date();

    //console.log("toLocaleDateString")    //mon, 4 may
    // console.log("Full:", now);
    // console.log("Date only:", now.toDateString());  // mon may 04 2026
    // console.log("Time only:", now.toLocaleTimeString());

    const isPastTime = (date, timeStr) => {
        const now = new Date();
        const isToday = date.toDateString() === now.toDateString();   //Compare only date (ignore time)
        if (!isToday) return false;                     //If the selected date is NOT today, then this time is NOT in the past

        const showTime = currentTime(date, timeStr)   //function call
        return showTime < now;
    };


    //For popup
    const [showPopup, setShowPopup] = useState(false);

    const handleSeatSelect = (seatCount) => {
        const updatedBooking = {
            ...bookingData,
            seats: seatCount
        };

        console.log("After seat selection:", updatedBooking);
        setBookingData(updatedBooking);

    };

    const handleConfirmSeats = () => {
        if (!bookingData.seats) return; // safety check

        setShowPopup(false);

        sessionStorage.setItem("bookingData", JSON.stringify(bookingData))

        navigate(`/seatlayout/${bookingData.movieId}`, {
            state: { bookingData }
        });
    };



    return (

        <Container>

            <h2>{selectedMovie?.Title}</h2>
            <p>Movie runtime: {selectedMovie?.Runtime}</p>

            <div className="d-flex flex-wrap gap-2 gap-md-3  ">
                {dates.map((date, i) => (
                    <Button
                        key={i}
                        onClick={() => {
                            setBookingData((prev) => ({     //prev used as parameter in arrow function. prev 
                                ...prev,
                                date: date,
                                time: null,   // time reset
                                theater: null
                            }));
                        }}
                        variant={bookingData.date &&
                            bookingData.date.toDateString() === date.toDateString() ? "danger" : "light"}
                    >
                        {formatDate(date)}
                    </Button>



                ))}
            </div>



            <Row className="g-4 mt-3">
                {finalTheaters.map((t) => (
                    <Col key={t.id} xs={12} >

                        <Card className="g-5 py-3" >
                            <Card.Img variant="top" src={t.photo} className="w-25" />
                            <Card.Body>
                                <Card.Title>{t.name}</Card.Title>
                                <Card.Text>{t.city}</Card.Text>
                                <Card.Text> Total Seats: {t.seats}</Card.Text>

                                <div className="d-flex gap-3">
                                    {getTimeSlots(movieId, t.id).map((ts, i) => (
                                        <Button
                                            key={i}
                                            disabled={!bookingData.date || isPastTime(bookingData.date, ts)}
                                            onClick={() => {
                                                setBookingData((prev) => ({
                                                    ...prev,
                                                    time: ts,
                                                    theater: t.id,
                                                    theaterName: t.name,
                                                    totalSeats: t.seats,
                                                    seats: null
                                                }));

                                                setShowPopup(true);
                                            }}
                                            variant={!bookingData.date ? "outline-secondary" : (bookingData.time === ts && bookingData.theater === t.id ? "danger" : "secondary")}
                                        >
                                            {ts}
                                        </Button>
                                    ))}
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {showPopup && (
                <SeatSelector
                    onCancel={() => setShowPopup(false)}  //directly define a function
                    onConfirm={handleConfirmSeats}
                    onSelect={handleSeatSelect}      //passing the function as props. props are always an object
                    selectedSeats={bookingData.seats}
                />
            )}


        </Container>
    )
}
export default Theaters;









