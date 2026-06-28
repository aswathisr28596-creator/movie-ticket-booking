import { useFormik } from "formik";
import { useContext } from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import * as Yup from 'yup'
import { AuthContext } from "../context/AuthProvider";
import ButtonBtn from "../components/ButtonBtn";
import './Login.css'

const Register = () => {

    const { register } = useContext(AuthContext)

    const navigate = useNavigate()

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
        },

        validationSchema: Yup.object({
            name: Yup.string()
                .required("Name is required"),
            email: Yup.string()
                .email("Invalid Email")
                .required("Email is required"),

            password: Yup.string()
                .required("Password is required")
                .min(6, "Minimum 6 characters")
                .matches(/[a-z]/, "Must include lowercase")
                .matches(/[A-Z]/, "Must include uppercase")
                .matches(/[!@#$%^&*]/, "Must include special character"),
        }),


        onSubmit: (values) => {
            const user = {
                name: values.name,
                email: values.email,
                password: values.password,
                role: "user",
            };

            const success = register(user);
            if (success) {
                alert("Registered Successfully!");
                navigate('/login');
            }
        }

    });

    return (
        <Container className="py-5 d-flex justify-content-center">
            <Card className="p-5 shadow">
                <Row>

                    <form onSubmit={formik.handleSubmit}>

                        <Col className="d-flex align-items-center mb-5 ">
                            <label htmlFor="" className="form-label">Name</label>
                            <input
                                type="text"
                                name="name"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.name}
                                className="form-input"
                            />
                            {formik.touched.name && formik.errors.name && (
                                <div style={{ color: "red" }}>
                                    {formik.errors.name}
                                </div>
                            )}
                        </Col>

                        <Col className="d-flex align-items-center mb-5 ">
                            <label htmlFor="" className="form-label">Email</label>
                            <input
                                type="email"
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

                            <ButtonBtn
                                text="Submit"
                                type="submit"
                            />
                        </Col>
                    </form>


                </Row>
            </Card>
        </Container>
    );
};

export default Register;