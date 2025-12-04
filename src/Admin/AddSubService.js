import React, { useState } from "react";
import adminStyles from "./adminStyles.module.css";
import axios from "axios";
const AddSubService = () => {
  const [subSname, setSubSname] = useState("");
  const [sname, setSname] = useState("");
  const [subdesc, setSubdesc] = useState("");
  const addSubServiceData = (e) => {
    e.preventDefault();
    axios
      .post(`https://backend10amnov.onrender.com/subservice`, {
        subSname,
        sname,
        subdesc,
      })
      .then((res) => {
        alert(res.data.message);
        setSubSname("");
        setSname("");
        setSubdesc("");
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
            <form
              className={adminStyles.bx_shadow}
              onSubmit={addSubServiceData}
            >
              <div className="row">
                <div className="col-lg-12 mb-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Sub S.Name"
                    value={subSname}
                    onChange={(e) => setSubSname(e.target.value)}
                  />
                </div>
              </div>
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
                    placeholder="Sub.Description"
                    value={subdesc}
                    onChange={(e) => setSubdesc(e.target.value)}
                  ></textarea>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12 mb-3">
                  <input
                    type="submit"
                    className="btn btn-success"
                    value="Add Sub Service"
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

export default AddSubService;
