import React from "react";
import Navbar from "./components/Navbar";
import Time from "./components/Time";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Page from "./components/Page";
import Blog from "./components/Blog";
import Shop from "./components/Shop";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Menu from "./components/Menu";

function App () {
  return (
    <>
    <Time/>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Page" element={<Page/>}/>
     <Route path="/Menu" element={<Menu/>}/>
      <Route path="/Blog" element={<Blog/>}/>
      <Route path="/Shop" element={<Shop/>}/>
      <Route path="/Contact" element={<Contact/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}
export default App;