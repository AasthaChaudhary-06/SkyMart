import React from "react";
import MyRouters from "../routes/MyRouters";
import Navbar from "../components/NavBar";
import { Outlet } from "react-router";

const Base = () => {
  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  );
};

export default Base;
