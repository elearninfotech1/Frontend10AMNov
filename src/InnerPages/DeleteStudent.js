import React, { useEffect, useState } from "react";
import innerStyles from "./innerStyles.module.css";
import axios from "axios";
const DeleteStudent = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get(`https://backend10amnov.onrender.com/student`)
      .then((res) => {
        setData(res.data); // 3
      })
      .catch((err) => {
        console.log(err);
      });
  });

  const deleteStudentData = (sid) => {
    //alert(sid);
    axios
      .delete(`https://backend10amnov.onrender.com/student/${sid}`)
      .then((res) => {
        alert("Student deleted successfully");
      })
      .catch((err) => {
        alert("Error while deleting student");
      });
  };
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h1>Delete Student</h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${innerStyles.addstudent}`}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Address</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((stu) => {
                      return (
                        <tr key={stu._id}>
                          <td>{stu.name}</td>
                          <td>{stu.email}</td>
                          <td>{stu.phone}</td>
                          <td>{stu.address}</td>
                          <td>
                            <button
                              className="btn btn-danger"
                              onClick={() => deleteStudentData(stu._id)}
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
    </main>
  );
};

export default DeleteStudent;
