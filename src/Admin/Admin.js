import React, { useState } from "react";
import adminStyles from "./adminStyles.module.css";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
const Admin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const adminLoginCheck = (e) => {
    e.preventDefault();
    axios
      .post(`https://backend10amnov.onrender.com/login`, { email, password })
      .then((res) => {
        if (res.data.message === "Valid") {
          navigate("/admindashboard");
        } else if (res.data.message === "Email not registered") {
          alert("Email not registered");
        } else {
          alert("Invalid Password");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <main>
      <section className={adminStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h1>Admin Login</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${adminStyles.adminlogin}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-5 mx-auto">
              <div className={adminStyles.bx_shadow}>
                <form onSubmit={adminLoginCheck}>
                  <div className="row">
                    <div className="col-lg-12 mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="col-lg-12 mb-4">
                      <input
                        type="password"
                        className="form-control"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-12 mb-3">
                      <input
                        type="submit"
                        className="btn btn-success"
                        value="Admin Login"
                      />
                    </div>
                  </div>
                </form>
                <div className="d-flex justify-content-between">
                  <div>
                    <NavLink to="/forgotpassword" className="text-info">
                      Forgot Password !
                    </NavLink>
                  </div>
                  <div>
                    <NavLink to="/register" className="text-danger">
                      Create a New User ?
                    </NavLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Admin;
