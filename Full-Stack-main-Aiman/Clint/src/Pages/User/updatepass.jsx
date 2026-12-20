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
import * as yup from "yup";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../CSs/Login.css";
import Eventhubimage from "../componts/eventhubimage";
import { FaArrowLeft } from "react-icons/fa6";
import { useState } from "react";
import { FaLock } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { resetPasswordThunk } from "../../slice/UserSlice.jsx";

export default function UpdatePassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get reset token from URL
  const { token } = useParams();

  // Get user state from Redux store
  const { isLoading, isError, message } = useSelector((state) => state.user);

  // Prevent displaying previous messages
  const [submitted, setSubmitted] = useState(false);

  // Handle reset password request
  const handleUpdatePassword = async (values, { resetForm }) => {
    setSubmitted(true);

    // Prepare data for the server
    const userData = {
      token: token,
      password: values.password,
    };

    // Send token and new password
    const result = await dispatch(resetPasswordThunk(userData));

    // Check the server response
    if (resetPasswordThunk.fulfilled.match(result)) {
      if (result.payload.message == "Password Updated Successfully!") {
        // Clear form and navigate to login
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
          <Col md="6" className="image-section">
            <Eventhubimage />
          </Col>

          {/* for form column */}
          <Col
            md="6"
            className="d-flex justify-content-center align-items-center bg-light p-4"
          >
            <Container className="forgot-card bg-white p-3">
              {/* Formik form and password validation */}
              <Formik
                initialValues={{
                  password: "",
                  confirmPassword: "",
                }}
                validationSchema={yup.object({
                  password: yup
                    .string()
                    .min(8, "Password must be at least 8 characters")
                    .matches(/[0-9]/, "Password must include a number")
                    .required("Password is required"),

                  confirmPassword: yup
                    .string()
                    .oneOf([yup.ref("password")], "Passwords must match")
                    .required("Confirm password is required"),
                })}
                onSubmit={handleUpdatePassword}
              >
                <Form className="login-form">
                  {/* Lock icon */}
                  <div className="forgot-icon mb-3">
                    <FaLock />
                  </div>

                  <h2 className="fw-bold mb-2">Update your password</h2>

                  <p className="forgot-description mb-4">
                    Create a new password for your EventHub account.
                  </p>

                  {/* New Password */}
                  <FormGroup className="mb-3">
                    <Label>New password</Label>

                    <div className="position-relative">
                      <Field
                        className="form-control pe-5"
                        name="password"
                        type="password"
                        placeholder="Enter your new password"
                      />
                    </div>

                    <small className="password-hint">
                      Use at least 8 characters, including a number.
                    </small>

                    <ErrorMessage
                      name="password"
                      component="div"
                      className="text-danger small mt-1"
                    />
                  </FormGroup>

                  {/* Confirm Password */}
                  <FormGroup className="mb-4">
                    <Label>Confirm new password</Label>

                    <div className="position-relative">
                      <Field
                        className="form-control pe-5"
                        name="confirmPassword"
                        type="password"
                        placeholder="Re-enter your new password"
                      />
                    </div>

                    <ErrorMessage
                      name="confirmPassword"
                      component="div"
                      className="text-danger small mt-1"
                    />
                  </FormGroup>

                  {/* Display invalid link message */}
                  {!token && (
                    <Alert color="danger">Invalid password reset link!</Alert>
                  )}

                  {/* Display server error message */}
                  {submitted && isError && (
                    <Alert color="danger">{message}</Alert>
                  )}

                  {/* Update button and loading spinner */}
                  <FormGroup className="mb-3">
                    <Button
                      type="submit"
                      color="primary"
                      className="w-100"
                      disabled={isLoading || !token}
                    >
                      {isLoading ? <Spinner size="sm" /> : "Update password"}
                    </Button>
                  </FormGroup>

                  {/* Navigate back to login page */}
                  <div className="text-center mt-4">
                    <a href="/login" className="back-login">
                      <FaArrowLeft /> Back to log in
                    </a>
                  </div>
                </Form>
              </Formik>
            </Container>
          </Col>
        </Row>
      </Container>
    </>
  );
}
