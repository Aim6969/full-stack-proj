import {
  Button,
  Container,
  FormGroup,
  Label,
  Row,
  Col,
  Spinner,
  Alert,
} from "reactstrap";

import { ErrorMessage, Field, Formik, Form } from "formik";
import { Nav, NavItem, NavLink } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";
import * as yup from "yup";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/Login.css";
import Eventhubimage from "../componts/eventhubimage";
import { registerThunk } from "../../slice/UserSlice.jsx";
export default function Register() {
  const { isLoading, isError, message } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRegister = async (values, { resetForm }) => {
    const result = await dispatch(registerThunk(values));

    if (registerThunk.fulfilled.match(result)) {
      if (result.payload.message == "New user added!..") {
        resetForm();
        navigate("/login", { replace: true });
      }
    }
  };

  return (
    <>
      <Container fluid className="p-0">
        <Row className="g-0 min-vh-100">
          {/* for image column */}
          <Col md="7" className="image-section">
            <Eventhubimage />
          </Col>

          {/* for form column */}
          <Col
            md="5"
            className="d-flex justify-content-center align-items-start bg-light p-4"
          >
            <Container className="login-card bg-white p-4">
              {/* Login / Sign up tabs */}
              <Nav tabs justified className="login-tabs mb-4">
                <NavItem>
                  <NavLink tag={Link} to="/login">
                    Log in
                  </NavLink>
                </NavItem>

                <NavItem>
                  <NavLink tag={Link} to="/register" active>
                    Sign up
                  </NavLink>
                </NavItem>
              </Nav>

              <Formik
                initialValues={{
                  fullname: "",
                  email: "",
                  phonenumber: "",
                  password: "",
                }}
                validationSchema={yup.object({
                  fullname: yup.string().required("Full name is required"),

                  email: yup
                    .string()
                    .email("Invalid email")
                    .required("Email is required"),

                  phonenumber: yup
                    .string()
                    .matches(/^[0-9]+$/, "Enter a valid phone number")
                    .required("Phone number is required"),

                  password: yup
                    .string()
                    .min(6, "Password must be at least 6 characters")
                    .required("Password is required"),
                })}
                onSubmit={handleRegister}
              >
                <Form className="login-form">
                  <h2 className="fw-bold">Create your account</h2>

                  <h6 className="text-muted mb-4">
                    Sign up to discover and book your next event.
                  </h6>

                  {/* Full Name */}
                  <FormGroup className="mb-3">
                    <Label>Full Name</Label>

                    <Field
                      className="form-control"
                      name="fullname"
                      type="text"
                      placeholder="Enter your full name"
                    />

                    <ErrorMessage
                      name="fullname"
                      component="div"
                      className="text-danger"
                    />
                  </FormGroup>

                  {/* Email */}
                  <FormGroup className="mb-3">
                    <Label>Email address</Label>

                    <Field
                      className="form-control"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                    />

                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-danger"
                    />
                  </FormGroup>

                  {/* Phone Number */}
                  <FormGroup className="mb-3">
                    <Label>Phone Number</Label>

                    <Field
                      className="form-control"
                      name="phonenumber"
                      type="tel"
                      placeholder="Enter your phone number"
                    />

                    <ErrorMessage
                      name="phonenumber"
                      component="div"
                      className="text-danger"
                    />
                  </FormGroup>

                  {/* Password */}
                  <FormGroup className="mb-4">
                    <Label>Password</Label>

                    <Field
                      className="form-control"
                      name="password"
                      type="password"
                      placeholder="Enter your password"
                    />

                    <ErrorMessage
                      name="password"
                      component="div"
                      className="text-danger"
                    />
                  </FormGroup>

                  {/* Sign up Button */}
                  <FormGroup>
                    <Button
                      type="submit"
                      color="primary"
                      className="w-100"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Spinner size="sm" className="me-2">
                            &nbsp;
                          </Spinner>
                        </>
                      ) : (
                        <>
                          Sign up &nbsp; <FaUserPlus />
                        </>
                      )}
                    </Button>
                  </FormGroup>

                  {isError && <Alert color="danger">{message}</Alert>}
                </Form>
              </Formik>
            </Container>
          </Col>
        </Row>
      </Container>
    </>
  );
}
