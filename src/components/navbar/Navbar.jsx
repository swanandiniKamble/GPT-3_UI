import React, { useState } from 'react';
import { RiMenu3Line, RiCloseLargeLine } from 'react-icons/ri';
import './navbar.css';
import logo from '../../assets/logo.svg';

const Menu = () => (
  <>
    <p><a href="#home">Home</a></p>
    <p><a href="#wgpt">What is Gpt-3</a></p>
    <p><a href="#possibility">Open-AI</a></p>
    <p><a href="#features">Case Studies</a></p>
    <p><a href="#blog">Library</a></p>
  </>
);

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <div className="gpt_navbar">
      <div className="gpt_navbar-links_logo">
        <img src={logo} alt="logo" />
      </div>
      
      <div className="gpt_navbar-links_container">
        <Menu />
      </div>

      <div className="gpt_navbar-sign">
        {/* <p>Sign in</p>
         */}
        <button type='button'>Sign in</button>
        <button type="button">Sign up</button>
      </div>

      <div className="gpt_navbar-menu">
        {toggleMenu
          ? <RiCloseLargeLine color="#fff" size={27} onClick={() => setToggleMenu(false)} />
          : <RiMenu3Line color="#fff" size={27} onClick={() => setToggleMenu(true)} />
        }
        
        {toggleMenu && (
          <div className="gpt_navbar-menu_container scale-up-center">
            <div className="gpt_navbar-menu_container-links">
              <Menu />
              <div className="gpt_navbar-menu_container-links-sign">
                <p>Sign in</p>
                <button type="button">Sign up</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
