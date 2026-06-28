import { useContext, useEffect, useState } from "react";
import { MovieContext } from "../context/MovieProvider";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { Button, Container } from "react-bootstrap";
import ButtonBtn from "../components/ButtonBtn";

const DetailsOfMovie = () => {

    const { addToFavorite, homeMovies } = useContext(MovieContext)

    const { id } = useParams();

    const [details, setDetails] = useState(null)      //null here means, no value yet, but a value may come later.

    useEffect(() => {
        const fetchSingleMovie = async () => {
            try {
                const response = await axios.get(`https://www.omdbapi.com/?i=${id}&apikey=c77a2e29`);  //i stands for IMDb ID. returns one specific movie
                setDetails(response.data);
            } catch (error) {
                console.log(error)
            }

        }
        fetchSingleMovie();     // Function call
    }, [id])

    if (!details) {
        return <p>...Loading</p>;
    };

    const isNowShowing = homeMovies.some((movie) => movie.imdbID === details.imdbID && movie.type === "nowShowing");  //&& operator uses short-circuit evaluation.



    return (
        <>

            <div style={{ position: "relative", height: "550px", overflow: "hidden" }}>
                {/* content BLURED */}
                <div
                    style={{
                        backgroundImage: `linear-gradient(to right, 
      rgba(0,0,0,0.9), 
      rgba(0,0,0,0.5), 
      rgba(0,0,0,0.1)
    ),url(${details.Poster})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        filter: "blur(10px)",
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        zIndex: -1

                    }}
                ></div>

                {/*  Content (NOT blurred) */}
                <div style={{ color: "white" }} className="d-flex justify-content-center gap-5 align-items-center ">
                    <img src={details.Poster} alt={details.Title} className="pt-5" />
                    <div>
                        <h1>{details.Title}</h1>
                        <p>{details.Genre}</p>
                        <p> {details.Language} - {details.Released} - {details.Runtime}</p>
                        <p>imdb ⭐ {details.imdbRating}</p>

                        {isNowShowing && (
                            <Link
                                to={`/theaters/${details.imdbID}`}
                                state={{ details }}
                            >
                                <ButtonBtn
                                    text="Book Ticket"
                                />
                            </Link>
                        )}

                        {/* <Link to={'/addtofavorite'}> */}
                        <Button onClick={() => addToFavorite(details)}>❤️</Button>
                        {/* </Link> */}
                    </div>
                </div>

            </div>
            <Container>
                <div className="pt-5">
                    <h3>About the Movie</h3>
                    <p>{details.Plot}</p>
                </div>
                <h6>Director: {details.Director}</h6>
                <h6>Writer: {details.Writer}</h6>
                <h6>Actors: {details.Actors}</h6>

                <div>
                    <h3>You might also like</h3>

                </div>
            </Container>


        </>
    )
}
export default DetailsOfMovie;