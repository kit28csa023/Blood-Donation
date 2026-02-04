import axios from "axios";
import { useState } from "react";

function AddDonor() {
  const [data, setData] = useState({
    name: "",
    age: "",
    bloodGroup: "",
    phone: ""
  });

  const submit = async () => {
    if (!data.name || !data.age || !data.bloodGroup || !data.phone) {
      alert("All fields are required");
      return;
    }

    await axios.post("http://localhost:5000/donors/add", {
      ...data,
      bloodGroup: data.bloodGroup.toUpperCase()
    });

    alert("Donor added");
    setData({ name: "", age: "", bloodGroup: "", phone: "" });
  };

  return (
    <div>
      <h2>Add Donor</h2>
      <input placeholder="Name" onChange={e => setData({ ...data, name: e.target.value })} />
      <br />
      <br />
      <input placeholder="Age" onChange={e => setData({ ...data, age: e.target.value })} />
      <br />
      <br />
      <input placeholder="Blood Group" onChange={e => setData({ ...data, bloodGroup: e.target.value })} />
        <br />
        <br />  
      <input placeholder="Phone" onChange={e => setData({ ...data, phone: e.target.value })} />
       <br />
       <br />
      <button onClick={submit}>Add</button>
    </div>
  );
}

export default AddDonor;
