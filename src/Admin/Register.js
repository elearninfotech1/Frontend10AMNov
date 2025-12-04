import React, { useState } from "react";
import adminStyles from "./adminStyles.module.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const navigate = useNavigate();
  const addRegisterData = (e) => {
    e.preventDefault();
    axios
      .post(`https://backend10amnov.onrender.com/register`, {
        name,
        email,
        password,
        phone,
        address,
      })
      .then((res) => {
        alert(res.data.message);
        navigate("/admin");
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
              <h1>Admin Register</h1>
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
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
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

                    <div className="col-lg-12 mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>

                    <div className="col-lg-12 mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-12 mb-3">
                      <button
                        className="btn btn-success"
                        onClick={addRegisterData}
                      >
                        Register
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

export default Register;
