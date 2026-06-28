import { useContext } from "react";
import { MovieContext } from "../context/MovieProvider";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import HomeCarousel from "./HomeCarousel";
import './Home.css'
import { Link } from "react-router-dom";
import ButtonBtn from "../components/ButtonBtn";

const Home = () => {

    const { movies, addToFavorite, searchedMovie, search, homeMovies } = useContext(MovieContext)

    if (!movies) {
        return <p>  Loading...</p>
    }
    console.log("movies", movies);

    const nowShowingMovies = homeMovies.filter((movie) => movie.type === "nowShowing");
    const comingSoonMovies = homeMovies.filter((movie) => movie.type === "comingSoon");

    return (
        <>
            <HomeCarousel />

            <Container>

                <h1>Now Showing</h1>
                <Row className="flex-nowrap overflow-auto gap-5">

                    {nowShowingMovies.map((m) => (
                        <Col key={m.imdbID}>
                            <Card
                                style={{ width: '24rem' }}
                                className="g-5 overflow-auto home-card"
                            >
                                {/* dynamic route */}
                                <Link to={`/detailsofmovie/${m.imdbID}`}>
                                    <Card.Img
                                        variant="top"
                                        src={m.Poster}
                                        className="home-card-img"
                                    />
                                </Link>

                                <Card.Body>
                                    <Card.Title className="movie-title">
                                        {m.Title}
                                    </Card.Title>

                                    <Card.Text>
                                        {m.Year}
                                    </Card.Text>

                                    <ButtonBtn
                                        text="Add to Favorite"
                                        onClick={() => addToFavorite(m)}  //m bcz because need all the movie details.
                                    />
                                </Card.Body>
                            </Card>

                        </Col>

                    )

                    )}
                </Row>


                {/* Coming Soon Movies */}

                <h1>Coming Soon </h1>
                <Row className="flex-nowrap overflow-auto gap-5">

                    {comingSoonMovies.map((m) => (
                        <Col key={m.imdbID}>
                            <Card
                                style={{ width: '24rem' }}
                                className="g-5 overflow-auto home-card"
                            >
                                <Link to={`/detailsofmovie/${m.imdbID}`}>
                                    <Card.Img
                                        variant="top"
                                        src={m.Poster}
                                        className="home-card-img"
                                    />
                                </Link>

                                <Card.Body>
                                    <Card.Title className="movie-title">
                                        {m.Title}
                                    </Card.Title>

                                    <Card.Text>
                                        {m.Year}
                                    </Card.Text>

                                    <ButtonBtn
                                        text="Add to Favorite"
                                        onClick={() => addToFavorite(m)}
                                    />
                                </Card.Body>
                            </Card>

                        </Col>

                    )

                    )}
                </Row>


                {
                    search ? (

                        // SEARCH RESULT SECTION
                        <Row className="g-5">
                            <h1>SEARCHED MOVIE</h1>

                            <Row className="flex-nowrap overflow-auto gap-5">

                                {searchedMovie.length > 0 ? (

                                    searchedMovie.map((m) => (
                                        <Col key={m.imdbID}>
                                            <Card
                                                style={{ width: '24rem' }}
                                                className="g-5 overflow-auto home-card"
                                            >
                                                <Link to={`/detailsofmovie/${m.imdbID}`}>
                                                    <Card.Img
                                                        variant="top"
                                                        src={m.Poster}
                                                        className="home-card-img"
                                                    />
                                                </Link>

                                                <Card.Body>
                                                    <Card.Title className="movie-title">
                                                        {m.Title}
                                                    </Card.Title>

                                                    <Card.Text>
                                                        {m.Year}
                                                    </Card.Text>

                                                    <ButtonBtn
                                                        text="Add to Favorite"
                                                        onClick={() => addToFavorite(m)}
                                                    />
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    ))

                                ) : (
                                    <h3>No Movies Found</h3>
                                )}

                            </Row>
                        </Row>

                    ) : (
                        Object.keys(movies).map((category) => (   //movies → object    movies.Batman → array   movies.Comedy → array
                            <Row key={category} className="g-5">
                                <div>
                                    <h1>{category.toUpperCase()}</h1>
                                    <Row className="flex-nowrap  overflow-auto  gap-5">
                                        {movies[category].map((m) => (
                                            <Col key={m.imdbID}>
                                                <Card style={{ width: '24rem' }} className="g-5 overflow-auto home-card" >
                                                    <Link to={`/detailsofmovie/${m.imdbID}`}>
                                                        <Card.Img variant="top fit" src={m.Poster} className="home-card-img" />
                                                    </Link>
                                                    <Card.Body>
                                                        <Card.Title className="movie-title" >
                                                            {m.Title}
                                                        </Card.Title>
                                                        <Card.Text>
                                                            {m.Year}
                                                        </Card.Text>

                                                        <ButtonBtn
                                                            text="Add to Favorite"
                                                            onClick={() => addToFavorite(m)}
                                                        />
                                                        {/* <Button variant="primary" onClick={() => addToFavorite(m)}>Add to Favorite</Button> */}
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                        ))}
                                    </Row>
                                </div>
                            </Row>
                        ))
                    )
                }
            </Container>


        </>
    )
}
export default Home;