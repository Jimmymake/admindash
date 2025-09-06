import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import New from "./pages/New/New";
import Customers from "./pages/Customers/Customers";
import Single from "./pages/Single/Single";
import Product from "./pages/Products/Product";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/products" element={<Product />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/:customerid" element={<Single />} />
          <Route path="/products/:productid" element={<Single />} />{" "}
          {/* //for single product */}
          <Route path="/products/:productid/new" element={<New />} />
          <Route path="/customers/:customerid/new" element={<New />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
