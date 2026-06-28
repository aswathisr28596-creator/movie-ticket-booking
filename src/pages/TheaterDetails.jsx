import { useContext } from "react";
import { MovieContext } from "../context/MovieProvider";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import ButtonBtn from "../components/ButtonBtn";

const TheaterDetails = () => {

    const { theaters } = useContext(MovieContext)


    return (
        <Container>

            <Row className="g-4 mt-3">

                <h2 className="text-center">
                    Theaters in Kozhikode
                </h2>
                {theaters.map((t) => (
                    <Col key={t.id} xs={12} >

                        <Card className="g-5 py-3" >
                            <Card.Img variant="top" src={t.photo} className="w-25" />

                            <Card.Body>
                                <Card.Title>{t.name}</Card.Title>

                                <Card.Text>Total Seat Count: {t.seats}</Card.Text>
                                <Card.Text>{t.city}</Card.Text>

                                {/* <div className="d-flex">
                                    <Button
                                        variant="danger"
                                        onClick={() => handleRemoveTheater(t.id)}
                                        className="ms-auto"
                                    >Remove Theater
                                    </Button>
                                </div> */}

                            </Card.Body>

                        </Card>

                    </Col>
                ))}
            </Row>

        </Container>
    )
}
export default TheaterDetails;  