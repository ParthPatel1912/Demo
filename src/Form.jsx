import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function Formm() {
  const FILE_SIZE = 2 * 1024 * 1024; // 2MB
  const SUPPORTED_FORMATS = ["image/jpg", "image/jpeg", "image/png"];

  const validationSchema = Yup.object({
    fullName: Yup.string().required("Full Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Minimum 6 characters")
      .required("Password is required"),
    age: Yup.number().min(18, "Must be 18+").required("Age is required"),
    dob: Yup.date().required("Date of Birth is required"),
    gender: Yup.string().required("Select gender"),
    skills: Yup.array().min(1, "Select at least one skill"),
    country: Yup.string().required("Country is required"),
    terms: Yup.boolean().oneOf([true], "Accept terms"),
    about: Yup.string().required("About is required"),
    profileImage: Yup.mixed()
      .required("Image is required")
      .test(
        "fileSize",
        "File too large (max 2MB)",
        (value) => value && value.size <= FILE_SIZE,
      )
      .test(
        "fileFormat",
        "Unsupported format",
        (value) => value && SUPPORTED_FORMATS.includes(value.type),
      ),
  });
  return (
    <div style={{ width: "400px", margin: "40px auto" }}>
      <h2>Interview Form (Formik)</h2>

      <Formik
        initialValues={{
          fullName: "",
          email: "",
          password: "",
          age: "",
          dob: "",
          gender: "",
          skills: [],
          country: "",
          terms: false,
          about: "",
          profileImage: null,
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          console.log("Form Data:", values);
          console.log("Image file:", values.profileImage);
          alert("Form submitted successfully!");
        }}
      >
        {(formik) => (
          <Form>
            {/* Text */}
            <div>
              <label>Full Name</label>
              <Field type="text" name="fullName" />
              <ErrorMessage name="fullName" component="div" className="error" />
            </div>

            {/* Email */}
            <div>
              <label>Email</label>
              <Field type="email" name="email" />
              <ErrorMessage name="email" component="div" className="error" />
            </div>

            {/* Password */}
            <div>
              <label>Password</label>
              <Field type="password" name="password" />
              <ErrorMessage name="password" component="div" className="error" />
            </div>

            {/* Number */}
            <div>
              <label>Age</label>
              <Field type="number" name="age" />
              <ErrorMessage name="age" component="div" className="error" />
            </div>

            {/* Date */}
            <div>
              <label>Date of Birth</label>
              <Field type="date" name="dob" />
              <ErrorMessage name="dob" component="div" className="error" />
            </div>

            {/* Radio */}
            <div>
              <label>Gender</label>
              <div>
                <label>
                  <Field type="radio" name="gender" value="male" /> Male
                </label>
                <label>
                  <Field type="radio" name="gender" value="female" /> Female
                </label>
              </div>
              <ErrorMessage name="gender" component="div" className="error" />
            </div>

            {/* Checkbox group */}
            <div>
              <label>Skills</label>
              <div>
                <label>
                  <Field type="checkbox" name="skills" value="React" /> React
                </label>
                <label>
                  <Field type="checkbox" name="skills" value="Node" /> Node
                </label>
                <label>
                  <Field type="checkbox" name="skills" value="JavaScript" />{" "}
                  JavaScript
                </label>
              </div>
              <ErrorMessage name="skills" component="div" className="error" />
            </div>

            {/* Dropdown */}
            <div>
              <label>Country</label>
              <Field as="select" name="country">
                <option value="">Select</option>
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
              </Field>
              <ErrorMessage name="country" component="div" className="error" />
            </div>

            {/* Textarea */}
            <div>
              <label>About You</label>
              <Field as="textarea" name="about" />
              <ErrorMessage name="about" component="div" className="error" />
            </div>

            {/* Profile Image */}
            <div>
              <label>Profile Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.currentTarget.files[0];
                  formik.setFieldValue("profileImage", file);
                }}
              />
              <ErrorMessage
                name="profileImage"
                component="div"
                className="error"
              />
            </div>

            {/* Terms */}
            <div>
              <label>
                <Field type="checkbox" name="terms" /> Accept Terms
              </label>
              <ErrorMessage name="terms" component="div" className="error" />
            </div>

            <button type="submit">Submit</button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
