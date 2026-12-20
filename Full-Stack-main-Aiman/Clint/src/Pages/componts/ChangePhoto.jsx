import { Formik, Form, Field, ErrorMessage } from "formik";
import { FaUserEdit } from "react-icons/fa";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { updatePhotoThunk } from "../../slice/UserSlice.jsx";

import {
  Modal,
  ModalBody,
  FormGroup,
  Label,
  Button,
  Spinner,
} from "reactstrap";

export default function ChangePhoto({ isOpen, toggle }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const isLoading = useSelector((state) => state.user.isLoading);
  const dispatch = useDispatch();

  const initialUserValues = {
    ProfilePic: currentUser.ProfilePic,
  };

  // Update Profile Photo
  const handleUpdatePhoto = async (values, { resetForm }) => {
    const userData = {
      _id: currentUser._id,
      ProfilePic: values.ProfilePic,
    };

    const result = await dispatch(updatePhotoThunk(userData));

    if (
      updatePhotoThunk.fulfilled.match(result) &&
      result.payload.message == "Profile Photo Updated Successfully!"
    ) {
      resetForm();
      toggle();
    } else {
      alert(
        result.payload?.message ||
          result.payload ||
          "Profile Photo Update Failed!",
      );
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} toggle={toggle} centered className="p-4">
        <div className="p-2">
          <ModalBody>
            <div className="row">
              <div className="col">
                <h4 className="fw-bold">Change Photo</h4>
              </div>

              <div className="col d-flex justify-content-end">
                <FaUserEdit size={25} />
              </div>
            </div>

            <hr />

            <Formik
              initialValues={initialUserValues}
              enableReinitialize
              validationSchema={yup.object({
                ProfilePic: yup
                  .string()
                  .url("Enter a valid image URL")
                  .matches(/^https:\/\//i, "Image URL must use HTTPS")
                  .required("Profile picture is required"),
              })}
              onSubmit={handleUpdatePhoto}
            >
              {({ resetForm }) => {
                // Close Modal
                const handleClose = () => {
                  resetForm();
                  toggle();
                };

                return (
                  <Form>
                    {/* Profile Picture */}
                    <div className="text-center p-2">
                      <img
                        src={currentUser.ProfilePic}
                        alt="Profile"
                        className="rounded-circle"
                        style={{
                          width: "100px",
                          height: "100px",
                          objectFit: "cover",
                        }}
                      />
                    </div>

                    {/* Profile Picture URL */}
                    <FormGroup className="p-1">
                      <Label className="p-1">Profile Picture URL</Label>

                      <Field
                        type="text"
                        name="ProfilePic"
                        placeholder="Enter your profile picture URL"
                        className="form-control"
                      />

                      <ErrorMessage
                        name="ProfilePic"
                        component="span"
                        className="text-danger"
                      />
                    </FormGroup>

                    <div className="row">
                      <div className="col p-2 d-flex justify-content-start">
                        <Button
                          color="secondary"
                          type="button"
                          onClick={handleClose}
                          disabled={isLoading}
                        >
                          CANCEL
                        </Button>
                      </div>

                      <div className="col p-2 d-flex justify-content-end">
                        <Button
                          color="primary"
                          type="submit"
                          disabled={isLoading}
                        >
                          {isLoading ? (
                            <Spinner size="sm" />
                          ) : (
                            <>
                              UPDATE &nbsp; <FaUserEdit />
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </Form>
                );
              }}
            </Formik>
          </ModalBody>
        </div>
      </Modal>
    </>
  );
}
