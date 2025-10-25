import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="bg-gray-300 min-h-screen">
      <header>
        <Header></Header>
      </header>
      <main>
        <Outlet></Outlet>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default AuthLayout;
