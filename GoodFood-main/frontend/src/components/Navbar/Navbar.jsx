import React, { useContext, useState } from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../Context/StoreContext';

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState('home');
  const { 
    getTotalCartAmount, 
    token, 
    setToken, 
    setSearchText 
  } = useContext(StoreContext);

  const [localSearch, setLocalSearch] = useState(''); // local state to track input
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    setToken('');
    navigate('/');
  };

  // ✅ Handle Enter key for search
  const handleSearchKey = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      setSearchText(localSearch); // update context search
      const foodSection = document.getElementById('food-display');
      if (foodSection) {
        foodSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className='navbar'>
      {/* Logo */}
      <Link to='/'>
        <img className='logo' src={assets.food_logo} alt='logo' />
      </Link>

      {/* Menu */}
      <ul className='navbar-menu'>
        <Link to='/' onClick={() => setMenu('home')} className={menu === 'home' ? 'active' : ''}>home</Link>
        <a href='#explore-menu' onClick={() => setMenu('menu')} className={menu === 'menu' ? 'active' : ''}>menu</a>
        <a href='#app-download' onClick={() => setMenu('mob-app')} className={menu === 'mob-app' ? 'active' : ''}>mobile app</a>
        <a href='#footer' onClick={() => setMenu('contact')} className={menu === 'contact' ? 'active' : ''}>contact us</a>
      </ul>

      {/* Right section */}
      <div className='navbar-right'>
        {/* ✅ Search Box */}
        <div className='navbar-search-box'>
          <img src={assets.search_icon} alt='search' />
          <input
            type='text'
            placeholder='Search food...'
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            onKeyDown={handleSearchKey} // trigger on Enter
          />
        </div>

        {/* Cart */}
        <Link to='/cart' className='navbar-search-icon'>
          <img src={assets.basket_icon} alt='cart' />
          <div className={getTotalCartAmount() > 0 ? 'dot' : ''}></div>
        </Link>

        {/* Login / Profile */}
        {!token ? (
          <button onClick={() => setShowLogin(true)}>sign in</button>
        ) : (
          <div className='navbar-profile'>
            <img src={assets.profile_icon} alt='profile' />
            <ul className='navbar-profile-dropdown'>
              <li onClick={() => navigate('/myorders')}>
                <img src={assets.bag_icon} alt='' />
                <p>Orders</p>
              </li>
              <hr />
              <li onClick={logout}>
                <img src={assets.logout_icon} alt='' />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
