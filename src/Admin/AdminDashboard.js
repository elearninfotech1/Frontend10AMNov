import React from "react";
import adminStyles from "./adminStyles.module.css";
import AdminSidebar from "./AdminSidebar";
import { Outlet } from "react-router-dom";
const AdminDashboard = () => {
  return (
    <main>
      <section className={adminStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h1>Admin Dashboard</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${adminStyles.adminlogin}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-3">
              <AdminSidebar />
            </div>
            <div className="col-lg-9">
              <Outlet />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AdminDashboard;
