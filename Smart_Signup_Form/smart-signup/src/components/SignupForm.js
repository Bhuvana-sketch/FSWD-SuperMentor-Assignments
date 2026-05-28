import React, { useState } from "react";

const SignupForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [otp, setOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [isOtpStep, setIsOtpStep] = useState(false);

  // 🔐 Password Validation
  const validatePassword = (password) => {
    return {
      length: password.length >= 6,
      uppercase: /[A-Z]/.test(password),
      number: /[0-9]/.test(password),
    };
  };

  const rules = validatePassword(password);

  // 📝 Signup Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!rules.length || !rules.uppercase || !rules.number) {
      setMessage("❌ Password does not meet requirements");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      setMessage(data.message);
      setOtp(data.otp); // for testing
      setIsOtpStep(true);
    } catch (error) {
      setMessage("❌ Server error");
    }
  };

  // 🔢 OTP Verification
  const handleVerify = async () => {
    try {
      const res = await fetch("http://localhost:5000/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp: enteredOtp }),
      });

      const data = await res.json();
      setMessage(data.message);
    } catch (error) {
      setMessage("❌ Verification failed");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Smart Signup Form</h2>

      {!isOtpStep ? (
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              style={styles.toggle}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          {/* 🎯 Password Rules */}
          <div style={styles.rules}>
            <p style={{ color: rules.length ? "green" : "red" }}>
              ✔ At least 6 characters
            </p>
            <p style={{ color: rules.uppercase ? "green" : "red" }}>
              ✔ One uppercase letter
            </p>
            <p style={{ color: rules.number ? "green" : "red" }}>
              ✔ One number
            </p>
          </div>

          <button type="submit" style={styles.button}>
            Signup
          </button>
        </form>
      ) : (
        <div style={styles.form}>
          <h3>Enter OTP</h3>

          {/* ⚠️ Only for testing */}
          {otp && <p>🔐 OTP: <b>{otp}</b></p>}

          <input
            type="text"
            placeholder="Enter OTP"
            value={enteredOtp}
            onChange={(e) => setEnteredOtp(e.target.value)}
            style={styles.input}
          />

          <button onClick={handleVerify} style={styles.button}>
            Verify OTP
          </button>
        </div>
      )}

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </div>
  );
};

// 🎨 Simple Styling
const styles = {
  container: {
    width: "300px",
    margin: "50px auto",
    textAlign: "center",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    margin: "10px 0",
    padding: "10px",
    fontSize: "16px",
  },
  button: {
    padding: "10px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  toggle: {
    position: "absolute",
    right: "10px",
    top: "12px",
    cursor: "pointer",
  },
  rules: {
    textAlign: "left",
    fontSize: "12px",
  },
};

export default SignupForm;