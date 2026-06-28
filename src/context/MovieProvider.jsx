import axios from "axios";
import { createContext, useEffect, useState } from "react";



export const MovieContext = createContext();

const MovieProvider = ({ children }) => {


 //Fetched Movies
    const [movies, setmovies] = useState({});

    const categories = ["thriller", "comedy", "action", "batman", "avengers", "spiderman"];

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const data = {}            //create empty object
                for (let category of categories) {
                    const response = await axios.get(`https://www.omdbapi.com/?s=${category}&apikey=c77a2e29`);   //s = Search.  returns many movies       template literal in JavaScript.
                    data[category] = response.data.Search || [];
                }
                setmovies(data)   //the data is Object of arrays of objects. ie,{ Batman: [...],   Comedy: [...],  Action: [...]}
            } catch (error) {
                console.log(error)
            }
        }
        fetchMovies();
    }, []);



//Favorites
    const [favorites, setFavorites] = useState(() => {    //lazy initialization

        const stored = sessionStorage.getItem("favorites") //This is used for loading previously saved data when the app starts (getItem ->for READ data)

        return stored ? JSON.parse(stored) : [];        //JSON.parse for string to array, Because browser storage (sessionStorage / localStorage) only stores data as strings.
    });

    useEffect(() => {      //useEffect runs after state updates. ie, favorites
        sessionStorage.setItem("favorites", JSON.stringify(favorites))  //setItem means Stores data in sessionStorage (SAVE data).sessionStorage.setItem accepts only string values, thats why stringify.
    }, [favorites])         //"favorites" is key and key must be string

    const addToFavorite = (movie) => {
        console.log("Clicked:", movie);
        const exist = favorites.find((m) => m.imdbID === movie.imdbID)
        if (!exist) {
            setFavorites([...favorites, movie])
        }
    };

    const getTotalFavorite = () => {
        return favorites.length;
    }

    const removeFromFavorite = (id) => {
        setFavorites(favorites.filter((m) => m.imdbID !== id))
    }



//Home Movies
    const [homeMovies, setHomeMovies] = useState(() => {

        try {
            const stored = localStorage.getItem("homeMovies");

            return stored ? JSON.parse(stored) : [];

        } catch (error) {
            console.log(error);

            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("homeMovies", JSON.stringify(homeMovies))
    }, [homeMovies]);


//Search Movies
    const [search, setSearch] = useState("");

    const allMovies = Object.values(movies).flat();

    const searchedMovie = allMovies.filter((movie) =>
        movie.Title &&
        movie.Title.toLowerCase().includes(search.toLowerCase()));    //This is called short-circuit evaluation.


//Theaters
    const [theaters, setTheaters] = useState(() => {
    try {
        const stored = localStorage.getItem("theaters");

        return stored ? JSON.parse(stored) : [];

    } catch (error) {
        console.log(error);
        
        return [];
    }
});

    useEffect(()=>{
        localStorage.setItem("theaters", JSON.stringify(theaters));
    },[theaters])


    return (
        <>
            <MovieContext.Provider value={{
                categories,
                movies,
                search,
                setSearch,
                searchedMovie,
                addToFavorite,
                favorites,
                getTotalFavorite,
                removeFromFavorite,
                theaters,
                setTheaters,
                homeMovies,
                setHomeMovies
            }}
            >
                {children}
            </MovieContext.Provider>
        </>
    )
}
export default MovieProvider;

















