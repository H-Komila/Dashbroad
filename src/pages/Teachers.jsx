import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { X, Mail, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';


const Teachers = () => {

  const {t} = useTranslation()

  const [teachers, setTeachers] = useState([]);
  const [viewTeacher, setViewTeacher] = useState(null);

  useEffect(() => {
    async function getTeachers() {
      try {
        const res = await axios.get("https://697a46310e6ff62c3c58fe8d.mockapi.io/teachers");
        setTeachers(res.data);
      } catch (err) {
        console.log("Error:", err);
      }
    }
    getTeachers();
  }, []);

  return (
    <div className="  min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-black mb-8 text-gray-700">{t("student.ourTeachers")}</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {teachers.map((teacher) => (
            <div key={teacher.id} className="bg-white border border-gray-200 p-5 rounded-[2.5rem] shadow-sm hover:-translate-y-1 transition-transform">
              <div className="flex justify-center">
                 <img className="w-24 h-24 rounded-full mb-4 object-cover ring-4 ring-white shadow-lg" src={teacher.avatar} alt="" />
              </div>
              <h3 className="text-lg font-extrabold text-blue-400 mb-1">{teacher.name}</h3>
              <p className="text-xs text-gray-400 mb-6 italic">{t("saidbar.link2")}</p>
              <button 
                onClick={() => setViewTeacher(teacher)}
                className="px-6 py-2.5 bg-lime-200 text-gray-700 text-xs font-bold rounded-full border-2 border-white shadow-md hover:bg-lime-300 active:scale-95 transition-all"
              >
                 {t("student.moreDetails")}
              </button>
            </div>
          ))}
        </div>
      </div>

      
      {viewTeacher && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] p-8 max-w-md w-full relative shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-blue-400 to-cyan-400 -z-0"></div>
            
            <button onClick={() => setViewTeacher(null)} className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white">
              <X size={20} />
            </button>

            <div className="relative pt-4 text-center">
              <img className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-white shadow-lg object-cover" src={viewTeacher.avatar} alt="" />
              <h2 className="text-2xl font-black text-gray-800">{viewTeacher.name}</h2>
              <p className="text-blue-500 font-semibold mb-6">Senior Professor</p>
              
              <div className="space-y-4 text-left">
                <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl">
                  <Mail className="text-blue-400" size={18}/>
                  <span className="text-sm text-gray-600">{viewTeacher.name.toLowerCase().replace(' ', '')}@university.uz</span>
                </div>
                <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl">
                  <Phone className="text-green-400" size={18}/>
                  <span className="text-sm text-gray-600">+998 90 123 45 67</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Teachers;