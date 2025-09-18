import { useNavigate } from "react-router-dom";
import { Home, ShoppingCart, LogOut } from "lucide-react";
import "./userinfo.css";

function UserInfo() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () =>{
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      localStorage.removeItem("user");
      navigate("/");
    }
  };

  return (
    <div className="header">
      <div className="left">
        <h2>Welcome {storedUser?.username || "Guest"}</h2>
      </div>
      <div className="right">
        <Home className="icon" onClick={() => navigate("/userinfo")} />
        <ShoppingCart className="icon" onClick={() => navigate("/shoppingcart")} />
        <LogOut className="icon" onClick={handleLogout} />
      </div>
    </div>
  );
}

export default UserInfo;
