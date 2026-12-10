import React, { useContext } from "react";
import Headroom from "react-headroom";
import "./Header.scss";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import StyleContext from "../../contexts/StyleContext";

function Header() {
  const { isDark } = useContext(StyleContext);
  const links = [
    ["Home", "home"],
    ["About", "about"],
    ["Projects", "projects"],
    ["Experience", "experience"],
    ["AI", "ai"],
    ["Skills", "skills"],
    ["Resume", "resume"],
    ["Contact", "contact"],
  ];

  return (
    <Headroom>
      <header className={isDark ? "dark-menu header" : "header"}>
        <a href="#home" className="logo" aria-label="Rupak Giri home">
          <span className="logo-mark">RG</span>
        </a>
        <input className="menu-btn" type="checkbox" id="menu-btn" />
        <label className="menu-icon" htmlFor="menu-btn" aria-label="Toggle navigation">
          <span className={isDark ? "navicon navicon-dark" : "navicon"}></span>
        </label>
        <ul className={isDark ? "dark-menu menu" : "menu"}>
          {links.map(([label, id]) => (
            <li key={id}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
          <li className="nav-theme"><ToggleSwitch /></li>
          <li><a className="nav-cta" href="#contact">Let's Talk</a></li>
        </ul>
      </header>
    </Headroom>
  );
}
export default Header;
