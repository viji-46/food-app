import React from "react";
import Sidebar from "./side-bar";

const Layout = ({ children }) => {
  return (
    <div className="flex  min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
};

export default Layout;
