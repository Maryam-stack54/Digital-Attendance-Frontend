import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./staff portal/LandingPage";
import RegisterPage from "./staff portal/RegisterPage";
import StaffQRpage from "./staff portal/StaffQRpage";
import ForgotPassword from "./staff portal/ForgotPassword";
import ResetPassword from "./staff portal/ResetPassword";
import ClockinFailed from "./Security portal/ClockinFailed";
import ScanPage from "./Security portal/ScanPage";
import ClockinSuccess from "./Security portal/ClockinSuccess";
import LoginS from "./Security portal/LoginS";
import ChangePassword from "./Security portal/changePassword";
import LoginPage from "./staff portal/LoginPage";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/staffQR" element={<StaffQRpage/>}/>
        <Route path="/resetPassword/:token" element={<ResetPassword />} />
        <Route path="/forgot-password" element={<ForgotPassword/>}/>
        <Route path="/clock-in-failed" element={<ClockinFailed/>}/>
        <Route path="/clock" element={<ClockinSuccess/>}/>
        <Route path="/scan-page" element={<ScanPage/>}/>
        <Route path="/security-login" element={<LoginS/>}/>
        <Route path="/password-change" element={<ChangePassword />} />


      </Routes>
    </BrowserRouter>
  );
};

export default App;