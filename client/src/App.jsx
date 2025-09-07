import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/homee.jsx";        // ✅ corrected
import Login from "./pages/login.jsx";      // ✅ check case
import Resetpass from "./pages/resetpass.jsx"; // ✅ check case
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div>
      <ToastContainer/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/resetpass" element={<Resetpass />} />
      </Routes>
    </div>
    
  );
}

export default App;
