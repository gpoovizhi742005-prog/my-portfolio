
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Poovizhi.</h2>

      

      <div className="nav-links">
        <Link to="/">Home</Link> <hr />
        <Link to="/about">About</Link> <hr />
        <Link to="/skills">Skills</Link> <hr />
        <Link to="/projects">Projects</Link> <hr />
        <Link to="/contact">Contact</Link>
        
      </div>
    
    </nav>
    
  );
}

export default Navbar;
