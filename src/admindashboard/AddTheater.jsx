import { useContext, useState } from "react";
import { MovieContext } from "../context/MovieProvider";
import { Col, Container, Row } from "react-bootstrap";
import "./AddTheater.css"
import ButtonBtn from "../components/ButtonBtn";

const AddTheater = () => {

    const { theaters, setTheaters } = useContext(MovieContext);

    const [name, setName] = useState("");
    const [seats, setSeats] = useState("");
    const [city, setCity] = useState("");
   
    const handleAddTheater = () => {

//         const theaterExists = theaters.some(
//     (theater) =>
//         theater.name.toLowerCase() === name.toLowerCase() &&
//         theater.city.toLowerCase() === city.toLowerCase()
// );

// if (theaterExists) {
//     alert("Theater already exists");
//     return;
// }

        const newTheater = {
            id: Date.now(),    //Date.now() returns the current timestamp in milliseconds since January 1, 1970. used it to generate a unique ID for newly added data
            name,
            city,
            seats,
        };
        const updatedTheaters = [
            ...theaters,
            newTheater
        ];

        setTheaters(updatedTheaters);

        setName("");
        setCity("");
        setSeats("");
    }

    return (
        <Container>
           

            <form className="theater-form">
                <h2 className="text-center form-row">Add Theater</h2>

                <div >

                <Row className="form-row">
                    <Col>
                        <label htmlFor="">Name</label>
                    </Col>
                    <Col>
                        <input
                            type="text"
                            placeholder="Theater Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </Col>
                </Row>

                <Row className="form-row" >
                    <Col>
                        <label htmlFor="">Seats</label>
                    </Col>
                    <Col>
                        <input
                            type="number"
                            placeholder="Seats"
                            value={seats}
                            onChange={(e) => setSeats(e.target.value)}
                        />
                    </Col>
                </Row>

                <Row className="form-row">
                    <Col>
                        <label htmlFor="">City</label>
                    </Col>
                    <Col>
                        <input
                            type="text"
                            placeholder="City"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />
                    </Col>
                </Row>


                <ButtonBtn
                text="Add Theater"
                onClick={handleAddTheater}
                />

                </div>
            </form>
           

        </Container>
    )
}
export default AddTheater;