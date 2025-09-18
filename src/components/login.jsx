import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../app.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();

 
  const validateEmail = (email)=>{
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return "Email is required";
    if (!emailRegex.test(email)) return "Invalid email format";
    return "";
  };

  const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 8) return "Password must be at least 8 characters";
    return "";
  };

  const handleSubmit = async(e)=> {
    e.preventDefault();

    const newEmailError = validateEmail(email);
    const newPasswordError = validatePassword(password);

    setEmailError(newEmailError);
    setPasswordError(newPasswordError);

    if (!newEmailError && !newPasswordError) {
      try {
        // call the backend to api
        const res = await fetch("http://localhost:5000/api/auth/login", {
          method:"POST",
          headers:{"Content-Type": "application/json" },
          body:JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (res.ok) {
          localStorage.setItem("user", JSON.stringify(data.user));

          toast.success("Login Successfully!", { position: "top-right" });
          setTimeout(() => {
            navigate("/userinfo", { state: { username: data.user.username } });
          }, 2000);
        } else {
          toast.error(data.message || "Invalid credentials", {
            position: "top-right",
          });
        }
      } catch (err) {
        console.error(err);
        toast.error("Server error.Try again later.", {
          position: "top-right",
        });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="login-container">
        <h2>User Login</h2>
        <div className="avatar">
          <img src="/image/user.png" alt="User Avatar" />
        </div>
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
        <button type="submit" className="login-button">
          Log In
        </button>
        <ToastContainer />
        <p>
          Don’t have an account?{" "}
          <Link to="/register" className="signup-link">
            Sign up
          </Link>
        </p>
      </div>
    </form>
  );
}

export default Login;
