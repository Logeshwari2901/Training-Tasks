import { Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./userinfo.css";

function ShoppingCart() {
  const navigate = useNavigate();

  const goToUserInfo = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      navigate("/userinfo");
    } else {
      alert("Please login first");
      navigate("/");
    }
  };

  return (
    <div className="cart">
      <div className="left">
        <h2>Your Shopping Cart</h2>
      </div>
      <div className="right">
        <Home className="icon" onClick={goToUserInfo} />
      </div>
    </div>
  );
}

export default ShoppingCart;
