import axios from "axios";
import { useEffect, useState } from "react";

function DonorList() {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/donors")
      .then(res => setDonors(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Donor List</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Blood Group</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {donors.length === 0 ? (
            <tr>
              <td colSpan="4">No donors found</td>
            </tr>
          ) : (
            donors.map(d => (
              <tr key={d._id}>
                <td>{d.name}</td>
                <td>{d.age}</td>
                <td>{d.bloodGroup}</td>
                <td>{d.phone}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DonorList;
