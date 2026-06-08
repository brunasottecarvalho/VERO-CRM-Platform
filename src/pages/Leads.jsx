function Leads() {
  return (
    <div className="container-fluid">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Leads</h2>

        <div className="d-flex gap-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search leads..."
            style={{ width: "250px" }}
          />

          <button className="btn btn-primary">
            + New Lead
          </button>
        </div>
      </div>

      <div className="card shadow-sm border-0">
        <div className="table-responsive">

          <table className="table table-hover align-middle mb-0">

            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>City</th>
                <th>Status</th>
                <th>Source</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>John Smith</td>
                <td>407-555-1234</td>
                <td>john@email.com</td>
                <td>Orlando, FL</td>

                <td>
                  <span className="badge bg-success">
                    New Lead
                  </span>
                </td>

                <td>Facebook</td>
                <td>
  <button className="btn btn-sm btn-outline-primary">
    View
  </button>
</td>
              </tr>

              <tr>
                <td>Mary Jones</td>
                <td>407-555-5678</td>
                <td>mary@email.com</td>
                <td>Winter Garden, FL</td>

                <td>
                  <span className="badge bg-warning text-dark">
                    Contacted
                  </span>
                </td>

                <td>Google</td>
                <td>
  <button className="btn btn-sm btn-outline-primary">
    View
  </button>
</td>
              </tr>

            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
}

export default Leads;