import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";


const Navbar = () => {
const navi = new useNavigate()
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <div className="navmain">

        <div className="navl">
          <i class="fa-solid fa-house housefor"></i><span id="urbn">urbn</span>HAVEN
        </div>

       
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={menuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
        </div>

        <div className={`navm ${menuOpen ? "active" : ""}`}>
          <ul>
            <li>
              <NavLink to="/" onClick={() => setMenuOpen(false)}>
                HOME
              </NavLink>
            </li>

            <li>
              <NavLink to="/browse" onClick={() => setMenuOpen(false)}>
                BROWSE
              </NavLink>
            </li>

            <li>
              <NavLink to="/services" onClick={() => setMenuOpen(false)}>
                SERVICES
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
                CONTACT
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="navr">
          <i className="fa-solid fa-bag-shopping top-bag" onClick={()=>{navi('/browse')}}></i>
        </div>

      </div>
    </div>
  );
};

export default Navbar;