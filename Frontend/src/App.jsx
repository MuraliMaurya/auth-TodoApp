import React from "react";
import { Route, Router, Routes } from "react-router-dom";
import About from "./Components/About";
import Home from "./Components/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";
import VerifyOTP from "./pages/VerifyOTP";
import ForgotPassword from "./pages/ForgotPassword";

import ResetPassword from "./pages/ResetPassword";
import { Forgototp } from "./pages/Forgototp";
import AddTask from "./Components/AddTask";


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>} />
      <Route path="/verifyEmail" element={<VerifyEmail/>}/>
      <Route path="/verifyOTP" element={<VerifyOTP/>} />

      <Route path="/forgot-password" element={<ForgotPassword/>} />
      <Route path="/forgot-otp" element={<Forgototp/>} />
      <Route path="/Reset-password" element={<ResetPassword/>} />

      {/* Add Task */}

      <Route path="/AddTask" element={<AddTask/>} />
    
    </Routes>
  );
};

export default App;
