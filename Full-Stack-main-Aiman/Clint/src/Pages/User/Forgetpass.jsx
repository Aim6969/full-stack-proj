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
import { CiMail } from "react-icons/ci";
import { FaArrowLeft } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { forgetPasswordThunk } from "../../slice/UserSlice.jsx";

export default function ForgetPassword() {
  // Dispatch Redux actions
  const dispatch = useDispatch();

  // Get user state from Redux store
  const { isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.user,
  );

  // Prevent displaying previous messages
  const [submitted, setSubmitted] = useState(false);

  // Handle forget password request
  const handleForgetPassword = async (values, { resetForm }) => {
    setSubmitted(true);

    // Send email to the server
    const result = await dispatch(forgetPasswordThunk(values));

    // Check the server response
    if (forgetPasswordThunk.fulfilled.match(result)) {
      if (
        result.payload.message ==
        "If the email exists, a reset link will be sent!"
      ) {
        // Clear the form after successful request
        resetForm();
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
              {/* Formik form and email validation */}
              <Formik
                initialValues={{
                  email: "",
                }}
                validationSchema={yup.object({
                  email: yup
                    .string()
                    .email("Invalid email")
                    .required("Email is required"),
                })}
                onSubmit={handleForgetPassword}
              >
                <Form className="login-form">
                  {/* Email icon */}
                  <div className="forgot-icon mb-3">{<CiMail />}</div>

                  <h2 className="fw-bold mb-2">Forgot your password?</h2>

                  <p className="forgot-description mb-4">
                    Enter the email address linked to your account and we'll
                    send you a link to reset your password.
                  </p>

                  {/* Email input field */}
                  <FormGroup className="mb-4">
                    <Label>Email address</Label>

                    <Field
                      className="form-control"
                      name="email"
                      type="email"
                      placeholder="Enter your email address"
                    />

                    {/* Display email validation error */}
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-danger small mt-1"
                    />
                  </FormGroup>

                  {/* Display error message */}
                  {submitted && isError && (
                    <Alert color="danger">{message}</Alert>
                  )}

                  {/* Display success message */}
                  {submitted && isSuccess && (
                    <Alert color="success">{message}</Alert>
                  )}

                  {/* Submit button and loading spinner */}
                  <FormGroup className="mb-3">
                    <Button
                      type="submit"
                      color="primary"
                      className="w-100"
                      disabled={isLoading}
                    >
                      {isLoading ? <Spinner size="sm" /> : "Send reset link"}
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
