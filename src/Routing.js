import React from "react";
import { Route, Routes } from "react-router-dom";
import AboutUs from "./InnerPages/AboutUs";
import Services from "./InnerPages/Services";
import BookService from "./InnerPages/BookService";
import Offers from "./InnerPages/Offers";
import ContactUs from "./InnerPages/ContactUs";
import Admin from "./Admin/Admin";
import Register from "./Admin/Register";
import ForgotPassword from "./Admin/ForgotPassword";
import AdminDashboard from "./Admin/AdminDashboard";
import AddService from "./Admin/AddService";
import DeleteService from "./Admin/DeleteService";
import AddSubService from "./Admin/AddSubService";
import DeleteSubService from "./Admin/DeleteSubService";
import AddServiceProvider from "./Admin/AddServiceProvider";
import DeleteServiceProvider from "./Admin/DeleteServiceProvider";
import AddOffers from "./Admin/AddOffers";
import DeleteOffers from "./Admin/DeleteOffers";
import SubServices from "./InnerPages/SubServices";
import ServicesProvider from "./InnerPages/ServicesProvider";
import MainPage from "./InnerPages/MainPage";

const Routing = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/bookservice" element={<BookService />} />
        <Route
          path="/bookservice/:sname1/:subsname1/:spname1"
          element={<BookService />}
        />
        <Route path="/offers" element={<Offers />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/subservice/:sername" element={<SubServices />} />
        <Route
          path="/serviceprovider/:subsname"
          element={<ServicesProvider />}
        />
        <Route path="/admindashboard" element={<AdminDashboard />}>
          <Route path="" element={<AddService />} />
          <Route path="deleteservice" element={<DeleteService />} />
          <Route path="addsubservice" element={<AddSubService />} />
          <Route path="deletesubservice" element={<DeleteSubService />} />
          <Route path="addserviceprovider" element={<AddServiceProvider />} />
          <Route
            path="deleteserviceprovider"
            element={<DeleteServiceProvider />}
          />
          <Route path="addoffer" element={<AddOffers />} />
          <Route path="deleteoffer" element={<DeleteOffers />} />
        </Route>

        <Route path="*" element={<h1>Invalid URL</h1>} />
      </Routes>
    </>
  );
};

export default Routing;
