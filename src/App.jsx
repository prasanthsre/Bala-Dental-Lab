import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import Header from "./component/home/Header";
import Footer from "./component/home/Footer";
import Home from "./component/home/Home";
import ProductMenu from "./component/ProductMenu";
import ProductDetails from "./component/productDetails";
import ProductPortfolio from "./component/ProductPage/ProductPortfolio";
import ProductExplain from "./component/ProductPage/ProductExplain";
import ProductBrandPage from "./component/ProductPage/ProductBrandPage";
 
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductMenu />} />
          <Route path="/productDetails/:id" element={<ProductDetails />} />
          <Route path="/productPortfolio" element={<ProductPortfolio />} />
          <Route path="/ProductExplain/:id" element={<ProductExplain />} />
          <Route path="/productBrands" element={ <ProductBrandPage />} /> {/* ✅ New route */}
        </Routes>

        <Footer />
      </BrowserRouter>

      <div className="text-center my-3 text-primary small"></div>
    </div>
  );
};

export default App;
