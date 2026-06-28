import { Button, Container, Form, Image, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import movielogo from '../assets/images/movielogo.png'
import './Header.css'
import { useContext, useState } from "react";
import { MovieContext } from "../context/MovieProvider";
import ButtonBtn from "./ButtonBtn";
import { AuthContext } from "../context/AuthProvider";

const Header = () => {
  const { search, setSearch, getTotalFavorite } = useContext(MovieContext)

  const { logout, user } = useContext(AuthContext)

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();
  }

  const handleLogout = () => {
    logout()
    navigate('/login');
  }

  return (
    <>

      <Navbar expand="lg" className="bg-body-tertiary fixed-top ">
        <Container fluid>
          <Navbar.Brand as={Link} to='/'>
            <Image src={movielogo} alt='logo' className='logo' />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: '100px' }}
              navbarScroll
            >
              <Nav.Link as={Link} to='/'>Home</Nav.Link>
              
              <Nav.Link as={Link} to='/theaterdetails'>Theaters</Nav.Link>
             
            </Nav>
            <Form className="d-flex" onSubmit={handleSubmit}>
              <Form.Control
                type="search"
                onChange={(e) => setSearch(e.target.value)}
                value={search}
                placeholder="Search for movies, cinimas and more"
                className="me-2"
                aria-label="Search"
              />

              <Button
                variant="outline-secondary"
                as={Link}
                to="/favoritemovie">Favorites({getTotalFavorite()})</Button>
            </Form>

            <div>

     {/* Account based on role */}
     <div>
     
              {user && (<span style={{ color: "purple" }}>
                <b>{user.role === "admin" ? "Welcome Admin" : `Welcome ${user.name}`}</b>
         

                {user.role === "admin" && (
                  <Link
                    to="/adminhome"
                    style={{
                      marginLeft: "10px",
                      textDecoration: "none"
                    }}
                  >
                    Admin Panel
                  </Link>
                )}
              </span>)}
              </div>

              <NavDropdown title="Account" id="basic-nav-dropdown">
                {!user && (
                  <>
                    <NavDropdown.Item as={Link} to='/login'>Login</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to='/register'>Register</NavDropdown.Item>
                  </>
                )}
                {user && (
                  <>
                    <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
                    {/* <NavDropdown.Item  >Logout</NavDropdown.Item> */}
                    <NavDropdown.Item as={Link} to='/profile'>Profile</NavDropdown.Item>
                  </>
                )}
              </NavDropdown>

            </div>

          </Navbar.Collapse>
        </Container>
      </Navbar>

    </>
  )
}
export default Header;