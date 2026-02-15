
import React from 'react';
import { UserData, WellnessReport } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { BMI_CATEGORIES } from '../constants';

interface Props {
  userData: UserData;
  report: WellnessReport;
}

const Dashboard: React.FC<Props> = ({ userData, report }) => {
  const bmiData = [
    { name: 'Tu IMC', value: report.bmi },
    { name: 'Resto', value: Math.max(0, 40 - report.bmi) }
  ];

  const habitsData = [
    { name: 'Sueño', valor: userData.sleepHours, ideal: 8 },
    { name: 'Peso', valor: userData.weight, ideal: 75 }, // Just placeholder for viz
    { name: 'Edad', valor: userData.age, ideal: 25 }
  ];

  const getBMIDetails = (bmi: number) => {
    return BMI_CATEGORIES.find((cat, i) => {
      const nextCat = BMI_CATEGORIES[i+1];
      return bmi >= (i === 0 ? 0 : BMI_CATEGORIES[i-1].max) && bmi < cat.max;
    }) || BMI_CATEGORIES[BMI_CATEGORIES.length - 1];
  };

  const currentBMICat = getBMIDetails(report.bmi);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-700">
      {/* IMC Gauge */}
      <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col items-center justify-center">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Índice de Masa Corporal (IMC)</h3>
        <div className="h-48 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={bmiData}
                cx="50%"
                cy="100%"
                startAngle={180}
                endAngle={0}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={0}
                dataKey="value"
              >
                <Cell fill={currentBMICat.color} />
                <Cell fill="#f1f5f9" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-4">
            <span className="text-4xl font-extrabold text-slate-800">{report.bmi.toFixed(1)}</span>
            <span className="text-sm font-medium" style={{ color: currentBMICat.color }}>{currentBMICat.label}</span>
          </div>
        </div>
        <p className="mt-4 text-xs text-slate-500 text-center">
          Tu IMC se calcula dividiendo tu peso entre el cuadrado de tu altura.
        </p>
      </div>

      {/* Habits Summary */}
      <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 lg:col-span-2">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Comparativa de Hábitos</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={habitsData} layout="vertical" margin={{ left: 40, right: 40 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} />
              <Tooltip cursor={{ fill: '#f8fafc' }} />
              <Legend />
              <Bar dataKey="valor" fill="#10b981" radius={[0, 4, 4, 0]} name="Tu Nivel" />
              <Bar dataKey="ideal" fill="#e2e8f0" radius={[0, 4, 4, 0]} name="Referencia Saludable" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sleep Module Educational */}
      <div className="bg-gradient-to-br from-indigo-600 to-sky-600 p-8 rounded-2xl shadow-xl lg:col-span-3 text-white">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-4">🌙 El Poder del Sueño Universitario</h3>
            <p className="text-indigo-100 mb-6 leading-relaxed">
              Dormir 7-9 horas es fundamental para consolidar la memoria y el aprendizaje. La falta de sueño afecta directamente tu rendimiento académico y salud mental.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white/10 p-4 rounded-xl border border-white/20">
                <h4 className="font-bold text-sm mb-1 uppercase tracking-wider text-sky-200">Tip de Oro</h4>
                <p className="text-sm">Evita pantallas 30 minutos antes de dormir para mejorar la melatonina.</p>
              </div>
              <div className="bg-white/10 p-4 rounded-xl border border-white/20">
                <h4 className="font-bold text-sm mb-1 uppercase tracking-wider text-sky-200">Consistencia</h4>
                <p className="text-sm">Intenta despertar y dormir a la misma hora, incluso los fines de semana.</p>
              </div>
            </div>
          </div>
          <div className="w-48 h-48 bg-white/10 rounded-full flex items-center justify-center border-4 border-white/20 shadow-2xl shrink-0">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-sky-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
             </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
