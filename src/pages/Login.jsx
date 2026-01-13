import { useState } from "react";
import { handleLoginUser } from "../utils/api";
import { useAuth } from "../context/autocontext";
import { Link, useNavigate } from "react-router-dom";
import loginimg from "/src/images/login.png";

function LoginPage() {
  const { login } = useAuth();
  
  const navigate = useNavigate();
  const [error, setError] = useState();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const onHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  console.log("Login faileds:", error);
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await handleLoginUser(formData);
      console.log("Login response:", response);

      if (response?.status) {
        navigate("/dashboard");
        login(response?.data);

        // ✅ success case: clear error + reset form
        setFormData({ email: "", password: "" });
        setError("");
      } else if (response?.msg) {
        // ✅ error case: backend se msg mila
        setError(response.msg);
      }
    } catch (err) {
      console.log("Login failed:", err);
      // ✅ catch block me bhi msg read karna
      setError(err?.msg);
    }
  };

  return (
    // <section className="main-login">
    //   <div className="login-container">
    //     <h2>Login</h2>

    //     <form onSubmit={handleSubmit}>
    //       <div className="input-group">
    //         <label>Email</label>
    //         <input
    //           name="email"
    //           value={formData.email}
    //           type="email"
    //           onChange={onHandler}
    //           placeholder="Enter your email"
    //           required
    //         />
    //       </div>

    //       <div className="input-group">
    //         <label>Password</label>
    //         <input
    //           name="password"
    //           value={formData.password}
    //           type="password"
    //           onChange={onHandler}
    //           placeholder="Enter your password"
    //           required
    //         />

    //       </div>

    //       <button type="submit">Login</button>
    //     </form>

    //     {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
    //   </div>
    // </section>
    <section className="main-login">
      <div className="container signup-container">
        <div className="floating-object cube"></div>
        <div className="floating-object torus"></div>
        <div className="floating-object sphere"></div>
        <div className="floating-object bar"></div>
        <div className="row">
          <div className="col-md-6">
            <h2 className="mb-3">Sign In</h2>
            <form onSubmit={handleSubmit}>
              <div className="div">
                <input
                  name="email"
                  value={formData.email}
                  type="email"
                  onChange={onHandler}
                  className="form-control"
                  placeholder="Full Name"
                />
                {error?.email?.[0] && (
                  <div classNameNameName="text-danger">{error.email}</div>
                )}
              </div>

              <input
                name="password" // 👈 Add this
                value={formData.password}
                type="password"
                onChange={onHandler}
                className="form-control"
                placeholder="Enter your Password"
              />
              <button type="Submit" className="btn-signup">
                Sign Up
              </button>
               <div className="login-text text-center">
              Already have an account? <Link to="/" >Sign up</Link>
            </div>
            </form>

            {/* <div className="login-text text-center">
                  Already have an account? <a href="#">Log in</a>
                </div> */}
          </div>

          <div className="col-md-6">
            <div className="signup-img">
              <img width="100%" src={loginimg} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LoginPage;
