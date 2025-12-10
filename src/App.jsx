import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import ProductDashboard from "./components/ProductDashboard";

function App() {
  // Dummy data
  const productsFromAPI = [
    { id: 1, name: "Laptop", price: 1500, category: "tech" },
    { id: 1, name: "Laptop", price: 1500, category: "tech" }, // duplicate
    { id: 2, name: "Shoes", price: 200, category: "fashion" },
    { id: 3, name: "Phone", price: 800, category: "tech" },
  ];

  return (
    <>
      <ProductDashboard products={productsFromAPI} />
    </>
  );
}

export default App;
