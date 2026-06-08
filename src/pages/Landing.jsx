import veroLogoOriginal from "../assets/vero-logo-original.png";
import dash from "../assets/dash.png";
import dashboardImg from "../assets/dash.png";
import timelineImg from "../assets/timel.png";
import calendarImg from "../assets/calen.png";
import { Link } from "react-router-dom";
import {
  Users,
  Calendar,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

function Landing() {
  return (
    <div>

      {/* NAVBAR */}

      <nav
        className="navbar navbar-expand-lg bg-white border-bottom"
        style={{
          padding: "20px 0"
        }}
      >
        <div className="container">

          <a href="/">
  <img
    src={veroLogoOriginal}
    alt="VERO"
    style={{
      height: "90px",
      width: "auto"
    }}
  />
</a>

          <div className="d-flex gap-4 align-items-center">

            <a
              href="#features"
              className="text-decoration-none text-dark"
            >
              Features
            </a>

            <a
              href="#screens"
              className="text-decoration-none text-dark"
            >
              Product
            </a>

            <a
              href="#contact"
              className="text-decoration-none text-dark"
            >
              Contact
            </a>

            <Link
  to="/login"
  className="btn btn-primary"
>
  Request Demo
</Link>

          </div>

        </div>
      </nav>

      {/* HERO */}

      <section
        style={{
          backgroundColor: "#061633",
          color: "white",
          padding: "100px 0"
        }}
      >
        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <h1
                style={{
                  fontSize: "56px",
                  fontWeight: "700",
                  color: "white",
                  lineHeight: "1.1"
                  
                }}
              >
                Manage Leads.
                <br />
                Track Sales.
                <br />
                Close More Deals.
              </h1>

              <p
                style={{
                  fontSize: "20px",
                  color: "#d1d5db",
                  marginTop: "20px",
                  maxWidth: "500px"
                }}
              >
                A modern CRM built for service businesses.
              </p>

              <div className="mt-4">

                <Link
  to="/login"
  className="btn btn-primary btn-lg me-3"
>
  Start Free Trial
</Link>

                  Request Demo

              </div>

            </div>

            <div className="col-lg-6">

              <div
  className="bg-white rounded shadow-lg"
  style={{
    overflow: "hidden"
  }}
>
  <img
    src={dash}
    alt="VERO Dashboard"
    style={{
      width: "100%",
      height: "auto",
      display: "block"
    }}
  />
</div>

            </div>

          </div>

        </div>
      </section>

      {/* STATS */}

      <section
        style={{
          background:
            "linear-gradient(90deg,#635BFF,#7C4DFF)",
          color: "white",
          padding: "20px 0"
        }}
      >
        <div className="container">

          <div className="row text-center">

            <div className="col-md-4">
              <h2 className="fw-bold">500+</h2>
              <p className="mb-0">
                Leads Managed
              </p>
            </div>

            <div className="col-md-4">
              <h2 className="fw-bold">35%</h2>
              <p className="mb-0">
                Faster Sales Process
              </p>
            </div>

            <div className="col-md-4">
              <h2 className="fw-bold">98%</h2>
              <p className="mb-0">
                Customer Satisfaction
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* FEATURES */}

      <section
        id="features"
        style={{
          padding: "100px 0"
        }}
      >
        <div className="container">

          <div className="text-center mb-5">

            <h2 className="fw-bold">
              Everything You Need To Grow
            </h2>

            <p className="text-muted">
              Built to help service businesses
              manage leads and close more deals.
            </p>

          </div>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="card border-0 shadow-sm h-100 p-4 text-center">

                <Users
                  size={50}
                  color="#635BFF"
                  className="mx-auto mb-3"
                />

                <h4>Lead Management</h4>

                <p className="text-muted">
                  Store customer information,
                  notes and communication history.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="card border-0 shadow-sm h-100 p-4 text-center">

                <TrendingUp
                  size={50}
                  color="#635BFF"
                  className="mx-auto mb-3"
                />

                <h4>Sales Pipeline</h4>

                <p className="text-muted">
                  Visualize every opportunity
                  through your sales process.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="card border-0 shadow-sm h-100 p-4 text-center">

                <Calendar
                  size={50}
                  color="#635BFF"
                  className="mx-auto mb-3"
                />

                <h4>Calendar & Scheduling</h4>

                <p className="text-muted">
                  Manage appointments,
                  follow-ups and site visits.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SCREENSHOTS */}

      <section
        id="screens"
        style={{
          backgroundColor: "#f8f9fa",
          padding: "100px 0"
        }}
      >
        <div className="container">

          <div className="text-center mb-5">

            <h2 className="fw-bold">
              Powerful Yet Simple
            </h2>

            <p className="text-muted">
              Replace these placeholders with
              screenshots later.
            </p>

          </div>

          <div className="row g-4">

  <div className="col-md-4">

    <div className="card border-0 shadow-sm">

      <img
        src={dashboardImg}
        alt="Dashboard"
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover"
        }}
      />

      <div className="card-body text-center">

        <h5>Dashboard</h5>

        <p className="text-muted mb-0">
          Track your business performance.
        </p>

      </div>

    </div>

  </div>

  <div className="col-md-4">

    <div className="card border-0 shadow-sm">

      <img
        src={timelineImg}
        alt="Timeline"
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover"
        }}
      />

      <div className="card-body text-center">

        <h5>Timeline</h5>

        <p className="text-muted mb-0">
          Manage opportunities visually.
        </p>

      </div>

    </div>

  </div>

  <div className="col-md-4">

    <div className="card border-0 shadow-sm">

      <img
        src={calendarImg}
        alt="Calendar"
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover"
        }}
      />

      <div className="card-body text-center">

        <h5>Calendar</h5>

        <p className="text-muted mb-0">
          Schedule appointments 
        </p>

      </div>

    </div>

</div>

            
          </div>

        </div>
      </section>

      {/* CTA */}

      <section
        id="contact"
        style={{
          backgroundColor: "#041022",
          color: "white",
          padding: "100px 0"
        }}
      >
        <div className="container text-center">

          <h3
  className="fw-bold mb-4"
  style={{
    color: "white"
  }}
>
  Ready To Grow Your Business?
</h3>

          <p className="mb-4">
            Start managing leads smarter with VERO.
          </p>

          <button className="btn btn-primary btn-lg">
            Request Demo
            <ArrowRight
              size={18}
              className="ms-2"
            />
          </button>

        </div>
      </section>

      {/* FOOTER */}

      <footer
        style={{
          backgroundColor: "#041022",
          color: "#9ca3af",
          padding: "30px 0"
        }}
      >
        <div className="container text-center">
          © 2026 VERO CRM. All rights reserved.
        </div>
      </footer>

    </div>
  );
}

export default Landing;