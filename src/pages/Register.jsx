import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import Swal from "sweetalert2";

const Register = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showPass, setShow] = useState(false);
  const [error, setError] = useState("");
  // console.log(location);
  const { createUser, setPassError, user, updateProfile } =
    useContext(AuthContext);
  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const photo = e.target.photo.value;

    setError("");
    setPassError("");
    const pass = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!pass.test(password)) {
      setPassError(
        "Password should at least one uppercase and one lower case and special character"
      );
      return;
    }

    createUser(email, password)
      .then((result) => {
        // console.log(result.user);

        Swal.fire({
          title: "Account Created",
          text: `Welcome !`,
          icon: "success",
          confirmButtonText: "OK",
        });
        updateProfile({
          displayName: name,
          photoURL: photo,
        });
        e.target.reset();

        navigate(location?.state ? location.state : "/");
      })
      .catch((error) => {
        setError(error.message);
        Swal.fire({
          title: "Something Wrong",
          text: `${error}`,
          icon: "warning",
          confirmButtonText: "OK",
        });
      });

    // console.log(name, email, password, photo);
  };
  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold  text-2xl text-center">
          Register your account
        </h2>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            {/* name */}
            <label className="label">Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Name"
            />
            {/* photoUrl */}
            <label className="label">Photo URL</label>
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="photo-url"
            />
            {/* email */}
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
            />
            {/* password */}
            <label className="label">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Password"
            />

            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>
            <p className="text-center font-semibold pt-5">
              Already have an account?{" "}
              <Link className="text-blue-500" to="/auth/login">
                Login
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Register;
