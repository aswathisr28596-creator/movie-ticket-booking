import { Container } from "react-bootstrap";
import "./UsersDetails.css"


const UsersDetails = () => {

    const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    
    return (
        <Container>
            <h2 className="text-center mb-5 " style={{color:"purple"}}>
                User Details
            </h2>

            <table className="user-table m-auto " >
                <thead style={{backgroundColor: "purple", color:"white"}}>
                    <tr>
                        <th>User</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Password</th>
                    </tr>
                </thead>

                <tbody >
                    {users.map((user, i) => (
                        <tr key={i}>
                            <td> {i + 1}</td>
                            <td> {user.name}</td>
                            <td> {user.email}</td>
                            <td> {user.password}</td>
                        </tr>
                    ))}
                </tbody>

            </table>


        </Container>


    )
}
export default UsersDetails;