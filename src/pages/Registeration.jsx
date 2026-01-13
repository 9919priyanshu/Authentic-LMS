import React, { useState } from "react";
import { handleRegisterUser } from "../utils/api";
import { Link, useNavigate } from "react-router-dom";
import signup from "/src/images/signup2.png";

export default function Registeration() {
  const [formData, setformData] = useState({
    name: "",
    email: "",
    password: "",
  });
 
  const navigate = useNavigate();
  const [error, seterror] = useState();
  console.log("error22", error);
  const onHandler = (e) => {
    setformData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    console.log("Login failed:", error);
    e.preventDefault();
    try {
      const res = await handleRegisterUser(formData);
      console.log(res);
      if (res?.msg == "User registered successfully") {
        // ✅ check HTTP status
        navigate("/login");
      } else if (res?.msg) {
        seterror(res.msg);
      }
    } catch (error) {
      console.log("Login failed:", error);
      seterror(error.msg);
    }

    // seterror(res);
  };

  return (
    <section className="main-login">
      <div className="container signup-container">
        <div className="floating-object cube"></div>
        <div className="floating-object torus"></div>
        <div className="floating-object sphere"></div>
        <div className="floating-object bar"></div>
        <div className="row">
          <div className="col-md-6">
            <h2 className="mb-3">Sign Up</h2>
             {error?.[0] && (
                  <div className="text-danger">{error}</div>
                )}
            <form onSubmit={handleSubmit}>
              <div className="input-data">
                <label> Full name </label>
                <input
                  name="name" // 👈 Add this
                  value={formData?.name}
                  type="name"
                  onChange={onHandler}
                  className="form-control"
                  placeholder="Full Name"
                />
               
              </div>
               <div className="input-data">
                 <label>  Email </label>
              <input
                type="email"
                name="email"
                value={formData?.email}
                onChange={onHandler}
                className="form-control"
                placeholder="Email Address"
              />
              </div>
            <div className="input-data">
              <label >Password</label>
              <input
                name="password" // 👈 Add this
                value={formData?.password}
                type="password"
                onChange={onHandler}
                className="form-control"
                placeholder="Password"
              />
              </div>
              <button type="Submit" className="btn-signup">
                Sign Up
              </button>
            </form>

            <div className="login-text text-center">
              Already have an account? <Link to="/login" >Sign in</Link>
            </div>
          </div>

          <div className="col-md-6">
            <div className="signup-img">
              <img width="100%" src={signup} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
