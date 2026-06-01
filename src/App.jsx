import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";

import Landing from "./pages/Landing";
import Browse from "./pages/Browse";
import TaskDetail from "./pages/TaskDetail";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import About from "./pages/About";

function App() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] font-[Manrope,system-ui,sans-serif] text-[#1C2219] antialiased">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/task/:id" element={<TaskDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<About />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
