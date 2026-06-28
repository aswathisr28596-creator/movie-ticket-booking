import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import { Card, ListGroup } from "react-bootstrap";

const Profile = () => {
    const {user} = useContext(AuthContext)
    return (
        <>
            <Card style={{ width: '28rem' }} className="border-0 mx-auto">
                <Card.Title><h3><b>Your Profile</b></h3></Card.Title>
                {/* <Card.Img variant="top" src="src/assets/images/images.jpeg" className="w-75" /> */}
                {/* <Card.Body> */}

                {/* <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text> */}
                {/* </Card.Body> */}
                <ListGroup className="list-group-flush">
                    <ListGroup.Item>Your Name: <h4>{user.name}</h4></ListGroup.Item>
                    <ListGroup.Item>Your Email: <h4>{user.email}</h4></ListGroup.Item>
                </ListGroup>
                {/* <Card.Body>
        <Card.Link href="#">Card Link</Card.Link>
        <Card.Link href="#">Another Link</Card.Link>
      </Card.Body> */}
            </Card>

        </>
    )
}
export default Profile;