import React, { useState } from "react";
import innerStyles from "./innerStyles.module.css";
import bookserviceimg from "./bookservice.jpg";
import { useParams } from "react-router-dom";
import axios from "axios";
const BookService = () => {
  const { sname1, subsname1, spname1 } = useParams();
  const [sname, setSname] = useState(sname1 || "");
  const [subsname, setSubsname] = useState(subsname1 || "");
  const [spname, setSpname] = useState(spname1 || "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const bookServiceData = (e) => {
    e.preventDefault();
    axios
      .post(`https://backend10amnov.onrender.com/bookservice`, {
        sname,
        subsname,
        spname,
        name,
        phone,
        email,
        message,
      })
      .then((res) => {
        alert(res.data.message);
        setSname("");
        setSubsname("");
        setSpname("");
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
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
              <h1>Book Service</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${innerStyles.bookservices}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <img
                src={bookserviceimg}
                alt="Book Service"
                className="img-fluid"
              />
            </div>
            <div className="col-lg-8">
              <form
                className={innerStyles.bx_shadow}
                onSubmit={bookServiceData}
              >
                <div className="row">
                  <div className="col-lg-6 mb-4">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Service Name"
                      value={sname}
                      onChange={(e) => setSname(e.target.value)}
                    />
                  </div>
                  <div className="col-lg-6 mb-4">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Sub Service Name"
                      value={subsname}
                      onChange={(e) => setSubsname(e.target.value)}
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-6 mb-4">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Service Provider Name"
                      value={spname}
                      onChange={(e) => setSpname(e.target.value)}
                    />
                  </div>
                  <div className="col-lg-6 mb-4">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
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
                  <div className="col-lg-12 mb-3">
                    <textarea
                      className="form-control"
                      placeholder="Message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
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
          </div>
        </div>
      </section>
    </main>
  );
};

export default BookService;
