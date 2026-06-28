import { Carousel, Image } from "react-bootstrap";
import movielogo from "../assets/images/movielogo.png"
import { useContext } from "react";
import { MovieContext } from "../context/MovieProvider";


const HomeCarousel = () => {

    const { movies } = useContext(MovieContext)

    const carouselMovies = [
        ...(movies.batman || []).slice(0, 1),    //... remove extra array
        ...(movies.thriller || []).slice(0, 1),
        ...(movies.spiderman || []).slice(0, 1)
    ];
    return (
        <>
            <Carousel fade style={{ paddingBottom: "70px" }}>
                {carouselMovies.map((m) => (
                    <Carousel.Item key={m.imdbID}>
                        <img className="d-block w-100" style={{ height: "550px" }} src={m.Poster} alt="" />
                    </Carousel.Item>
                ))}
            </Carousel>
        </>
    )
}
export default HomeCarousel;