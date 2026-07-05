import React from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";

const NavBar = () => {
  return (
    <>
   <nav className='NavBar'>

     <div className="logo">
           Student Portal
        </div>

      <div className="nav-links">
      <Link to="/Student">Student</Link>
      <Link to="/Teacher">Teacher</Link>
      <Link to="/Home">Home</Link>
      <Link to="/About">About</Link>
      <Link to="/Contact">Contact</Link>
      </div>

    </nav>
      

    </>
  )
}

export default NavBar