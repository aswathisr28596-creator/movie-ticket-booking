import { useFormik } from "formik";
import { useContext } from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import * as Yup from 'yup'
import { AuthContext } from "../context/AuthProvider";
import ButtonBtn from "../components/ButtonBtn";
import './Login.css'

const Login = () => {

    const { login } = useContext(AuthContext)
    const navigate = useNavigate();



    const formik = useFormik({         //useFormik- A hook, Manages form state (values, errors, submit)
        initialValues: {         //Stores input values         instead of this--> const registerData = { ... }               
            // ✔ Initial empty state
            email: '',
            password: '',

        },
        validationSchema: Yup.object({      //Yup -Used for validation rules   ,  👉 This replaces your manual validation (checkValidity())

            email: Yup.string().email("Invalid Email").required("Required"),

            password: Yup.string()
                .required("Required")
                .min(6)
                .matches(/[a-z]/)
                .matches(/[A-Z]/)
                .matches(/[!@#$%^&*]/),

        }),

        onSubmit: (values) => {

            const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];

            const emailExist = registeredUsers.find((user) => user.email === values.email);

            const matchedUser = registeredUsers.find((user) =>
                user.email.trim().toLowerCase() === values.email.trim().toLowerCase()
                &&
                user.password === values.password)

            if (!emailExist) {
                alert("Please Register");
                navigate('/register');
                return;
            }

            if (matchedUser) {
                // localStorage.setItem("currentUser", JSON.stringify(matchedUser))

                login(matchedUser);

                if (matchedUser.role === "admin") {

                    navigate("/adminhome");

                } else {

                    navigate("/");

                }

            } else {
                alert("Invalid Credentials")
            }

        }
    })


    return (
        <>
            <Container className="d-flex justify-content-center p-5">
                <Card className="p-5 shadow">
                    <Row >
                        {/* instead of- onsubmit="handleSubmit(event)" */}
                        <form onSubmit={formik.handleSubmit}>

                            <Col className="d-flex align-items-center mb-5 ">
                                <label htmlFor="" className="form-label">Email</label>
                                <input type="email"
                                    name="email"
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.email}
                                    className="form-input"

                                />
                                {formik.touched.email && formik.errors.email && (
                                    <div style={{ color: "red" }}>
                                        {formik.errors.email}
                                    </div>
                                )}
                            </Col>
                            <Col className="d-flex align-items-center mb-5 ">
                                <label htmlFor="" className="form-label">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.password}
                                    className="form-input"
                                />
                                {formik.touched.password && formik.errors.password && (
                                    <div style={{ color: "red" }}>
                                        {formik.errors.password}
                                    </div>
                                )}
                            </Col>

                            <Col className="d-flex justify-content-center">
                                {/* <button  type="submit" >
                        Submit
                        </button> */}

                                <ButtonBtn
                                    text="Submit"
                                    type="submit"
                                />
                            </Col>
                        </form>
                    </Row>
                </Card>
            </Container>


        </>
    )
}
export default Login;