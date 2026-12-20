import {
  Button,
  Container,
  FormGroup,
  Label,
  Row,
  Col,
  Alert,
} from "reactstrap";
import { ErrorMessage, Field, Formik, Form } from "formik";
import * as yup from "yup";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/Login.css";
import { Nav, NavItem, NavLink } from "reactstrap";
import Eventhubimage from "../componts/eventhubimage";
import { loginthunk } from "../../slice/UserSlice.jsx";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
export default function Login() {
  const { isLoading, isError, message } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handlelogin = async (values, { resetForm }) => {
    const result = await dispatch(loginthunk(values));

    if (loginthunk.fulfilled.match(result)) {
      if (result.payload.message == "admin Login success") {
        resetForm();
        navigate("/AdminDashboard", { replace: true });
      } else if (result.payload.message == "user Login success") {
        resetForm();
        navigate("/home", { replace: true });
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
              {isError && <Alert color="danger">{message}</Alert>}

              {/* Back to Home */}
              <div className="mb-4 text-start"></div>
              <Nav tabs justified className="login-tabs mb-5">
                <NavItem>
                  <NavLink tag={Link} to="/login" active>
                    Log in
                  </NavLink>
                </NavItem>

                <NavItem>
                  <NavLink tag={Link} to="/register">
                    Sign up
                  </NavLink>
                </NavItem>
              </Nav>

              <Formik
                initialValues={{
                  email: "",
                  password: "",
                }}
                validationSchema={yup.object({
                  email: yup
                    .string()
                    .email("Invalid email")
                    .required("Email is required"),

                  password: yup
                    .string()
                    .min(6, "Password must be at least 6 characters")
                    .required("Password is required"),
                })}
                onSubmit={handlelogin}
              >
                <Form className="login-form">
                  <h2 className="fw-bold">Welcome back</h2>

                  <h6 className="text-muted mb-5">
                    Log in to discover and book your next event.
                  </h6>

                  <FormGroup className="mb-4">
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

                  <div className="d-flex justify-content-between align-items-center mb-5">
                    <Label className="d-flex align-items-center gap-2 mb-0">
                      <input type="checkbox" defaultChecked />
                      Remember me
                    </Label>

                    <a href="/Forgetpassword" className="forgot-link">
                      Forgot password?
                    </a>
                  </div>

                  <FormGroup>
                    <Button
                      type="submit"
                      color="primary"
                      className="w-100"
                      disabled={isLoading}
                    >
                      {isLoading ? "Logging in..." : "Log in"}
                    </Button>
                  </FormGroup>
                </Form>
              </Formik>
            </Container>
          </Col>
        </Row>
      </Container>
    </>
  );
}
