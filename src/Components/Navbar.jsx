import React, { useContext } from 'react';
import './Navbar.css';
import logo from '../assets/logo.png';
import arrow_icon from '../assets/arrow_icon.png';
import { CoinContext } from '../Context/CoinContext.jsx';
import {Link} from 'react-router-dom';

const Navbar = () => {
  const { setCurrency } = useContext(CoinContext);

  const currencyHandler = (event) => {
    switch (event.target.value) {
      case "usd":
        setCurrency({ name: "usd", symbol: "$" });
        break;
      case "pkr":
        setCurrency({ name: "pkr", symbol: "₨" });
        break;
      case "eur":
        setCurrency({ name: "eur", symbol: "€" });
        break;
      default:
        setCurrency({ name: "usd", symbol: "$" });
    }
  };

  return (
    <div className='navbar'>
      <Link to ="/">
      <img src={logo} className='logo' />
      </Link>
  
      <ul>
        <Link to ="/"><li>Home</li></Link>
        <li>Features</li>
        <li>Pricing</li>
        <li>Blog</li>
      </ul>

      <div className="navbar-right">
        <select onChange={currencyHandler}>
          <option value="usd">USD</option>
          <option value="pkr">PKR</option>
          <option value="eur">EUR</option>
        </select>
       <Link to="/signup"><button>Sign-up <img src={arrow_icon} /></button></Link>
      </div>
    </div>
  );
};

export default Navbar;
