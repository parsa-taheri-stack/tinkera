import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home, Login } from "./pages/";
import { Navbar } from "./components/";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Router>
        <Routes>
          <Route path="/*" element={<Home />} />
          <Route path="/auth" element={<Login />} />
        </Routes>
      </Router>
    </div>
  );
}
//

export default App;
