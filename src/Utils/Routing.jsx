import { Routes, Route } from "react-router-dom";
import Home from "../Components/Home";
import ProductDetails from "../Components/ProductDetails";
import Create from "../Components/Create";
import Edit from "../Components/Edit";

export default function Routing() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create" element={<Create />} />
      <Route path="/edit/:id" element={<Edit />}></Route>
      <Route path="/products/:id" element={<ProductDetails />} />
    </Routes>
  );
}
