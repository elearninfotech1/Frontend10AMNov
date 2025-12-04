import React, { useEffect, useState } from "react";
import innerStyles from "./innerStyles.module.css";
import { NavLink, useParams } from "react-router-dom";
import axios from "axios";
const SubServices = () => {
  const [data, setData] = useState([]);
  const [data1, setData1] = useState("");
  const { sername } = useParams();
  useEffect(() => {
    axios
      .get(`https://backend10amnov.onrender.com/subservice/${sername}`)
      .then((res) => {
        setData(res.data.message);
      })
      .catch((err) => {
        console.log(err);
      });

    axios
      .get(`https://backend10amnov.onrender.com/service/${sername}`)
      .then((res) => {
        console.log(res.data.message[0]);
        setData1(res.data.message[0]);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [sername]);
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h1>{sername}</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${innerStyles.services}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 mb-4">
              <p>{data1.sdesc}</p>
            </div>
          </div>
          <div className="row">
            {data.map((subser) => {
              return (
                <div className="col-lg-3" key={subser._id}>
                  <NavLink to={`/serviceprovider/${subser.subSname}`}>
                    <div className={`${innerStyles.bx_shadow}`}>
                      <h6>{subser.subSname}</h6>
                    </div>
                  </NavLink>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default SubServices;
