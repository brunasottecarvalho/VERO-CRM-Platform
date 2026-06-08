import { useNavigate } from "react-router-dom";
import veroLoginLogo from "../assets/vero-logo-original.png";

function Login() {

  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Header */}
      <div
        className="d-flex justify-content-between align-items-center px-5 py-4"
      >
        <img
          src={veroLoginLogo}
          alt="VERO"
          style={{
            width: "180px",
            height: "auto"
          }}
        />

        <div className="d-flex align-items-center gap-3">
          <span className="text-muted">
            New to VERO?
          </span>

          <button className="btn btn-outline-primary">
            Create Account
          </button>
        </div>
      </div>

      {/* Login Card */}
      <div
        className="d-flex justify-content-center"
        style={{
          paddingTop: "20px"
        }}
      >
        <div
          className="card shadow-sm border-0"
          style={{
            width: "500px",
            padding: "40px"
          }}
        >
          <div className="text-center mb-4">

            <h2 className="fw-bold">
              Welcome Back
            </h2>

            <p className="text-muted">
              Sign in to continue
            </p>

          </div>

          <div className="mb-3">
            <label className="form-label">
              Email
            </label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
            />
          </div>

          <div className="d-flex justify-content-between align-items-center mb-4">

            <div className="form-check">

              <input
                className="form-check-input"
                type="checkbox"
                id="remember"
              />

              <label
                className="form-check-label"
                htmlFor="remember"
              >
                Remember me
              </label>

            </div>

            <a href="/">
              Forgot password?
            </a>

          </div>

          <button
  className="btn btn-primary w-100 py-2 mb-4"
  onClick={() => navigate("/dashboard")}
>
  Sign In
</button>

          <div className="d-flex align-items-center mb-4">

            <hr className="flex-grow-1" />

            <span className="px-3 text-muted">
              or continue with
            </span>

            <hr className="flex-grow-1" />

          </div>

          <div className="row g-2 mb-4">

            <div className="col-6">
              <button className="btn btn-outline-secondary w-100">
                Google
              </button>
            </div>

            <div className="col-6">
              <button className="btn btn-outline-secondary w-100">
                Microsoft
              </button>
            </div>

          </div>

          <p className="text-center m-0">
            Don't have an account?{" "}
            <a href="/">
              Create Account
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
