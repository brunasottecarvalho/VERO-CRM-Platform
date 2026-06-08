function Timeline() {
  return (
    <div
      className="container-fluid"
      style={{
        paddingLeft: "40px",
        paddingTop: "20px",
      }}
    >
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-5">
        <h2 className="fw-bold">Timeline</h2>

        <div className="d-flex gap-3 align-items-center">
          <input
            type="text"
            className="form-control"
            placeholder="Search leads..."
            style={{ width: "250px" }}
          />

          <div className="btn btn-primary">
            + New Lead
          </div>
        </div>
      </div>

      {/* Kanban */}
      <div
  style={{
    display: "flex",
    gap: "16px",
    overflowX: "auto",
    overflowY: "hidden",
    width: "100%",
    alignItems: "flex-start"
  }}
>
        {/* NEW LEAD */}
        <div
          className="card shadow-sm"
          style={{
            width: "px",
            minHeight: "550px",
            flexShrink: 0,
          }}
        >
          <div className="card-body">
            <h6
              className="fw-bold text-center mb-2"
              style={{ fontSize: "14px" }}
            >
              New Lead
            </h6>

            <div
              className="card p-2 text-center shadow-sm"
              style={{ fontSize: "12px" }}
            >
              <div className="fw-bold">John Smith</div>
<div>407-555-1234</div>
<div>Orlando, FL</div>
<div className="text-secondary">Pool Enclosure</div>
            </div>
          </div>
        </div>

        {/* CONTACTED */}
        <div
          className="card shadow-sm"
          style={{
            width: "px",
            minHeight: "550px",
            flexShrink: 0,
          }}
        >
          <div className="card-body">
            <h6
              className="fw-bold text-center mb-2"
              style={{ fontSize: "14px" }}
            >
              Contacted
            </h6>

            <div
              className="card p-2 text-center shadow-sm"
              style={{ fontSize: "12px" }}
            >
              <div className="fw-bold">Mary Jones</div>
              <div>407-555-5678</div>
              <div>Winter Garden, FL</div>
              <div className="text-secondary">Screen Room</div>
            </div>
          </div>
        </div>

        {/* PROPOSAL */}
        <div
          className="card shadow-sm"
          style={{
            width: "px",
            minHeight: "550px",
            flexShrink: 0,
          }}
        >
          <div className="card-body">
            <h6
              className="fw-bold text-center mb-2"
              style={{ fontSize: "14px" }}
            >
              Proposal
            </h6>

            <div
              className="card p-2 text-center shadow-sm"
              style={{ fontSize: "12px" }}
            >
              <div className="fw-bold">Robert Davis</div>
              <div>321-555-9988</div>
              <div>Clermont, FL</div>
              <div className="text-secondary">Patio Cover</div>
            </div>
          </div>
        </div>

        {/* WON */}
        <div
          className="card shadow-sm"
          style={{
            width: "px",
            minHeight: "550px",
            flexShrink: 0,
          }}
        >
          <div className="card-body">
            <h6
              className="fw-bold text-center mb-2"
              style={{ fontSize: "14px" }}
            >
              Won
            </h6>

            <div
              className="card p-2 text-center shadow-sm"
              style={{ fontSize: "12px" }}
            >
              <div className="fw-bold">Jennifer Brown</div>
              <div>407-555-7777</div>
              <div>Ocoee, FL</div>
              <div className="text-secondary">Pool Enclosure</div>
            </div>
          </div>
        </div>

        {/* LOST */}
        <div
          className="card shadow-sm"
          style={{
            width: "px",
            minHeight: "550px",
            flexShrink: 0,
          }}
        >
          <div className="card-body">
            <h6
              className="fw-bold text-center mb-2"
              style={{ fontSize: "14px" }}
            >
              Lost
            </h6>

            <div
              className="card p-2 text-center shadow-sm"
              style={{ fontSize: "12px" }}
            >
              <div className="fw-bold">Mike Wilson</div>
              <div>407-555-8888</div>
              <div>Kissimmee, FL</div>
              <div className="text-secondary">Screen Room</div>
            </div>
          </div>
        </div>

        {/* WAIT LIST */}
        <div
          className="card shadow-sm"
          style={{
            width: "px",
            minHeight: "550px",
            flexShrink: 0,
          }}
        >
          <div className="card-body">
            <h6
              className="fw-bold text-center mb-2"
              style={{ fontSize: "14px" }}
            >
              Wait List
            </h6>

            <div
              className="card p-2 text-center shadow-sm"
              style={{ fontSize: "12px" }}
            >
              <div className="fw-bold">Sarah Johnson</div>
              <div>407-555-1111</div>
              <div>Orlando, FL</div>
              <div className="text-secondary">Pool Enclosure</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Timeline;