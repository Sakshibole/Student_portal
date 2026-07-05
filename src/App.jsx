import React from "react";
import NavBar from "./NavBar";
import "./App.css";
import { Route,Routes } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Student from "./components/Student";
import Teacher from "./components/Teacher";

const App = () => {
  return (
    <>
     <NavBar/>
      <Routes>
                 <Route path="/Student" element={<Student/>}/>
                 <Route path="/Teacher" element={<Teacher/>}/>
                 <Route path="/Home" element={<Home/>}/>
                 <Route path="/About" element={<About/>}/>
                 <Route path="/Contact" element={<Contact/>}/>
            </Routes>
    </>
  );
};

export default App;