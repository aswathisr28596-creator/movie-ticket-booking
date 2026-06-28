import { useContext } from "react";
import { MovieContext } from "../context/MovieProvider";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

const FavoriteMovie = () => {
    const { favorites, removeFromFavorite } = useContext(MovieContext)
    return (
        <Container>
           
                <Row>
                    {favorites.map((m) => (
                        <Col key={m.imdbID} md={4}>
                            <Card style={{border: '0'}}>
                                <Link to={`/detailsofmovie/${m.imdbID}`}>
                                <Card.Img variant="top fit" src={m.Poster}  className="w-25" />
                                </Link>
                                <Card.Body>
                                    <Card.Title className="movie-title">
                                        {m.Title}
                                    </Card.Title>
                                    <Card.Text>
                                        {m.Year}
                                    </Card.Text>
                                    <Button variant="danger" onClick={() => removeFromFavorite(m.imdbID)}>Remove</Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
          
        </Container>
    )
}
export default FavoriteMovie;