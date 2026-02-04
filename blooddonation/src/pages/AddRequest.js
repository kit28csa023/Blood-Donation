import axios from "axios";
import { useState } from "react";

function AddRequest() {
  const [data, setData] = useState({
    patientName: "",
    bloodGroup: "",
    hospital: "",
    phone: ""
  });

  const [result, setResult] = useState(null);

  const submit = async () => {
    if (!data.patientName || !data.bloodGroup || !data.hospital || !data.phone) {
      alert("All fields required");
      return;
    }

    const res = await axios.post("http://localhost:5000/requests/add", {
      ...data,
      bloodGroup: data.bloodGroup.toUpperCase()
    });

    setResult(res.data);
  };

  return (
    <div>
      <h2>Add Request</h2>

      <input placeholder="Patient Name" onChange={e => setData({ ...data, patientName: e.target.value })} />
      <br />
      <br />
      <input placeholder="Blood Group" onChange={e => setData({ ...data, bloodGroup: e.target.value })} />
      <br />
      <br />
      <input placeholder="Hospital" onChange={e => setData({ ...data, hospital: e.target.value })} />
      <br />
      <br />
      <input placeholder="Phone" onChange={e => setData({ ...data, phone: e.target.value })} />
      <br />
      <br />
      <button onClick={submit}>Submit</button>

      {result && result.matched && (
        <div>
          <h3>Matched Donors</h3>
          {result.donors.map(d => (
            <p key={d._id}>{d.name} – {d.phone}</p>
          ))}
        </div>
      )}

      {result && !result.matched && (
        <p>We will inform you when blood is available</p>
      )}
    </div>
  );
}

export default AddRequest;
