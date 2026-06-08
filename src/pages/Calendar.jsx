function Calendar() {
return (
<div
style={{
width: "100%",
padding: "24px",
}}
> <div
  className="mb-4"
  style={{
    textAlign: "left"
  }}
> <h2 className="fw-bold mb-0">
Calendar </h2>

    <small className="text-muted">
      View and manage your calendar
    </small>
    <div className="d-flex gap-2 mt-4 mb-4">

  <button
    className="btn btn-primary"
    style={{
      minWidth: "90px"
    }}
  >
    Month
  </button>

  <button
    className="btn btn-outline-secondary"
    style={{
      minWidth: "90px"
    }}
  >
    Week
  </button>

</div>
  </div>

  <div className="row g-3">

    {/* Calendar */}
    <div className="col-lg-9">

      <div className="card shadow-sm">

        <div className="card-body">

          <div className="mb-3 text-center">
            <h5 className="fw-bold mb-0">
              June 2026
            </h5>
          </div>

          <table className="table table-bordered align-middle">

            <thead>
              <tr className="text-center">
                <th>Sun</th>
                <th>Mon</th>
                <th>Tue</th>
                <th>Wed</th>
                <th>Thu</th>
                <th>Fri</th>
                <th>Sat</th>
              </tr>
            </thead>

            <tbody>

              <tr style={{ height: "120px" }}>
                <td className="text-muted">27</td>
                <td className="text-muted">28</td>
                <td className="text-muted">29</td>
                <td className="text-muted">30</td>

                <td>
                  <small className="fw-bold">01</small>

                  <div
                    className="mt-2 p-2 rounded"
                    style={{
                      backgroundColor: "#c8f0d0",
                      fontSize: "12px",
                      lineHeight: "1.2",
                      maxWidth: "110px",
                    }}
                  >
                    <strong>10 AM</strong>
                    <br />
                    Site Visit
                    <br />
                    John Smith
                  </div>
                </td>

                <td>02</td>
                <td>03</td>
              </tr>

              <tr style={{ height: "120px" }}>
                <td>04</td>
                <td>05</td>
                <td>06</td>
                <td>07</td>
                <td>08</td>
                <td>09</td>
                <td>10</td>
              </tr>

              <tr style={{ height: "120px" }}>
                <td>11</td>

                <td>
                  <small className="fw-bold">12</small>

                  <div
                    className="mt-2 p-2 rounded"
                    style={{
                      backgroundColor: "#f5c2d9",
                      fontSize: "12px",
                      lineHeight: "1.2",
                      maxWidth: "110px",
                    }}
                  >
                    <strong>12 PM</strong>
                    <br />
                    Call
                    <br />
                    Lance Case
                  </div>
                </td>

                <td>13</td>
                <td>14</td>

                <td>
                  <small className="fw-bold">15</small>

                  <div
                    className="mt-2 p-2 rounded"
                    style={{
                      backgroundColor: "#f5c2d9",
                      fontSize: "12px",
                      lineHeight: "1.2",
                      maxWidth: "110px",
                    }}
                  >
                    <strong>12 PM</strong>
                    <br />
                    Call
                    <br />
                    Lance Case
                  </div>
                </td>

                <td>16</td>
                <td>17</td>
              </tr>

              <tr style={{ height: "120px" }}>
                <td>18</td>
                <td>19</td>
                <td>20</td>
                <td>21</td>
                <td>22</td>
                <td>23</td>
                <td>24</td>
              </tr>

              <tr style={{ height: "120px" }}>
                <td>25</td>
                <td>26</td>
                <td>27</td>
                <td>28</td>

                <td>
                  <small className="fw-bold">29</small>

                  <div
                    className="mt-2 p-2 rounded"
                    style={{
                      backgroundColor: "#c8f0d0",
                      fontSize: "12px",
                      lineHeight: "1.2",
                      maxWidth: "110px",
                    }}
                  >
                    <strong>10 AM</strong>
                    <br />
                    Site Visit
                    <br />
                    John Smith
                  </div>
                </td>

                <td>30</td>
                <td>31</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>

    {/* Upcoming Events */}
    <div className="col-lg-3">

      <div className="card shadow-sm">

        <div className="card-body">

          <div
  className="d-flex justify-content-between align-items-center mb-4"
  style={{
    whiteSpace: "nowrap"
  }}
>

            <h6
  className="fw-bold mb-0"
  style={{
    fontSize: "16px"
  }}
>
  Upcoming Events
</h6>

          </div>

          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="border-top py-3"
            >
              <div className="fw-bold">
                Site Visit
              </div>

              <small className="text-muted d-block">
                John Smith
              </small>

              <small>
                May 16, 10:00 AM
              </small>
            </div>
          ))}

        </div>

      </div>

    </div>

  </div>

</div>

);
}

export default Calendar;
