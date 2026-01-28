import React from 'react'
import { Link } from 'react-router-dom'
import { X, Users, LayoutDashboard, GraduationCap, FileText, PieChart, Calendar as CalendarIcon } from 'lucide-react' 
import { FiLogOut } from "react-icons/fi";
import { useTranslation } from 'react-i18next';

const Saidbar = ({ isOpen, setIsOpen }) => {
  const { t } = useTranslation();

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[140] lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <div className={`bg-gradient-to-t from-cyan-600 via-cyan-400 to-pink-400 h-screen fixed top-0 bottom-0 transition-all duration-300 z-[150] 
        ${isOpen ? 'left-0 w-72' : '-left-full lg:left-0 lg:w-20 xl:w-72'}`}>
        
        <div className='p-5 relative'>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 text-white lg:hidden"
            >
              <X size={24} />
            </button>

            <div className='mt-12 text-center'>
                <h1 className='mb-10 title text-[24px] xl:text-[34px] font-black text-white leading-tight'>
                    {t("saidbar.link")}
                </h1>
                <hr className='border-gray-300/30 mb-5'/>
            </div>
            
            <ul className='flex flex-col gap-2'>
                {[
                  { to: "/dashboard", icon: <LayoutDashboard size={20}/>, label: t("saidbar.link") },
                  { to: "/students", icon: <GraduationCap size={20}/>, label: t("saidbar.link1") },
                  { to: "/teachers", icon: <Users size={20}/>, label: t("saidbar.link2") },
                  { to: "/documents", icon: <FileText size={20}/>, label: t("saidbar.link3") },
                  { to: "/statistics", icon: <PieChart size={20}/>, label: t("saidbar.link4") },
                  { to: "/calendar", icon: <CalendarIcon size={20}/>, label: t("saidbar.link5") },
                ].map((item, index) => (
                  <li key={index} className='text-white font-semibold hover:bg-white/20 p-3 rounded-xl transition'>
                      <Link to={item.to} className='flex items-center gap-3 w-full' onClick={() => setIsOpen(false)}>
                        {item.icon}
                        <span className={`${!isOpen ? 'lg:hidden xl:block' : 'block'}`}>{item.label}</span>
                      </Link>
                  </li>
                ))}
                
                <li className='mt-10 text-white font-semibold hover:bg-red-500/40 p-3 rounded-xl transition flex items-center gap-3 cursor-pointer'>
                    <FiLogOut size={20}/>
                    <span className={`${!isOpen ? 'lg:hidden xl:block' : 'block'}`}>Logout</span>
                </li>
            </ul>
        </div>
      </div>
    </>
  )
}

export default Saidbar;