import { NavLink } from "react-router-dom";
import { IoMdMenu } from "react-icons/io";
import "./App.css";
import { useState } from "react";

const App = () => {
  const [MenuResponsive, SetMenuResponsive] = useState(false);
  return (
    <>
      <nav className="navbar">
        <div className="logo">WEBSITE</div>
        <ul className={MenuResponsive ? "listNav active" : "listNav"}>
          <li>
            <NavLink to={"/"}>Home</NavLink>
          </li>
          <li>
            <NavLink to={"/about"}>About</NavLink>
          </li>
          <li>
            <NavLink to={"/contact"}>Contact</NavLink>
          </li>
          <li>
            <NavLink to={"/portfolio"}>Portfolio</NavLink>
          </li>
        </ul>

        <button onClick={() => SetMenuResponsive(!MenuResponsive)}>
          <IoMdMenu className="menu" />
        </button>
      </nav>
    </>
  );
};

export default App;
