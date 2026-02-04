import axios from "axios";
import { useEffect, useState } from "react";

function RequestList() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/requests")
      .then(res => setRequests(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Request List</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Blood Group</th>
            <th>Hospital</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {requests.length === 0 ? (
            <tr>
              <td colSpan="4">No requests found</td>
            </tr>
          ) : (
            requests.map(r => (
              <tr key={r._id}>
                <td>{r.patientName}</td>
                <td>{r.bloodGroup}</td>
                <td>{r.hospital}</td>
                <td>{r.phone}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RequestList;
