import React from "react";
import footerStyles from "./footer.module.css";

const Footer = () => {
  return (
    <footer className={footerStyles.footer}>
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <p>😂 2025 Sigma Infotech</p>
          </div>
          <div className="col-lg-6">
            <p className="text-end">Designed by Sigma Infotech</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
