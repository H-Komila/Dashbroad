import React, { useState, useEffect } from 'react'; // useEffect qo'shildi
import { useTranslation } from 'react-i18next';
import { Search, Bell, User, Menu, Sun, Moon } from 'lucide-react'; // Sun va Moon lucide-react'dan olindi

const Header = ({ onMenuClick, isOpen }) => {
  const { i18n, t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");

  // Dark mode holatini localStorage'dan olish
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("darkMode") === "true"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark"); // Tailwind uchun 'dark' klassi
      document.body.classList.add("darkMode");
    } else {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("darkMode");
    }
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const handleChangeLanguage = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <header className={`h-16 border-b fixed top-0 right-0 z-[100] flex items-center justify-between px-4 md:px-6 shadow-sm transition-all duration-300
      ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-gray-200'}
      ${isOpen ? 'left-0 lg:left-80' : 'left-0 lg:left-0 xl:left-72'}`}>
      
      <div className="flex items-center gap-2 md:gap-4 flex-1">
        <button 
          onClick={onMenuClick}
          className={`p-2 rounded-lg lg:hidden transition-colors ${darkMode ? 'hover:bg-slate-800 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
        >
          <Menu size={24} />
        </button>

        <div className="relative w-full max-w-[300px] hidden sm:block">
          <input 
            type="text" 
            placeholder={t("search") || "Search..."} 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full h-10 pl-10 pr-4 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none
              ${darkMode ? 'bg-slate-800 text-white placeholder-gray-500' : 'bg-gray-100 text-gray-900'}`}
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        {/* Til tanlash */}
        <select 
          value={i18n.language} 
          onChange={handleChangeLanguage} 
          className={`bg-transparent font-medium text-xs md:text-sm outline-none cursor-pointer border-none
            ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
        >
          <option value="uz" className={darkMode ? 'bg-slate-900 text-white' : ''}>UZ</option>
          <option value="en" className={darkMode ? 'bg-slate-900 text-white' : ''}>EN</option>
          <option value="ru" className={darkMode ? 'bg-slate-900 text-white' : ''}>RU</option>
        </select>

        {/* DARK MODE TUGMASI */}
        <button 
          onClick={() => setDarkMode(!darkMode)} 
          className={`p-2 rounded-full transition-all duration-300 ${darkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-gray-100 text-slate-600 hover:bg-gray-200'}`}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Bildirishnoma */}
        <button className={`relative p-2 rounded-full transition ${darkMode ? 'text-gray-400 hover:bg-slate-800' : 'text-gray-500 hover:bg-gray-100'}`}>
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* User qismi */}
        <div className={`flex items-center gap-2 cursor-pointer p-1 rounded-lg transition ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}>
          <div className="w-8 h-8 md:w-9 md:h-9 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg">
            <User size={18} />
          </div>
          <div className="hidden sm:block">
            <p className={`text-[12px] font-bold leading-none ${darkMode ? 'text-white' : 'text-gray-800'}`}>Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;