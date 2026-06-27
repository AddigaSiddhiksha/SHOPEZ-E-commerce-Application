import { useState } from 'react';
import Login from '../pages/Login';
import Admin from '../pages/Admin';
import { assets } from '../assets/assets';

const LoginGateway = () => {
  const [role, setRole] = useState('user'); // 'user' or 'admin'

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col items-center justify-center px-4 py-8">
      {/* Brand Logo */}
      <div className="flex flex-col items-center mb-6">
        <LinkToHomeIfAuthenticated role={role}>
          <img src={assets.Shopezz} className="w-40 mb-2 cursor-default select-none" alt="Shopez Logo" />
        </LinkToHomeIfAuthenticated>
        <p className="text-gray-400 text-[10px] uppercase tracking-widest font-semibold select-none">Authentication Portal</p>
      </div>

      {/* Segmented Role Switch Controller */}
      <div className="flex bg-gray-200/80 p-1 rounded-full w-80 mb-2 relative border border-gray-300/40 shadow-inner select-none">
        <button 
          type="button"
          onClick={() => setRole('user')} 
          className={`flex-1 py-2 text-[10px] uppercase tracking-widest font-bold rounded-full transition-all duration-300 relative z-10 ${role === 'user' ? 'text-white' : 'text-gray-500 hover:text-gray-700'}`}
        >
          User Account
        </button>
        <button 
          type="button"
          onClick={() => setRole('admin')} 
          className={`flex-1 py-2 text-[10px] uppercase tracking-widest font-bold rounded-full transition-all duration-300 relative z-10 ${role === 'admin' ? 'text-white' : 'text-gray-500 hover:text-gray-700'}`}
        >
          Admin Account
        </button>
        <div 
          className={`absolute top-1 bottom-1 left-1 w-[154px] bg-black rounded-full transition-transform duration-300 ${role === 'admin' ? 'translate-x-[154px]' : 'translate-x-0'}`}
        />
      </div>

      {/* Render Login Form */}
      <div className="w-full max-w-md">
        {role === 'user' ? <Login isGateway /> : <Admin isGateway />}
      </div>
    </div>
  );
};

// Simple container helper
const LinkToHomeIfAuthenticated = ({ children }) => {
  return <div>{children}</div>;
};

export default LoginGateway;
