import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Toast from "../../layouts/Toast";
import type { ToastType } from "../../layouts/Toast";

const validationSchema = Yup.object({
  name: Yup.string()
    .min(3, "Must be at least 3 characters")
    .required("Full name is required"),

  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),

  password: Yup.string()
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{7,}$/,
      "Password must be at least 7 characters and include uppercase, lowercase, number, and special character"
    )
    .required("Password is required"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});


const Register = () => {

  const [toast, setToast] = useState<{ type: ToastType; message: string } | null>(null)
  const [emailError, setEmailError] = useState("");

  const handleValidationErrors = (errors: any) => {
    setEmailError("");

    if (!errors) {
      return;
    }

    if (Array.isArray(errors)) {
      const emailEntry = errors.find(
        (entry) =>
          (entry?.field && entry.field.toLowerCase() === "email") ||
          (entry?.param && entry.param.toLowerCase() === "email")
      );
      if (emailEntry) {
        setEmailError(
          emailEntry.message || emailEntry.msg || emailEntry.error || String(emailEntry)
        );
        return;
      }

      if (errors.length && typeof errors[0] === "string") {
        setEmailError(errors[0]);
      }
      return;
    }

    const emailKey =
      Object.keys(errors).find((key) => key.toLowerCase() === "email") || null;
    if (emailKey) {
      const value = errors[emailKey];
      setEmailError(typeof value === "string" ? value : JSON.stringify(value));
    }
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try{
      const response = await fetch(import.meta.env.VITE_API_URL + '/auth/register', {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify(values)
      });

      const data = await response.json();
      if(response.ok) {
        setToast({type: "success", message: "Registration successful! "});
        console.log({message: "Registration successful! ", data: data.data});
      }
      else if(response.status == 500) {
        setToast({type: "error", message: "something went wrong!"});
        console.log({message: "something went wrong!", data: {}});
      } else if(response.status == 422) {
        handleValidationErrors(data.errors);
        setToast({type: "warning", message: data.errors[0]});
        console.log({message: "Validation Errors!", data: data.errors});
      }
    } catch(error) {
      setToast({type: "error", message: "server error!"});
      console.log({message: "server error!", data: error});
    }
    finally {
      setSubmitting(false);
    }
  };

  return (
      <>
        <div>
          {toast && <Toast type={toast.type} message={toast.message}/>}
        </div>
        <main className="login-page">
          <div className="login-shell">
            <div className="login-visual">
              <img
                className="login-visual-image"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhMkOQ5ZNh7LZTrDR9wdH-aGsHLgTwahWAihqFzY9Zwg9L8jbS1dZVcXWwntozEsbobFCNZ3qxGN7h_XeOXe4Y4CQZ-ThxULx0lD-ufBMxQzOyDizgtprSinn96GTeMWxYpzBWk21-U0rUP1v_HVGteQtFYL90I3febfx87L2_hIVecMXEvPZcl6kDAu8xAstTCnTkdvuTZvhfERHDaULq_RP6eulHMLTdB9xyhdvklrb2vG5mpewO7qewux_PTXyXBGFJxpORosw"
                alt="Notebook and pen representing planning and organization"
              />
              <div className="login-visual-overlay"></div>
              <div className="login-visual-copy">
                <a href="/home" className="brand-row" >
                  <div className="brand-icon">
                    <span className="material-symbols-outlined icon-sm">account_balance_wallet</span>
                  </div>
                  <span className="brand-name" style={{color: "#fff", fontWeight: 600}}>SpendTracker</span>
                </a>
                <h2 className="login-visual-title">
                  Start your journey, <br />
                  <span className="text-primary">build better habits.</span>
                </h2>
                <p className="login-visual-text">
                  Create an account to get personalized insights, budgeting tools, and automated savings that grow with you.
                </p>
              </div>
            </div>
            

            <div className="login-content">
              <div className="brand-row mobile">
                <div className="brand-icon">
                  <span className="material-symbols-outlined icon-sm">account_balance_wallet</span>
                </div>
                <span className="brand-name">SpendTracker</span>
              </div>

              <div className="login-heading">
                <h2>Create Account</h2>
                <p>Join thousands of people improving their finances every day.</p>
              </div>
              <Formik
                initialValues={{
                  name: "",
                  email: "",
                  password: "",
                  confirmPassword: "",
                }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting }) => (
                  <Form className="login-form">
                    <div className="form-field">
                      <label htmlFor="name">Full name</label>
                      <Field
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Jane Doe"
                      />
                      <ErrorMessage name="name" component="span" className="error" />
                    </div>

                    <div className="form-field">
                      <label htmlFor="email">Email address</label>
                      <Field
                        id="email"
                        name="email"
                        type="text"
                        autoComplete="email"
                        placeholder="user@example.com"
                      />
                      {emailError && <span className="error">{emailError}</span>}
                      <ErrorMessage name="email" component="span" className="error" />
                    </div>

                    <div className="form-field">
                      <label htmlFor="password">Password</label>
                      <Field
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="••••••••"
                      />
                      <ErrorMessage name="password" component="span" className="error" />
                    </div>

                    <div className="form-field">
                      <label htmlFor="confirmPassword">Confirm password</label>
                      <Field
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        placeholder="••••••••"
                      />
                      <ErrorMessage
                        name="confirmPassword"
                        component="span"
                        className="error"
                      />
                    </div>

                    <button className="btn-submit" type="submit" disabled={isSubmitting}>
                      Create Account
                    </button>
                  </Form>
                )}
              </Formik>

              <div className="divider">
                <span>Or continue with</span>
              </div>

              <div className="social-grid">
                <a className="social-btn" href="#">
                  <svg aria-hidden="true" className="social-icon" viewBox="0 0 24 24">
                    <path
                      d="M12.0003 20.45c4.6667 0 8.45-3.7833 8.45-8.45 0-4.6667-3.7833-8.45-8.45-8.45-4.6667 0-8.45 3.7833-8.45 8.45 0 4.6667 3.7833 8.45 8.45 8.45Z"
                      fill="#fff"
                      fillOpacity="0"
                    ></path>
                    <path
                      d="M20.5 12c0-.58-.05-1.15-.15-1.7H12v3.21h4.78c-.2 1.12-.83 2.07-1.79 2.71v2.25h2.9c1.7-1.57 2.68-3.88 2.68-6.47Z"
                      fill="#4285F4"
                    ></path>
                    <path
                      d="M12 20.5c2.32 0 4.27-.77 5.69-2.09l-2.9-2.25c-.77.52-1.76.82-2.79.82-2.22 0-4.1-1.5-4.77-3.52H4.26v2.27C5.69 18.57 8.65 20.5 12 20.5Z"
                      fill="#34A853"
                    ></path>
                    <path
                      d="M7.23 13.46c-.17-.51-.27-1.06-.27-1.63s.1-1.12.27-1.63V7.93H4.26C3.68 9.09 3.35 10.4 3.35 12c0 1.6.33 2.91.91 4.07l2.97-2.61Z"
                      fill="#FBBC05"
                    ></path>
                    <path
                      d="M12 6.82c1.26 0 2.39.43 3.28 1.28l2.46-2.46C16.27 4.25 14.32 3.35 12 3.35c-3.35 0-6.31 1.93-7.74 4.8l2.97 2.61c.67-2.02 2.55-3.52 4.77-3.52Z"
                      fill="#EA4335"
                    ></path>
                  </svg>
                  <span>Google</span>
                </a>
                <a className="social-btn" href="#">
                  <svg aria-hidden="true" className="social-icon" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10Z" fill="none" stroke="none"></path>
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.78.81 0 1.91-.76 3.39-.67 1.48.09 2.58.69 3.32 1.76-2.88 1.74-2.39 5.25.32 6.36-.67 1.76-1.61 3.5-2.11 4.74Zm-2.73-15.03c.57-1.39 2.21-2.12 3.36-2.25.29 1.63-1.01 3.25-2.48 3.37-1.29.13-2.61-1.34-2.19-2.93 1.31 1.81 1.31 1.81 1.31 1.81Z"></path>
                  </svg>
                  <span>Apple</span>
                </a>
              </div>

              <p className="login-footer-text">
                Already have an account?{" "}
                <a className="link-primary" href="/auth/login">
                  Log in
                </a>
              </p>
            </div>
          </div>
        </main>
      </>
  );
};

export default Register;
