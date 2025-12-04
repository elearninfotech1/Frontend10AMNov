import React, { useState } from "react";
import adminStyles from "./adminStyles.module.css";
import axios from "axios";
const AddService = () => {
  const [sname, setSname] = useState("");
  const [sdesc, setSdesc] = useState("");
  const addServiceData = (e) => {
    e.preventDefault();
    axios
      .post(`https://backend10amnov.onrender.com/service`, { sname, sdesc })
      .then((res) => {
        alert(res.data.message);
        setSname("");
        setSdesc("");
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <section className={`${adminStyles.bookservices}`}>
      <div className="container">
        <div className="row">
          <div className="col-lg-7">
            <form className={adminStyles.bx_shadow} onSubmit={addServiceData}>
              <div className="row">
                <div className="col-lg-12 mb-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="S.Name"
                    value={sname}
                    onChange={(e) => setSname(e.target.value)}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12 mb-3">
                  <textarea
                    className="form-control"
                    placeholder="S.Description"
                    value={sdesc}
                    onChange={(e) => setSdesc(e.target.value)}
                  ></textarea>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12 mb-3">
                  <input
                    type="submit"
                    className="btn btn-success"
                    value="Add Service"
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

export default AddService;
