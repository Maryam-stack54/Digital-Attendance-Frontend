import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import failedMark from "@/assets/failed-mark.png";
import Background from "../assets/pp.jpg";

const ClockInFailed = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-5">
      {/* Background Image */}
      <img
        src={Background}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-[hsl(0_40%_97%)] rounded-2xl shadow-xl border border-destructive/20 p-12 w-full max-w-[480px] flex flex-col items-center z-10"
      >
        <motion.img
          src={failedMark}
          alt="Failed"
          className="w-32 mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-lg font-heading font-bold text-destructive tracking-wider"
        >
          CLOCK-IN FAILED
        </motion.p>
      </motion.div>

      {/* Reset Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate("/scan-page")}
        className="mt-8 bg-destructive text-destructive-foreground px-8 py-3 rounded-full font-bold text-sm tracking-wider hover:opacity-90 transition-opacity shadow-lg shadow-destructive/30"
      >
        RESET
      </motion.button>
    </div>
  );
};

export default ClockInFailed;
