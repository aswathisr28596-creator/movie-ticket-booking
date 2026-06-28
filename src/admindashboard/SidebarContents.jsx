import { Link } from "react-router-dom";

const SidebarContents = () => {
    return (
        <>

            <ul className="list-unstyled ">

                <li>
                    <Link
                        to="/adminmovies"
                        className="text-decoration-none text-white "
                    >
                       Add Movies
                    </Link>
                </li>


                <li>
                    <Link
                        to="/usersdetails"
                        className="text-decoration-none text-white "
                    >
                        Users List
                    </Link>
                </li>

                <li>
                    <Link
                        to="/addtheater"
                        className="text-decoration-none text-white  "
                    >
                       Add Theaters
                    </Link>
                </li>

                <li>
                    <Link
                        to="/admintheaterdetails"
                        className="text-decoration-none text-white "
                    >
                       Theater Details</Link>
                </li>

                 <li>
                    <Link
                        to="/nowshowingmovies"
                        className="text-decoration-none text-white "
                    >
                       Now showing Movies</Link>
                </li>

                 <li>
                    <Link
                        to="/comingsoonmovies"
                        className="text-decoration-none text-white "
                    >
                       Coming Soon Movies</Link>
                </li>
            </ul>
        </>
    )
}
export default SidebarContents;