import React, { useEffect, useState } from "react";
import innerStyles from "./innerStyles.module.css";
import { NavLink } from "react-router-dom";
import axios from "axios";

const MainPage = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get(`https://backend10amnov.onrender.com/service`)
      .then((res) => {
        setData(res.data.message); //
      })
      .catch((err) => {
        console.log(err);
      });
  });
  return (
    <main>
      <section>
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12 p-0">
              <img
                src="https://hyderabadittrainings.com/images/slider/s2.png"
                alt="Banner"
                className="w-100"
              />
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${innerStyles.services}`}>
        <div className="container">
          <div className="row">
            {data.map((ser) => {
              return (
                <div className="col-lg-3">
                  <NavLink to={`/subservice/${ser.sname}`}>
                    <div className={`${innerStyles.bx_shadow}`}>
                      <h6>{ser.sname}</h6>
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

export default MainPage;
