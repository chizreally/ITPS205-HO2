import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  return (
    <div style={styles.body}>
      <div style={styles.card}>
        <h1 style={styles.title}>✨ Counter App ✨</h1>

        <div style={styles.counterBox}>
          <h2 style={styles.counterText}>{count}</h2>
        </div>

        <div style={styles.buttonContainer}>
          <button
            style={{ ...styles.button, backgroundColor: "#4CAF50" }}
            onClick={() => setCount(count + 1)}
          >
            Increase
          </button>

          <button
            style={{ ...styles.button, backgroundColor: "#f44336" }}
            onClick={() => setCount(count - 1)}
          >
            Decrease
          </button>

          <button
            style={{ ...styles.button, backgroundColor: "#2196F3" }}
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>

        <div style={styles.inputContainer}>
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={styles.input}
          />
        </div>

        <p style={styles.message}>{message}</p>

        {count >= 5 && (
          <div style={styles.goalBox}>
            🎉 Goal Reached! 🎉
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  body: {
    background: "linear-gradient(to right, #667eea, #764ba2)",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    textAlign: "center",
    width: "400px",
  },

  title: {
    color: "#333",
    marginBottom: "20px",
  },

  counterBox: {
    backgroundColor: "#f3f4f6",
    borderRadius: "15px",
    padding: "20px",
    marginBottom: "20px",
  },

  counterText: {
    fontSize: "48px",
    margin: 0,
    color: "#444",
  },

  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
    marginBottom: "20px",
  },

  button: {
    border: "none",
    color: "white",
    padding: "12px 16px",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "0.3s",
    flex: 1,
  },

  inputContainer: {
    marginBottom: "15px",
  },

  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "16px",
    outline: "none",
  },

  message: {
    color: "#555",
    fontSize: "18px",
    minHeight: "24px",
  },

  goalBox: {
    marginTop: "20px",
    backgroundColor: "#d4edda",
    color: "#155724",
    padding: "15px",
    borderRadius: "10px",
    fontWeight: "bold",
    fontSize: "18px",
  },
};

export default App;