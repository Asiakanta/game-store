import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import { toggle } from "./../../node_modules/sweetalert2/src/utils/dom/domUtils";

const Protected = ({ children }) => {
  const location = useLocation();
  // console.log(location);
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="flex items-center justify-center text-center">
        <p>
          <span className="loading loading-bars loading-lg"></span>
        </p>
      </div>
    );
  }

  if (user) {
    return children;
  }

  return <Navigate state={location.pathname} to={"/auth/login"}></Navigate>;
};

export default Protected;
