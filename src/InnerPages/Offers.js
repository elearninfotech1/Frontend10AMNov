import React from "react";
import innerStyles from "./innerStyles.module.css";
const Offers = () => {
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h1>Offers</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-4 ${innerStyles.offers}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className={innerStyles.border_bottom}>
                <h5>New Year Offer</h5>
                <p>
                  Welcome To ELearn Infotech Are you an IT aspirant, looking for
                  a platform where you get complete assistance in getting
                  placement and software courses? Elearn Infotech is the one you
                  can sign up for. As an ISO 9001:2015 Certified Company, we
                  specialize in offering high-quality classroom & online
                  software training, job guarantee IT programs, placement, and
                  end-to-end support for a promising career.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Offers;
