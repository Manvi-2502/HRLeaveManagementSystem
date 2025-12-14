function LeaveList({ leaves, updateStatus }) {
  return (
    <>
      <h3>Leave Requests</h3>

      {leaves.length === 0 ? (
        <p>No leave requests yet</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Leave Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {leaves.map((l) => (
              <tr key={l.id}>
                <td>{l.name}</td>
                <td>{l.type}</td>
                <td className={l.status.toLowerCase()}>
                  {l.status}
                </td>

                <td>
                  {l.status === "Pending" && (
                    <>
                      <button
                        className="action-btn approve"
                        onClick={() =>
                          updateStatus(l.id, "Approved")
                        }
                      >
                        ✔
                      </button>

                      <button
                        className="action-btn reject"
                        onClick={() =>
                          updateStatus(l.id, "Rejected")
                        }
                      >
                        ✖
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

export default LeaveList;
