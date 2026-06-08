import { Link } from "react-router-dom";

function LeadDetails() {
  return (
    <div className="container-fluid">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold">
          Lead Details
        </h2>

        <div className="d-flex gap-3">

          <input
            type="text"
            className="form-control"
            placeholder="Search leads..."
            style={{ width: "250px" }}
          />

          <Link
            to="/leads"
            className="btn btn-primary"
          >
            Back to Leads
          </Link>

        </div>

      </div>

      <div className="row">

        {/* CARD PRINCIPAL */}

        <div className="col-md-7">

          <div className="card shadow-sm border-0">

            <div className="card-body p-4">

              <div className="d-flex align-items-center mb-4">

                <div
                  className="rounded-circle bg-light d-flex align-items-center justify-content-center"
                  style={{
                    width: "90px",
                    height: "90px",
                    fontSize: "32px",
                    fontWeight: "bold"
                  }}
                >
                  JS
                </div>

                <div className="ms-4 flex-grow-1">

                  <h2 className="fw-bold mb-2">
                    John Smith
                  </h2>

                  <span className="badge bg-success">
                    New Lead
                  </span>

                </div>

              </div>

              <hr />

              <table className="table align-middle">

                <tbody>

                  <tr>
                    <td><strong>Phone</strong></td>
                    <td>407-555-1234</td>
                  </tr>

                  <tr>
                    <td><strong>Email</strong></td>
                    <td>john@email.com</td>
                  </tr>

                  <tr>
                    <td><strong>Address</strong></td>
                    <td>Orlando, FL</td>
                  </tr>

                  <tr>
                    <td><strong>Source</strong></td>
                    <td>Facebook</td>
                  </tr>

                  <tr>
                    <td><strong>Status</strong></td>
                    <td>New Lead</td>
                  </tr>

                  <tr>
                    <td><strong>Created</strong></td>
                    <td>May 12, 2026</td>
                  </tr>

                </tbody>

              </table>

              <hr />

              <div className="d-flex justify-content-center gap-3 mt-4">

                <Link
                  to="/timeline"
                  className="btn btn-primary"
                >
                  Schedule Activity
                </Link>

                <Link
                  to="/leads"
                  className="btn btn-outline-secondary"
                >
                  Edit Lead
                </Link>

              </div>

            </div>

          </div>

        </div>

        {/* COLUNA DIREITA */}

        <div className="col-md-5">

          <div className="card shadow-sm border-0 mb-4">

            <div className="card-body">

              <h5 className="text-center mb-3">
                Notes
              </h5>

              <hr />

              <div
                className="bg-light rounded p-4"
                style={{ minHeight: "140px" }}
              >
                The client needs a free estimate.
              </div>

            </div>

          </div>

          <div className="card shadow-sm border-0">

            <div className="card-body">

              <h5 className="text-center mb-3">
                Activities
              </h5>

              <hr />

              <div className="text-center">

                <h5 className="fw-bold">
                  Phone Call
                </h5>

                <p>
                  May 12, 2026 at 10:30 AM
                </p>

              </div>

              <hr />

              <div className="text-center">

                <h5 className="fw-bold">
                  Site Visit
                </h5>

                <p>
                  May 15, 2026 at 10:30 AM
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default LeadDetails;