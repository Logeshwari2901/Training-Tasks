import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/login";
import Register from "./components/register";
import UserInfo  from "./components/userInfo";
import ShoppingCart from "./components/shoppingcart";

function App(){
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/userinfo" element={<UserInfo/>}/>
        <Route path="/shoppingcart" element={<ShoppingCart/>}/>
      </Routes>
    </Router>
  );
}

export default App;
