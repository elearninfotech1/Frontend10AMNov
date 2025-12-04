import React, { useState } from "react";
import adminStyles from "./adminStyles.module.css";
import axios from "axios";
const AddServiceProvider = () => {
  const [sname, setSname] = useState("");
  const [subSname, setSubSname] = useState("");
  const [spname, setSpname] = useState("");
  const [spbname, setSpbname] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const addServiceProviderData = (e) => {
    e.preventDefault();
    axios
      .post(`https://backend10amnov.onrender.com/serviceprovider`, {
        sname,
        subSname,
        spname,
        spbname,
        phone,
        email,
        address,
      })
      .then((res) => {
        alert(res.data.message);
        setSname("");
        setSubSname("");
        setSpname("");
        setSpbname("");
        setPhone("");
        setEmail("");
        setAddress("");
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <section className={`${adminStyles.bookservices}`}>
      <div className="container">
        <div className="row">
          <div className="col-lg-9">
            <form
              className={adminStyles.bx_shadow}
              onSubmit={addServiceProviderData}
            >
              <div className="row">
                <div className="col-lg-6 mb-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="S.Name"
                    value={sname}
                    onChange={(e) => setSname(e.target.value)}
                  />
                </div>
                <div className="col-lg-6 mb-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Sub.Name"
                    value={subSname}
                    onChange={(e) => setSubSname(e.target.value)}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-lg-6 mb-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="SP.Name"
                    value={spname}
                    onChange={(e) => setSpname(e.target.value)}
                  />
                </div>
                <div className="col-lg-6 mb-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="SPB.Name"
                    value={spbname}
                    onChange={(e) => setSpbname(e.target.value)}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-lg-6 mb-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="col-lg-6 mb-4">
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
                <div className="col-lg-12 mb-4">
                  <textarea
                    className="form-control"
                    placeholder="Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  ></textarea>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12 mb-3">
                  <input
                    type="submit"
                    className="btn btn-success"
                    value="Add Service Provider"
                  />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AddServiceProvider;
