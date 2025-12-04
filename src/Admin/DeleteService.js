import axios from "axios";
import React, { useEffect, useState } from "react";
import "datatables.net-dt/css/dataTables.dataTables.min.css";
import DataTable from "datatables.net-dt/js/dataTables.dataTables.min.js";

const DeleteService = () => {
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

    setTimeout(() => {
      new DataTable("#myTable");
    }, 1000);
  });

  const deletServiceData = (sid) => {
    axios
      .delete(`https://backend10amnov.onrender.com/service/${sid}`)
      .then((res) => {
        alert(res.data.message);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <section>
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="table-responsive">
              <table className="table table-bordered display" id="myTable">
                <thead>
                  <tr>
                    <th>Service Name</th>
                    <th>Service Desc</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((ser) => {
                    return (
                      <tr>
                        <td>{ser.sname}</td>
                        <td>{ser.sdesc}</td>
                        <td>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={(e) => deletServiceData(ser._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeleteService;
