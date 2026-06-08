function Settings() {
  return (
    <div className="container-fluid">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-5">

        <h2
          className="fw-bold"
          style={{
            fontSize: "32px"
          }}
        >
          Settings
        </h2>

        <div className="d-flex gap-3">

          <input
            type="text"
            className="form-control"
            placeholder="Search settings..."
            style={{ width: "250px" }}
          />

          <button className="btn btn-primary">
            + New Lead
          </button>

        </div>

      </div>

      {/* TOP */}
      <div className="row g-3 mb-3">

        {/* Company Information */}
       <div className="col-md-6">

          <div className="card shadow-sm h-100">

            <div className="card-body p-4">

              <h6 className="fw-bold mb-3">
                Company Information
              </h6>

              <hr />

              <div className="row">

                <div className="col-6">

                  <div
                    className="border rounded d-flex align-items-center justify-content-center mb-3"
                    style={{
  height: "140px",
  minWidth: "120px"
}}
                  >
                    <h3 className="fw-bold text-secondary m-0">
  LOGO
</h3>
                  </div>

                  <button
                    className="btn btn-light shadow-sm w-100"
                    style={{
  whiteSpace: "nowrap",
  minWidth: "140px",
  height: "44px"
}}
                  >
                    Change Logo
                  </button>

                </div>

                <div className="col-6">

                  <div className="mb-3">

                    <label className="small">
                      Company Name
                    </label>

                    <input
                      className="form-control"
                      defaultValue="ABC Company"
                    />

                  </div>

                  <div className="mb-3">

                    <label className="small">
                      Phone
                    </label>

                    <input
                      className="form-control"
                      defaultValue="333-333-333"
                    />

                  </div>

                  <div className="mb-3">

                    <label className="small">
                      Email
                    </label>

                    <input
                      className="form-control"
                      defaultValue="me@email.com"
                    />

                  </div>

                  <div className="mb-4">

                    <label className="small">
                      Address
                    </label>

                    <input
                      className="form-control"
                      defaultValue="123 Main St. Orlando, FL"
                    />

                  </div>

                  <button
  className="btn btn-primary"
  style={{
    width: "150px",
    whiteSpace: "nowrap"
  }}
>
                    Save Changes
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* USERS */}
        <div className="col-md-6">

          <div className="card shadow-sm h-100">

            <div className="card-body p-4">

              <div className="d-flex justify-content-between align-items-center mb-3">

                <h6 className="fw-bold m-0">
                  Users
                </h6>

                <a href="/">
                  + Add User
                </a>

              </div>

              <hr />

              {[
                {
                  initials: "LS",
                  name: "Lucia Smith",
                  role: "Owner",
                  email: "lucia@gmail.com",
                },
                {
                  initials: "MJ",
                  name: "Marcio Junior",
                  role: "Sales",
                  email: "marcio@gmail.com",
                },
                {
                  initials: "LC",
                  name: "Lance Case",
                  role: "Sales",
                  email: "lancecase@gmail.com",
                },
              ].map((user, index) => (
                <div
  key={index}
  className="d-flex justify-content-between align-items-center border-bottom py-3"
  style={{
    gap: "12px"
  }}
>
                  <div
  className="d-flex align-items-center gap-3"
  style={{
    flex: 1
  }}
>

                    <div
                      className="rounded-circle bg-light d-flex align-items-center justify-content-center fw-bold"
                      style={{
                        width: "48px",
                        height: "48px",
                      }}
                    >
                      {user.initials}
                    </div>

                    <div
  style={{
    textAlign: "left"
  }}
>

  <div className="fw-bold">
    {user.name}
  </div>

  <small className="text-muted">
    {user.email}
  </small>

</div>

                  </div>

                  <span
  className="badge bg-primary"
  style={{
    fontSize: "11px",
    padding: "6px 10px",
    minWidth: "55px"
  }}
>
  {user.role}
</span>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="row g-3">

        {/* Timeline Stages */}
        <div className="col-md-4 text-start">

          <div className="card shadow-sm h-100">

            <div className="card-body p-4">

              <div className="d-flex justify-content-between align-items-center mb-3">

                <h6 className="fw-bold m-0">
                  Timeline Stages
                </h6>

                <a href="/">
                  + Add Stage
                </a>

              </div>

              <hr />

              {[
                "New Lead",
                "Contacted",
                "Proposal",
                "Won",
                "Lost",
                "Wait List",
              ].map((stage) => (
                <div
                  key={stage}
                  className="border rounded p-3 mb-2"
style={{
  textAlign: "left"
}}
style={{
  textAlign: "left"
}}
                >
                  {stage}
                </div>
              ))}

            </div>

          </div>

        </div>

        {/* Lead Sources */}
        <div className="col-md-4">

          <div className="card shadow-sm h-100">

            <div className="card-body p-4">

              <div className="d-flex justify-content-between align-items-center mb-3">

                <h6
  className="fw-bold m-0"
  style={{
    textAlign: "left",
    width: "100%"
  }}
>
  Lead Sources
</h6>

                <a href="/">
                  + Add Source
                </a>

              </div>

              <hr />

              {[
                "Facebook",
                "Website",
                "WordPress",
                "Zapier",
                "Manual",
              ].map((item) => (
                <div
                  key={item}
                  className="border-bottom py-3"
style={{
  textAlign: "left"
}}
                >
                  {item}
                </div>
              ))}

            </div>

          </div>

        </div>

        {/* Integrations */}
        <div className="col-md-4">

          <div className="card shadow-sm h-100">

            <div className="card-body p-4">

              <h6 className="fw-bold mb-3">
                Integrations
              </h6>

              <hr />

              {[
                "Facebook",
                "Google Ads",
                "Website Forms",
                "Zapier",
                "Manual",
              ].map((item) => (
                <div
                  key={item}
                  className="d-flex justify-content-between align-items-center border-bottom py-3"
                >
                  <span
  style={{
    textAlign: "left"
  }}
>
  {item}
</span>

                  <button className="btn btn-sm btn-outline-primary">
                    Configure
                  </button>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Settings;