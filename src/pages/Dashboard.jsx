import React from 'react';
import { useTranslation } from 'react-i18next';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LabelList, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Dush', uv: 4000, pv: 2400 },
  { name: 'Sesh', uv: 3000, pv: 1398 },
  { name: 'Chor', uv: 2000, pv: 9800 },
  { name: 'Pay', uv: 2780, pv: 3908 },
  { name: 'Jum', uv: 1890, pv: 4800 },
  { name: 'Shan', uv: 2390, pv: 3800 },
  { name: 'Yak', uv: 3490, pv: 4300 },
];

const Dashboard = () => {

  const {t} = useTranslation();

  return (
    <div className="flex flex-col gap-8 p-4"> {/* gap-8 grafiklar orasidagi masofa */}
      
      <h1 className="text-2xl font-bold dark:text-gray-500">{t("dashboard.title")}</h1>

      {/* 1-GRAFIK: BAR CHART */}
      <div className="w-full bg-white dark:bg-blue-500 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-red-700">
        <h2 className="text-lg font-semibold mb-4 dark:text-gray-200">{t("dashboard.title1")}</h2>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="pv" fill="#14532d" radius={[4, 4, 0, 0]} />
              <Bar dataKey="uv" fill="#881337" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2-GRAFIK: AREA CHART (Yangi qo'shilgan qism) */}
      <div className="w-full bg-white dark:bg-red-600 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
        <h2 className="text-lg font-semibold  mb-4 dark:text-gray-100">{t("dashboard.title2")})</h2>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="pv" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPv)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;