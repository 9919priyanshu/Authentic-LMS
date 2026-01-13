
import React, { useEffect, useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Deleteuser, handleuserlist } from "../utils/api";


const MyDashboard = () => {
  const [userdata, setuserdata] = useState([]);
  // console.log(userdata);

  const handlelist = async() =>{
    try{
       let response = await handleuserlist()
       if(response){
        setuserdata(response)
       }else{
        console.log("error")
       }
    }catch(e){
      console.log("error", e)
    }

  }
const deleteuserlist = async(id) =>{
  const data = await Deleteuser(id);
  console.log(data)
}
 useEffect(() => {
  handlelist(),
  deleteuserlist()

  
 },[])


  return (
    <div style={{ fontFamily: "Poppins, sans-serif", backgroundColor: "#f8fafc" }}>
      {/* Sidebar */}
      <div className="sidebar position-fixed text-white" >
        <h3 className="text-center border-bottom pb-3 mb-4">
          <i className="fa-solid fa-user-shield me-2 text-info"></i>Admin Panel
        </h3>
        <a href="#" className="active d-flex align-items-center p-2 mb-2 text-decoration-none" >
          <i className="fa-solid fa-chart-line me-2"></i>Dashboard
        </a>
        <a href="#" className="d-flex align-items-center p-2 mb-2 text-decoration-none text-light">
          <i className="fa-solid fa-users me-2"></i>Users
        </a>
        <a href="#" className="d-flex align-items-center p-2 mb-2 text-decoration-none text-light">
          <i className="fa-solid fa-user-plus me-2"></i>Add User
        </a>
        <a href="#" className="d-flex align-items-center p-2 mb-2 text-decoration-none text-light">
          <i className="fa-solid fa-chart-pie me-2"></i>Analytics
        </a>
        <a href="#" className="d-flex align-items-center p-2 text-decoration-none text-light">
          <i className="fa-solid fa-gear me-2"></i>Settings
        </a>
      </div>

      {/* Main Content */}
      <div className="main-content" style={{ marginLeft: "250px", padding: "30px" }}>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
          <h2 className="fw-bold text-dark">Dashboard Overview</h2>
          <div className="d-flex align-items-center gap-3">
            <div className="position-relative">
              <i className="fa-solid fa-search position-absolute" style={{ top: "10px", left: "12px", color: "#94a3b8" }}></i>
              <input type="text" className="form-control ps-5 rounded-3" placeholder="Search..." />
            </div>
            <div className="d-flex align-items-center gap-2">
              <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold" style={{ width: "40px", height: "40px" }}>AD</div>
              <div>
                <div className="fw-semibold">Admin User</div>
                <small className="text-muted">Administrator</small>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
      

        {/* Charts */}
        {/* <div className="row mb-4">
          <div className="col-md-8">
            <div className="bg-white p-3 rounded-4 shadow-sm">
              <h6 className="fw-semibold mb-3">User Growth Over Time</h6>
              <Line data={lineData} options={lineOptions} height={80} />
            </div>
          </div>
          <div className="col-md-4">
            <div className="bg-white p-3 rounded-4 shadow-sm">
              <h6 className="fw-semibold mb-3">User Distribution</h6>
              <Doughnut data={pieData} options={pieOptions} height={80} />
            </div>
          </div>
        </div> */}

        {/* Table */}
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
            <h6 className="mb-0">
              <i className="fa-solid fa-users me-2"></i>All Users
            </h6>
            <button className="btn btn-light btn-sm">
              <i className="fa-solid fa-plus me-1"></i> Add User
            </button>
          </div>
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-primary text-white">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>User Type</th>
                  <th>Password</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {userdata.map((user, i) => (
                  <tr key={i}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div
                          className="user-avatar me-3 text-white fw-semibold d-flex align-items-center justify-content-center rounded-circle"
                          style={{ backgroundColor: user.bg, width: 40, height: 40 }}
                        >
                          {i+1}
                        </div>
                        <div>
                          <div className="fw-semibold">{user.name}</div>
                          {/* <small className="text-muted">{}</small> */}
                        </div>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`badge ${user.type === "Teacher" ? "bg-success-subtle text-success" : "bg-warning-subtle text-warning"}`}>
                        {user._id}
                      </span>
                    </td>
                    <td>
                      <span className={`badge bg-${user.status === "Active" ? "success" : "warning"}`}>
                        {user.createdAt}
                      </span>
                    </td>
                    <td className="text-center">
                      <button className="btn btn-sm btn-outline-primary me-2">
                        <i className="fa-solid fa-pen"></i>
                      </button>
                      <button  onClick={() => deleteuserlist(user._id)}  className="btn btn-sm btn-outline-danger">
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
   
      
    </div>
  );
}




export default MyDashboard;
