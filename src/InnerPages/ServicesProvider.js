import React, { useEffect, useState } from "react";
import innerStyles from "./innerStyles.module.css";
import { NavLink, useParams } from "react-router-dom";
import axios from "axios";
const ServicesProvider = () => {
  const [data, setData] = useState([]);
  const [data1, setData1] = useState("");
  const { subsname } = useParams();
  useEffect(() => {
    axios
      .get(`https://backend10amnov.onrender.com/serviceprovider/${subsname}`)
      .then((res) => {
        setData(res.data.message);
      })
      .catch((err) => {
        console.log(err);
      });

    axios
      .get(`https://backend10amnov.onrender.com/subservicesp/${subsname}`)
      .then((res) => {
        setData1(res.data.message);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h1>{subsname}</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${innerStyles.services}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 mb-4">
              <p>{data1.subdesc}</p>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <div>
                {data.map((serpro) => {
                  return (
                    <div
                      className="d-flex justify-content-between border-bottom mb-4 pb-3"
                      key={serpro._id}
                    >
                      <div>
                        <h4>{serpro.spname}</h4>
                        <p>Business Name: {serpro.spbname}</p>
                        <p>
                          <strong>Phone:</strong> {serpro.phone}
                        </p>
                        <p>
                          <strong>Email:</strong> {serpro.email}
                        </p>
                        <p>
                          <strong>Address:</strong> {serpro.address}
                        </p>
                      </div>
                      <div className="align-content-center">
                        <NavLink
                          to={`/bookservice/${data1.sname}/${subsname}/${serpro.spname}`}
                        >
                          <button className="btn btn-success">
                            Book Service
                          </button>
                        </NavLink>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServicesProvider;
