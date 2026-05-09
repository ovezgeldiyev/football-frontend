import React from 'react';
import { NavLink, useLocation } from 'react-router-dom'; // Using react-router-dom for navigation
// import { postEvent } from '@telegram-apps/sdk';


const Navbar: React.FC = () => {
    const location = useLocation(); // Get current location to highlight active link

  const navItems = [
    { path: '/', label: 'Home', img: "home" },
    { path: '/club', label: 'Club', img: "mine" },
    { path: '/bet', label: 'Bet', img: "car" },
    { path: '/friends', label: 'Friends', img: "users" },
    { path: '/earn', label: 'Earn', img: "earn" },
    { path: '/airdrop', label: 'AirDrop', img: "airdrop" },
  ];

  return (
    <nav className="navbar flex justify-space-around align-center bg-[#2D3959] bottom-0 left-0 right-0 z-1000 rounded-t-2xl flex-none">
      {navItems.map((item) => (
        // TODO: Friends icon squashed
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
             `flex flex-col justify-center items-center grow-1 h-[100%] text-[10px] ${isActive ? 'active' : ''}`
           }
          end // Use 'end' prop for exact matching on the root path '/' if needed
          // onClick={() => postEvent('web_app_trigger_haptic_feedback', { type: 'impact', impact_style: 'medium' })}
        >
            <div className="text-[22ps] h-[22px] mb-[4px]">
                <img
                    src={item.img + (location.pathname === item.path ? '.png' : '-faded.png')}
                    alt={item.label}
                    className="h-[22px]"
                />
            </div>
            <div className={location.pathname === item.path ? '' : 'matted-font'}>{item.label}</div>
        </NavLink>
      ))}
    </nav>
  );
};

export default Navbar;
