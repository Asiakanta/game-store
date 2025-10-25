import React, { useContext, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import Swal from "sweetalert2";

const Login = () => {
  const [showPass, setshow] = useState(false);
  const [error, setError] = useState("");
  const emailref = useRef();
  const location = useLocation();
  const navigate = useNavigate();
  const { loginUser, loginWithGoogle } = useContext(AuthContext);

  const login = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    setError("");
    loginUser(email, password)
      .then((currentuser) => {
        const user = currentuser.user;
        Swal.fire({
          title: "Login Successful!",
          text: `Welcome back, ${user.email}!`,
          icon: "success",
          confirmButtonText: "OK",
        });
        e.target.reset();
        navigate(location?.state ? location.state : "/");
      })
      .catch((error) => {
        setError(error.message);
        Swal.fire({
          title: "Oops",
          text: `${error.message}`,
          icon: "warning",
          confirmButtonText: "OK",
        });
      });
  };

  const loginGoogle = () => {
    loginWithGoogle().then((res) => {
      const user = res.user;
      Swal.fire({
        title: "Login Successful!",
        text: `Welcome back, ${user.email}!`,
        icon: "success",
        confirmButtonText: "OK",
      });
      navigate(location?.state ? location.state : "/");
    });
  };

  // ✅ Handle forget password
  const handleForgetPassword = () => {
    const email = emailref.current.value;

    navigate("/auth/forgetpassword", { state: { email } });
  };

  return (
    <div className="flex justify-center min-h-screen items-center ">
      <div className="card bg-white text-black w-full max-w-sm shadow-2xl py-6 px-4">
        <h2 className="font-semibold text-2xl text-center mb-4">
          Login to Your Account
        </h2>

        <div className="card-body">
          <form onSubmit={login} className="fieldset">
            <label className="label">Email</label>
            <input
              ref={emailref}
              name="email"
              type="email"
              className="input input-bordered w-full text-black"
              placeholder="Email"
              required
            />

            <label className="label">Password</label>
            <input
              name="password"
              type="password"
              className="input input-bordered w-full text-black"
              placeholder="Password"
              required
            />

            {/* Forgot password */}
            <div className="mt-2 text-right">
              <button
                type="button"
                onClick={handleForgetPassword}
                className="link link-hover text-blue-400 text-sm"
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-4">
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-4">
            <div className="border-t border-gray-600 flex-grow"></div>
            <span className="mx-2 text-gray-400 text-sm">OR</span>
            <div className="border-t border-gray-600 flex-grow"></div>
          </div>

          {/* Google Login Button */}
          <button
            onClick={loginGoogle}
            className="btn w-full bg-white text-gray-800 border-none hover:bg-gray-200 flex items-center justify-center gap-2"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google logo"
              className="w-5 h-5"
            />
            Continue with Google
          </button>

          <p className="text-center font-semibold pt-5 text-gray-300">
            Don’t have an account?{" "}
            <Link className="text-blue-400" to="/auth/register">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
