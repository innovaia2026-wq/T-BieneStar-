
import React, { useState } from 'react';
import { UserData } from '../types';

interface Props {
  onSubmit: (data: UserData) => void;
  isSubmitting: boolean;
}

const WellnessForm: React.FC<Props> = ({ onSubmit, isSubmitting }) => {
  const [formData, setFormData] = useState<UserData>({
    fullName: '',
    age: 20,
    gender: 'otro',
    weight: 70,
    height: 170,
    allergies: '',
    medicalConditions: '',
    physicalImpediments: '',
    lifestyle: 'active',
    sleepHours: 7,
    dietaryPreference: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' || name === 'weight' || name === 'height' || name === 'sleepHours' ? Number(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto border border-gray-100">
      <div className="mb-8 border-b border-gray-100 pb-4">
        <h2 className="text-2xl font-bold text-slate-800">Tu Perfil de Bienestar</h2>
        <p className="text-slate-500">Completa la información para recibir un análisis personalizado.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Datos Personales */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-emerald-600 flex items-center">
            <span className="mr-2">👤</span> Datos Personales
          </h3>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nombre Completo</label>
            <input required type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Edad</label>
              <input required type="number" name="age" value={formData.age} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Género</label>
              <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                <option value="femenino">Femenino</option>
                <option value="masculino">Masculino</option>
                <option value="otro">Otro</option>
              </select>
            </div>
          </div>
        </div>

        {/* Medidas Físicas */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-sky-600 flex items-center">
            <span className="mr-2">⚖️</span> Medidas Físicas
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Peso (kg)</label>
              <input required type="number" name="weight" value={formData.weight} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Altura (cm)</label>
              <input required type="number" name="height" value={formData.height} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Horas de sueño promedio</label>
            <input required type="number" name="sleepHours" value={formData.sleepHours} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
          </div>
        </div>

        {/* Salud y Hábitos */}
        <div className="md:col-span-2 space-y-4 mt-4">
          <h3 className="text-lg font-semibold text-slate-700 flex items-center">
            <span className="mr-2">📋</span> Antecedentes y Estilo de Vida
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Alergias</label>
              <textarea name="allergies" value={formData.allergies} onChange={handleChange} placeholder="Ej. Maní, lactosa, polen..." className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 h-24" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Condiciones Médicas</label>
              <textarea name="medicalConditions" value={formData.medicalConditions} onChange={handleChange} placeholder="Ej. Asma, diabetes, hipertensión..." className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 h-24" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Estilo de Vida</label>
            <select name="lifestyle" value={formData.lifestyle} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500">
              <option value="sedentary">Sedentario (Poco o nada de ejercicio)</option>
              <option value="active">Activo (Ejercicio moderado 3-4 veces por semana)</option>
              <option value="very-active">Muy Activo (Ejercicio intenso diario)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center">
        <p className="text-xs text-slate-400 mb-4 max-w-lg text-center">
          * Al enviar este formulario, aceptas que los datos serán procesados para generar recomendaciones preventivas. No reemplaza un diagnóstico médico profesional.
        </p>
        <button
          disabled={isSubmitting}
          type="submit"
          className={`px-12 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-full shadow-lg transform transition hover:scale-105 active:scale-95 flex items-center space-x-2 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Procesando...</span>
            </>
          ) : (
            <span>Generar Mi Diagnóstico Preventivo</span>
          )}
        </button>
      </div>
    </form>
  );
};

export default WellnessForm;
