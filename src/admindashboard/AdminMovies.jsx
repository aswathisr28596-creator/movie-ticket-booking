import { useContext, useState } from "react";
import { MovieContext } from "../context/MovieProvider";
import { Card, Col, Container, Row } from "react-bootstrap";
import ButtonBtn from "../components/ButtonBtn";
import { Link } from "react-router-dom";

const AdminMovies = () => {

    const { movies, homeMovies, setHomeMovies, theaters } = useContext(MovieContext)

    const allMovies = Object.values(movies).flat()

    console.log("movies", movies);
    console.log("allmovies", allMovies); 

    const addHomeMovies = (movie, type) => {

        const movieExist = homeMovies.some((item) =>      //.some() is an array method. Does at least one item satisfy this condition. Returns only true or false.
            item.imdbID === movie.imdbID
            //  && item.type === type
        );
        if (movieExist) {
            alert("Movie already Added");
            return
        }

        const updatedMovies = [...homeMovies, { ...movie, type }];

        setHomeMovies(updatedMovies);

        //   localStorage.setItem("homeMovies", JSON.stringify(updatedMovies));
    }

//Selected Theaters
    const [selectedTheaters, setSelectedTheaters] = useState({});

    const handleCheckbox = (movieId, theaterId) => {
        const currentTheaters = selectedTheaters[movieId] || homeMovies.find(movie => movie.imdbID === movieId)?.theaters || [];

        if (currentTheaters.includes(theaterId)) {
            setSelectedTheaters({
                ...selectedTheaters,
                [movieId]: currentTheaters.filter(id => id !== theaterId)
            });
        } else {
            setSelectedTheaters({
                ...selectedTheaters,
                [movieId]: [...currentTheaters, theaterId]
            });
        }
    };

    console.log("selected Theaters", selectedTheaters)

    const applyTheaters = (movieId) => {
        const updatedHomeMovies = homeMovies.map((movie) => {    // map() returns a new array.
            if (movie.imdbID === movieId) { 
                return {
                    ...movie,
                    theaters: selectedTheaters[movieId] || movie.theaters || []
                };
            }
            return movie;
        });
        setHomeMovies(updatedHomeMovies);
        alert("saved")

        // setSelectedTheaters([]);
    };

    console.log(homeMovies);


    return (
        <Container>
            <h1>Admin Movies</h1>
            <Row>
                {allMovies.map((movie) => {

                    const addedMovie = homeMovies.find((item) => item.imdbID === movie.imdbID);

                    return (
                        <Col key={movie.imdbID} className="col-md-6 g-5">

                            <Card >
                                <div >
                                    <Link
                                        to={`/detailsofmovie/${movie.imdbID}`}
                                    >
                                        <img
                                            src={movie.Poster}
                                            alt={movie.Title}
                                            width="100"
                                        />
                                    </Link>

                                    <h3>{movie.Title}</h3>

                                    <h5> {movie.Year}</h5>


                                    <ButtonBtn
                                        text={
                                            addedMovie?.type === "nowShowing"
                                                ? (
                                                    <Link
                                                        to="/nowshowingmovies"
                                                        style={{ textDecoration: "none", color: "white" }}
                                                    >
                                                        Added
                                                    </Link>
                                                )
                                                : "Add to Now Showing"
                                        }

                                        onClick={() => addHomeMovies(movie, "nowShowing")}
                                        disabled={addedMovie?.type === "comingSoon"}
                                    />



                                    <ButtonBtn

                                        text={
                                            addedMovie?.type === "comingSoon"
                                                ?
                                                <Link
                                                    to="/comingsoonmovies"
                                                    style={{ textDecoration: "none", color: "white" }}
                                                >
                                                    Added
                                                </Link>
                                                : "Add to Coming Soon"
                                        }
                                        onClick={() => addHomeMovies(movie, "comingSoon")}
                                        disabled={addedMovie?.type === "nowShowing"}

                                    />

                                    {addedMovie?.type === "nowShowing" && (    //conditional rendering
                                        <div>
                                            <h6 className="mt-3">Select Theaters</h6>
                                            {theaters.map((t) => (
                                                <div key={t.id}>
                                                    <input
                                                        type="checkbox"
                                                        onChange={() => handleCheckbox(addedMovie.imdbID, t.id)}
                                                        checked={
                                                            (selectedTheaters[addedMovie.imdbID] ?? addedMovie?.theaters ?? []).includes(t.id)  // ?? Nullish Coalescing Operator.
                                                        }
                                                    />
                                                    <label> {t.name}</label>

                                                </div>

                                            ))}
                                            <ButtonBtn
                                                text="Apply Theaters"
                                                onClick={() => applyTheaters(addedMovie.imdbID)}
                                            />


                                        </div>
                                    )}

                                </div>
                            </Card>
                        </Col>

                    )

                })}
            </Row>
        </Container>
    )
}
export default AdminMovies;