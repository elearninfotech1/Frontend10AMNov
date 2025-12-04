import React, { useEffect, useState } from "react";
import innerStyles from "./innerStyles.module.css";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const StudentEdit = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const { sid } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    axios
      .get(`https://backend10amnov.onrender.com/student/${sid}`)
      .then((res) => {
        setName(res.data.name);
        setEmail(res.data.email);
        setPhone(res.data.phone);
        setAddress(res.data.address);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [sid]);

  const updateStudentData = (e) => {
    e.preventDefault();
    axios
      .put(`https://backend10amnov.onrender.com/student/${sid}`, {
        name,
        email,
        phone,
        address,
      })
      .then((res) => {
        alert("Student updated successfully");
        navigate("/editstudent");
      })
      .catch((err) => {
        alert("Error while updating student");
      });
  };
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h1>Edit Student</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${innerStyles.addstudent}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-4 mx-auto">
              <form onSubmit={updateStudentData}>
                <div className="mb-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    name="email"
                    placeholder="Email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    className="form-control"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    className="form-control"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
                <div>
                  <input
                    type="submit"
                    value="Edit Student"
                    className="btn btn-success"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default StudentEdit;
