import axios from "axios"
import React, { useEffect } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { useNavigate } from "react-router-dom";
import Background from "../assets/scanFailedBg.jpg";

const ScanPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    let scanner;
    let isRunning = false;
    let timeoutId;

    const startScanner = async () => {
      try {
        scanner = new Html5Qrcode("qr-reader");

        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: 300 },
           async(decodedText) => {
            console.log("QR scanned:", decodedText);
            isRunning = false;
            scanner.stop().catch(() => {});
            clearTimeout(timeoutId);

            try {
              // Send scanned QR data to backend
              const { data } = await axios.post(
                `${import.meta.env.VITE_API_URL}/qrScan`,
                { qrData: decodedText }
              );

              console.log("Backend response:", data);
              // Navigate to success page
              navigate("/clock");
            } catch (err) {
              console.error("Attendance error:", err.response?.data || err);
              // Navigate to failure page
              navigate("/clock-in-failed");
            }
          }
        );
      

        isRunning = true;

        // ❌ FAIL after 8 seconds
        timeoutId = setTimeout(() => {
          if (isRunning) {
            isRunning = false;
            scanner.stop().catch(() => {});
            navigate("/clock-in-failed");
          }
        }, 120000);
      } catch (err) {
        console.error("Camera error:", err);
        navigate("/clock-in-failed");
      }
    };

    const timer = setTimeout(startScanner, 500);

    return () => {
      clearTimeout(timer);
      clearTimeout(timeoutId);
      if (scanner && isRunning) {
        scanner.stop().catch(() => {});
      }
    };
  }, [navigate]);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <img
        src={Background}
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
        }}
      />

      <p
        style={{
          position: "absolute",
          top: 40,
          width: "100%",
          textAlign: "center",
          color: "#fff",
          fontSize: 22,
        }}
      >
        Hold the QR code still, in front of the camera
      </p>

      {/* SCAN BOX — NO TRANSFORM */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          marginLeft: "-225px",
          marginTop: "-170px",
          width: 450,
          height: 340,
          background: "#000",
          overflow: "hidden",
          borderRadius: 6,
        }}
      >
        <div id="qr-reader" style={{ width: "100%", height: "100%" }} />
      </div>
    </div>
  );
};

export default ScanPage;
