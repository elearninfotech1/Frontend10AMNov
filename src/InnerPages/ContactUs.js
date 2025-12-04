import React, { useState } from "react";
import innerStyles from "./innerStyles.module.css";
import bookserviceimg from "./bookservice.jpg";
import axios from "axios";
const ContactUs = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const sendUserData = (e) => {
    e.preventDefault();
    axios
      .post("https://backend10amnov.onrender.com/contactus", data)
      .then((res) => {
        alert(res.data.message);
        setData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h1>Contact Us</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${innerStyles.bookservices}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <form className={innerStyles.bx_shadow} onSubmit={sendUserData}>
                <div className="row">
                  <div className="col-lg-6 mb-4">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Name"
                      name="name"
                      value={data.name}
                      onChange={changeHandler}
                    />
                  </div>
                  <div className="col-lg-6 mb-4">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Email"
                      name="email"
                      value={data.email}
                      onChange={changeHandler}
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-6 mb-4">
                    <input
                      type="text"
                      className="form-control"
                      name="phone"
                      placeholder="Phone"
                      value={data.phone}
                      onChange={changeHandler}
                    />
                  </div>
                  <div className="col-lg-6 mb-4">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Subject"
                      name="subject"
                      value={data.subject}
                      onChange={changeHandler}
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-12 mb-3">
                    <textarea
                      className="form-control"
                      placeholder="Message"
                      name="message"
                      value={data.message}
                      onChange={changeHandler}
                    ></textarea>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-12 mb-3">
                    <input
                      type="submit"
                      className="btn btn-success"
                      value="Book Service"
                    />
                  </div>
                </div>
              </form>
            </div>
            <div className="col-lg-4">
              <h5 className="mb-4">Elearn Infotech</h5>
              <p>Plot Number 40, Second Floor,</p>
              <p>Vittal Rao Nagar,</p>
              <p>Madhapur, Hyderabad,</p>
              <p>Telangana 500081</p>
              <p>+91 8464025086</p>
              <p>info[@]elearninfotech[.]com</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactUs;
