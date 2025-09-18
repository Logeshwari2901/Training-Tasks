import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../app.css";

function Register(){
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [usernameError, setUserNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const navigate = useNavigate();

  const validateUserName = (username)=>{
    if (!username) return "Username is required";
    if (username.length < 5) return "Must enter above 5 letters";
    return "";
  };

  const validateEmail =(email)=>{
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return "Email is required";
    if (!emailRegex.test(email)) return "Invalid email";
    return "";
  };

  const validatePassword =(password)=>{
    if (!password) return "Password is required";
    if (password.length < 8) return "Password at least 8 characters";
    return "";
  };

  const validateConfirmPassword = (password, confirmPassword)=>{
    if (!confirmPassword) return "Confirm password is required";
    if (password !== confirmPassword) return "Passwords don't match";
    return "";
  };

  const handleSubmit = async (e)=>{
    e.preventDefault();

    
    const newUserNameError = validateUserName(username);
    const newEmailError = validateEmail(email);
    const newPasswordError = validatePassword(password);
    const newConfirmPasswordError = validateConfirmPassword(password, confirmPassword);

    setUserNameError(newUserNameError);
    setEmailError(newEmailError);
    setPasswordError(newPasswordError);
    setConfirmPasswordError(newConfirmPasswordError);

    if (!newUserNameError && !newEmailError && !newPasswordError && !newConfirmPasswordError) {
      try {
        const res = await fetch("http://localhost:5000/api/auth/register", {
          method: "POST",
          headers: {"Content-Type":"application/json" },
          body: JSON.stringify({ username, email, password }),
        });

        const data = await res.json();

        if (res.ok) {
          toast.success("✅ Registered Successfully!", { position: "top-right" });

          setTimeout(() => {
            navigate("/");
          }, 2000);
        } else {
          toast.error(data.message || "Registration failed", { position: "top-right" });
        }
      } catch (error) {
        console.error("Error:", error);
        toast.error("⚠️ Server error. Try again later.", { position: "top-right" });
      }
    } else {
      toast.error("Please fix errors before submitting", { position: "top-right" });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="login-container">
        <div className="avatar">
          <img src="/image/user.png" alt="User Avatar" />
        </div>

        <h2 className="form-title">Create Account</h2>

        <d className="login-row">
          <input
            type="text"
            placeholder="User Name"
            value={username}
            onChange={(e) => setUserName(e.target.value)}
          />
          {usernameError && <span className="error">{usernameError}</span>}
        </d>
        <div className="login-row">
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {emailError && <span className="error">{emailError}</span>}
        </div>
        <div className="login-row">
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {passwordError && <span className="error">{passwordError}</span>}
        </div>
        <div className="login-row">
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {confirmPasswordError && <span className="error">{confirmPasswordError}</span>}
        </div>
        <button type="submit" className="login-button">
          Register
        </button>
        <ToastContainer />

        <p className="signup-text">
          Already have an account?{" "}
          <Link to="/" className="signup-link">
            Login
          </Link>
        </p>
      </div>
    </form>
  );
}

export default Register;
