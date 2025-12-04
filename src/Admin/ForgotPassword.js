import React, { useState } from "react";
import adminStyles from "./adminStyles.module.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const forgotpasswordData = (e) => {
    e.preventDefault();
    axios
      .post(`https://backend10amnov.onrender.com/forgotpassword`, {
        email,
      })
      .then((res) => {
        if (res.data.message === "Email sent") {
          alert("Password sent to your email");
          navigate("/admin");
        } else {
          alert(res.data.message);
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
              <h1>Forgot Password</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${adminStyles.adminlogin}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-5 mx-auto">
              <div className={adminStyles.bx_shadow}>
                <form>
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
                  </div>
                  <div className="row">
                    <div className="col-lg-12 mb-3">
                      <button
                        className="btn btn-success"
                        onClick={forgotpasswordData}
                      >
                        Forgot Password
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ForgotPassword;
