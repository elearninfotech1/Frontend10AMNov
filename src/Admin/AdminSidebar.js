import React from "react";
import { NavLink } from "react-router-dom";
import adminStyles from "./adminStyles.module.css";
const AdminSidebar = () => {
  return (
    <ul className={adminStyles.adminsidebar}>
      <li>
        <NavLink to="">Add Service</NavLink>
      </li>
      <li>
        <NavLink to="deleteservice">Delete & Edit Service</NavLink>
      </li>
      <li>
        <NavLink to="addsubservice">Add Sub Service</NavLink>
      </li>
      <li>
        <NavLink to="deletesubservice">Delete & Edit Sub Service</NavLink>
      </li>
      <li>
        <NavLink to="addserviceprovider">Add Service Provider</NavLink>
      </li>
      <li>
        <NavLink to="deleteserviceprovider">
          Delete & Edit Service Provider
        </NavLink>
      </li>
      <li>
        <NavLink to="addoffer">Add Offers</NavLink>
      </li>
      <li>
        <NavLink to="deleteoffer">Delete & Edit Offers</NavLink>
      </li>
    </ul>
  );
};

export default AdminSidebar;
