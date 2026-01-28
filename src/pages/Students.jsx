import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';


const Students = () => {
 
  const {t} = useTranslation();

  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null); // Tanlangan talaba

  useEffect(() => {
    async function getStudents() {
      try {
        const res = await axios.get("https://697a46310e6ff62c3c58fe8d.mockapi.io/students");
        setStudents(res.data);
      } catch (err) {
        console.error("Xatolik:", err);
      }
    }
    getStudents();
  }, []);

  return (
    <div className=" px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className='text-3xl text-gray-600 font-black mb-10'>{t("student.ourGroup")}</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {students.map((student) => (
            <div key={student.id} className="bg-white p-6 rounded-[2rem] text-center shadow-md border border-gray-100 hover:shadow-xl transition-all">
              <div className="flex justify-center">
                <img className="w-20 h-20 rounded-full mb-4 object-cover border-4 border-blue-50" src={student.avatar} alt={student.name} />
              </div>
              <h1 className="text-lg font-bold mb-2 text-gray-800 truncate">{student.name}</h1>
              <p className="text-[10px] text-gray-400 mb-4">{new Date(student.createdAt).toLocaleDateString()}</p>
              <button 
                onClick={() => setSelectedStudent(student)}
                className="w-full py-2 bg-lime-200 text-xs font-bold border-2 border-white text-gray-700 rounded-full hover:bg-lime-300 transition-colors shadow-sm"
              >
                {t("student.moreDetails")}
              </button>
            </div>
          ))}
        </div>
      </div>

      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full relative animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setSelectedStudent(null)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full"
            >
              <X size={20} />
            </button>
            <div className="text-center">
              <img className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-lime-200" src={selectedStudent.avatar} alt="" />
              <h2 className="text-2xl font-black text-blue-500 mb-2">{selectedStudent.name}</h2>
              <p className="text-gray-500 mb-4 text-sm">ID: {selectedStudent.id}</p>
              <div className="bg-gray-500 p-4 rounded-2xl text-left text-sm space-y-2">
                <p><strong>{t("student.text")}</strong> {t("student.text1")}</p>
                <p><strong>{t("student.text2")}</strong> {t("student.text3")}</p>
                <p><strong>{t("student.text4")}</strong> {new Date(selectedStudent.createdAt).toLocaleString()}</p>
              </div>
              <button 
                onClick={() => setSelectedStudent(null)}
                className="mt-6 w-full py-3 bg-blue-600 text-white rounded-2xl font-bold"
              >
                {t("student.btn")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;