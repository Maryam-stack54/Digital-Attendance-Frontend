import React, { useState, useEffect } from "react";
import axios from "axios"
import { motion } from "framer-motion";
import { QrCode, Download, FileText, LogOut, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import staffImg from "@/assets/staff.png";
import Background from "../assets/staffQR-bg.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" },
  }),
};

const StaffQRPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [qrCode, setQrCode] = useState("");

useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/qrCode`,
        { withCredentials: true }
      );
      setName(res.data.name);
      setEmail(res.data.email);
      setQrCode(res.data.qrCodeImage);
    } catch (error) {
      console.error("Failed to fetch QR data:", error);
    }
  };

  fetchData();
}, []);


  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center -z-10"
        style={{ backgroundImage: `url(${Background})` }}
      />
      <div className="absolute inset-0 -z-10 bg-black/25 backdrop-blur-sm" />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto relative z-10"
      >
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center group-hover:scale-105 transition-transform">
            <QrCode className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-foreground">Attendee</span>
        </Link>

        <div className="flex gap-4">
          <Link
            to="/resetPassword"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Lock className="w-4 h-4" />
            Reset Password
          </Link>
          <Link
            to="/"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Link>
        </div>
      </motion.header>

      {/* Main content */}
      <div className="flex items-center justify-center px-5 py-10 relative z-10">
        <div className="w-full max-w-5xl flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Left - Profile */}
          <motion.div className="flex-1 text-center md:text-left" initial="hidden" animate="visible">
            <motion.h1
              variants={fadeUp}
              custom={0}
              className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-1"
            >
              Welcome! <span className="text-primary">{name}</span>
            </motion.h1>
            <motion.p variants={fadeUp} custom={1} className="text-sm text-muted-foreground mb-8">
              {email}
            </motion.p>
            <motion.img
              variants={fadeUp}
              custom={2}
              src={staffImg}
              alt="Staff"
              className="w-full max-w-md mx-auto md:mx-0 rounded-2xl shadow-lg"
            />
          </motion.div>

          {/* Right - QR */}
          <motion.div className="flex-1 flex flex-col items-center" initial="hidden" animate="visible">
            <motion.div
              variants={fadeUp}
              custom={1}
              className="w-64 h-56 md:w-80 md:h-72 bg-card rounded-2xl border border-border shadow-lg flex flex-col items-center justify-center gap-3 mb-6"
            >
              <QrCode className="w-20 h-20 text-muted-foreground/40" />
              {qrCode && <img src={qrCode} alt="QR Code" />}
              <p className="text-sm text-muted-foreground">Your Unique QR Code</p>
            </motion.div>

            <motion.button
              variants={fadeUp}
              custom={2}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-primary text-primary-foreground px-10 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4" />
              DOWNLOAD
            </motion.button>

            <motion.a
              variants={fadeUp}
              custom={3}
              href="#"
              className="mt-3 text-xs text-primary hover:underline flex items-center gap-1"
            >
              <FileText className="w-3 h-3" />
              Download PDF
            </motion.a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default StaffQRPage;
