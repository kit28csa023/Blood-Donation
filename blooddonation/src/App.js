import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import AddDonor from "./pages/AddDonor";
import DonorList from "./pages/DonorList";
import AddRequest from "./pages/AddRequest";
import RequestList from "./pages/RequestList";

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/add-donor">Add Donor</Link> |{" "}
          <Link to="/donors">Donor List</Link> |{" "}
          <Link to="/add-request">Add Request</Link> |{" "}
          <Link to="/requests">Request List</Link>
        </nav>

        <Routes>
          <Route path="/add-donor" element={<AddDonor />} />
          <Route path="/donors" element={<DonorList />} />
          <Route path="/add-request" element={<AddRequest />} />
          <Route path="/requests" element={<RequestList />} />

       
          <Route path="*" element={<DonorList />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
