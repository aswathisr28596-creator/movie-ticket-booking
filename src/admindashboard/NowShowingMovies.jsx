import { useContext } from "react";
import { MovieContext } from "../context/MovieProvider";
import { Button, Card, CardBody, Container, Row } from "react-bootstrap";

const NowShowingMovies = () => {

    const { homeMovies, setHomeMovies } = useContext(MovieContext);

    const nowShowingMovies = homeMovies.filter((movie) => movie.type === "nowShowing");

    const handleRemoveMovie = (id) => {

        const updatedMovies = homeMovies.filter((movie) => movie.imdbID !== id);

        setHomeMovies(updatedMovies)
    }

    return (
        <Container>
            <h1>Now Showing</h1>

            <Row className="g-4 mt-3">

                {nowShowingMovies.map((movie) => (
                    <Card>
                        <div key={movie.imdbID}>

                            <img
                                src={movie.Poster}
                                alt={movie.Title}
                                width="100"
                            />
                            <CardBody>

                                <h3>{movie.Title}</h3>

                                <h5> {movie.Year}</h5>

                                <div className="d-flex">
                                    <Button
                                        variant="danger"
                                        onClick={() => handleRemoveMovie(movie.imdbID)}
                                        className="ms-auto"
                                    >Remove Movie
                                    </Button>
                                </div>
                            </CardBody>

                        </div>
                    </Card>
                ))}
            </Row>

        </Container>
    )
}
export default NowShowingMovies;