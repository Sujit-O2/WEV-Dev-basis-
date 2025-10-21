import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function ResultFetcher() {
  const [regNo, setRegNo] = useState("");
  const [html, setHtml] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchResult = async () => {
    if (!regNo) {
      setError("⚠️ Please enter a registration number");
      return;
    }
    setLoading(true);
    setError("");
    setHtml("");

    try {
      // Example BPUT result URL (replace with actual)
      const bputUrl = `https://bputexam.in/studentresult/resultpublished/1234/${regNo}`;
      const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(
        bputUrl
      )}`;

      const res = await axios.get(proxyUrl);
      setHtml(res.data.contents);
    } catch (err) {
      setError("❌ Could not fetch result. Try again later.");
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={styles.card}
      >
        <h1 style={styles.title}>🎓 BPUT Result Checker</h1>

        <div style={styles.inputContainer}>
          <input
            type="text"
            placeholder="Enter Registration Number"
            value={regNo}
            onChange={(e) => setRegNo(e.target.value)}
            style={styles.input}
          />
          <button onClick={fetchResult} style={styles.button}>
            {loading ? "Fetching..." : "Get Result"}
          </button>
        </div>

        {error && <p style={styles.error}>{error}</p>}

        {html && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={styles.resultBox}
          >
            <h2 style={styles.subtitle}>📊 Result Preview</h2>
            <iframe
              title="result"
              srcDoc={html}
              style={styles.iframe}
            />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

// Inline styles
const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  card: {
    background: "#fff",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    padding: "30px",
    width: "100%",
    maxWidth: "700px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  inputContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
  },
  input: {
    flex: 1,
    padding: "12px",
    border: "2px solid #ccc",
    borderRadius: "8px",
    fontSize: "16px",
    outline: "none",
  },
  button: {
    background: "#764ba2",
    color: "#fff",
    fontWeight: "600",
    padding: "12px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
  },
  error: {
    color: "red",
    textAlign: "center",
    fontWeight: "500",
    marginTop: "5px",
  },
  resultBox: {
    marginTop: "20px",
  },
  subtitle: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#444",
  },
  iframe: {
    width: "100%",
    height: "400px",
    border: "2px solid #ccc",
    borderRadius: "10px",
  },
};
