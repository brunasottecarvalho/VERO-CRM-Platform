function Dashboard() {
  return (
    <div className="container-fluid">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold">Dashboard</h2>

        <div className="d-flex gap-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search leads..."
            style={{ width: "260px" }}
          />

          <button className="btn btn-primary">
            + New Lead
          </button>
        </div>

      </div>

      {/* Top Cards */}
      <div className="row g-4 mb-4">

        <div className="col-md-4">
          <div className="card shadow-sm p-4 text-center">
            <h6>Total Leads</h6>
            <h1 className="display-4">125</h1>
            <small className="text-success">
              +25 from last month
            </small>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-4 text-center">
            <h6>New Leads</h6>
            <h1 className="display-4">15</h1>
            <small className="text-success">
              +5 from last month
            </small>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-4 text-center">
            <h6>Won</h6>
            <h1 className="display-4">3</h1>
            <small className="text-success">
              +3 from last month
            </small>
          </div>
        </div>

      </div>

      {/* Recent Leads + Activities */}
      <div className="row g-4 mb-4">

        {/* Recent Leads */}
        <div className="col-md-6">

          <div className="card shadow-sm h-100">

            <div className="card-header bg-white d-flex justify-content-between align-items-center">
              <strong>Recent Leads</strong>
              <small className="text-primary">View all</small>
            </div>

            <div className="card-body">

              {/* Lead 1 */}
              <div className="d-flex justify-content-between align-items-center">

                <div className="d-flex align-items-center">

                  <div
                    className="rounded-circle bg-light d-flex justify-content-center align-items-center me-3"
                    style={{
                      width: "45px",
                      height: "45px",
                      fontWeight: "bold"
                    }}
                  >
                    JS
                  </div>

                  <div>
                    <strong>John Smith</strong>

                    <div
                      style={{
                        fontSize: "14px",
                        color: "#6c757d"
                      }}
                    >
                      Facebook
                    </div>
                  </div>

                </div>

                <span className="badge bg-success">
                  New Lead
                </span>

              </div>

              <hr />

              {/* Lead 2 */}
              <div className="d-flex justify-content-between align-items-center">

                <div className="d-flex align-items-center">

                  <div
                    className="rounded-circle bg-light d-flex justify-content-center align-items-center me-3"
                    style={{
                      width: "45px",
                      height: "45px",
                      fontWeight: "bold"
                    }}
                  >
                    MJ
                  </div>

                  <div>
                    <strong>Mary Jones</strong>

                    <div
                      style={{
                        fontSize: "14px",
                        color: "#6c757d"
                      }}
                    >
                      Google
                    </div>
                  </div>

                </div>

                <span className="badge bg-warning text-dark">
                  Contacted
                </span>

              </div>

              <hr />

              {/* Lead 3 */}
              <div className="d-flex justify-content-between align-items-center">

                <div className="d-flex align-items-center">

                  <div
                    className="rounded-circle bg-light d-flex justify-content-center align-items-center me-3"
                    style={{
                      width: "45px",
                      height: "45px",
                      fontWeight: "bold"
                    }}
                  >
                    JS
                  </div>

                  <div>
                    <strong>John Smith</strong>

                    <div
                      style={{
                        fontSize: "14px",
                        color: "#6c757d"
                      }}
                    >
                      Facebook
                    </div>
                  </div>

                </div>

                <span className="badge bg-success">
                  New Lead
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Activities */}
        <div className="col-md-6">

          <div className="card shadow-sm h-100">

            <div className="card-header bg-white d-flex justify-content-between align-items-center">
              <strong>Today's Activities</strong>
              <small className="text-primary">
                View calendar
              </small>
            </div>

            <div className="card-body">

              <div className="mb-4">
                <strong>10:00 AM</strong>

                <div>Phone Call</div>

                <small className="text-muted">
                  John Smith
                </small>
              </div>

              <hr />

              <div>
                <strong>11:00 AM</strong>

                <div>Site Visit</div>

                <small className="text-muted">
                  Mary Jones
                </small>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Pipeline */}
      <div className="row g-3">

        <div className="col">
          <div className="card shadow-sm">
            <div style={{ height: "4px", background: "#0d6efd" }}></div>
            <div className="card-body text-center">
              <small>New Lead</small>
              <h3>45</h3>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card shadow-sm">
            <div style={{ height: "4px", background: "#fd7e14" }}></div>
            <div className="card-body text-center">
              <small>Contacted</small>
              <h3>20</h3>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card shadow-sm">
            <div style={{ height: "4px", background: "#198754" }}></div>
            <div className="card-body text-center">
              <small>Won</small>
              <h3>20</h3>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card shadow-sm">
            <div style={{ height: "4px", background: "#dc3545" }}></div>
            <div className="card-body text-center">
              <small>Lost</small>
              <h3>20</h3>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card shadow-sm">
            <div style={{ height: "4px", background: "#6c757d" }}></div>
            <div className="card-body text-center">
              <small>Wait List</small>
              <h3>5</h3>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;