import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Saidbar from '../Saidbar/Saidbar';
import Header from '../Header/Header';

const Layout = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen  flex">
      <Saidbar isOpen={isOpen} setIsOpen={setIsOpen} />

    
      <div className={`flex-1 flex flex-col transition-all duration-300 
        ${isOpen ? 'lg:ml-80' : 'lg:ml-0 xl:ml-80'}`}>
        <Header 
          isOpen={isOpen} 
          onMenuClick={() => setIsOpen(!isOpen)} 
        />

        <main className="p-4 md:p-8 mt-16 flex-1 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;