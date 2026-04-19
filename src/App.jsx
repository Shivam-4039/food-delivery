import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Delivery from './Delivery';
import Dining from './Dining';
import Nightlife from './Nightlife';
import Cart from './Cart';
import Login from './Login';
import Signup from './Signup';

function App() {
  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-white/60 dark:bg-stone-900/60 backdrop-blur-md shadow-[0_12px_32px_rgba(76,33,44,0.06)]">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto font-['Plus_Jakarta_Sans'] tracking-tight">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-black text-red-700 dark:text-red-500 italic">The Culinary Editorial</Link>

            <div className="hidden md:flex items-center bg-surface-container-low rounded-xl px-4 py-2 w-[500px]">
              <div className="flex items-center gap-2 pr-4 border-r border-outline-variant/30">
                <span className="material-symbols-outlined text-primary" data-icon="location_on">location_on</span>
                <span className="text-sm font-medium">New Delhi, DL</span>
              </div>
              <div className="flex items-center gap-2 pl-4 flex-1">
                <span className="material-symbols-outlined text-on-surface-variant" data-icon="search">search</span>
                <input className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-on-surface-variant/60" placeholder="Search for 'Sushi'..." type="text"/>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-8">
              <Link to="/delivery" className="text-red-700 dark:text-red-500 font-bold border-b-2 border-red-700">Delivery</Link>
              <Link to="/dining" className="text-stone-600 dark:text-stone-400 font-medium hover:text-red-600 transition-colors">Dining</Link>
              <Link to="/nightlife" className="text-stone-600 dark:text-stone-400 font-medium hover:text-red-600 transition-colors">Nightlife</Link>
            </div>
            <div className="flex gap-4">
              <Link to="/cart" className="active:scale-95 transition-transform duration-200">
                <span className="material-symbols-outlined text-on-surface text-2xl" data-icon="shopping_cart">shopping_cart</span>
              </Link>
              <Link to="/login" className="active:scale-95 transition-transform duration-200">
                <span className="material-symbols-outlined text-on-surface text-2xl" data-icon="account_circle">account_circle</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/dining" element={<Dining />} />
        <Route path="/nightlife" element={<Nightlife />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      {/* FAB for mobile */}
      <button className="md:hidden fixed bottom-24 right-6 bg-primary text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center z-40 active:scale-90 transition-transform">
        <span className="material-symbols-outlined text-3xl" data-icon="restaurant_menu">restaurant_menu</span>
      </button>

      {/* BottomNavBar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white dark:bg-stone-900 shadow-[0_-8px_24px_rgba(76,33,44,0.04)] rounded-t-3xl font-['Inter'] text-[11px] font-semibold">
        <Link to="/delivery" className="flex flex-col items-center justify-center text-red-700 dark:text-red-500 scale-110 transition-all">
          <span className="material-symbols-outlined text-2xl mb-1" data-icon="delivery_dining" style={{fontVariationSettings: "'FILL' 1"}}>delivery_dining</span>
          <span>Delivery</span>
        </Link>
        <Link to="/dining" className="flex flex-col items-center justify-center text-stone-400 dark:text-stone-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full p-1 transition-all">
          <span className="material-symbols-outlined text-2xl mb-1" data-icon="restaurant">restaurant</span>
          <span>Dining</span>
        </Link>
        <Link to="/nightlife" className="flex flex-col items-center justify-center text-stone-400 dark:text-stone-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full p-1 transition-all">
          <span className="material-symbols-outlined text-2xl mb-1" data-icon="confirmation_number">confirmation_number</span>
          <span>Nightlife</span>
        </Link>
        <a className="flex flex-col items-center justify-center text-stone-400 dark:text-stone-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full p-1 transition-all" href="#">
          <span className="material-symbols-outlined text-2xl mb-1" data-icon="payments">payments</span>
          <span>Money</span>
        </a>
      </nav>
    </>
  );
}

export default App;
