
import React from 'react';
import { Recommendation } from '../types';

interface Props {
  recommendations: Recommendation[];
}

const Recommendations: React.FC<Props> = ({ recommendations }) => {
  const getIcon = (cat: string) => {
    switch (cat) {
      case 'Alimentación': return '🥗';
      case 'Ejercicio Físico': return '🏃‍♂️';
      case 'Bienestar Mental': return '🧠';
      default: return '✨';
    }
  };

  const getBgColor = (cat: string) => {
    switch (cat) {
      case 'Alimentación': return 'bg-emerald-50 border-emerald-100';
      case 'Ejercicio Físico': return 'bg-sky-50 border-sky-100';
      case 'Bienestar Mental': return 'bg-purple-50 border-purple-100';
      default: return 'bg-gray-50 border-gray-100';
    }
  };

  return (
    <div className="mt-12 space-y-8 animate-in slide-in-from-bottom-8 duration-1000">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-slate-800">Tus Recomendaciones</h2>
        <p className="text-slate-500 max-w-2xl mx-auto mt-2">Basado en tu perfil único, nuestro orientador virtual ha generado estas pautas para optimizar tu bienestar académico y personal.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((rec, idx) => (
          <div key={idx} className={`p-6 rounded-2xl border ${getBgColor(rec.category)} shadow-sm hover:shadow-md transition-shadow`}>
            <div className="text-4xl mb-4">{getIcon(rec.category)}</div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{rec.category}</h3>
            <p className="text-slate-700 font-medium mb-4">{rec.suggestion}</p>
            <ul className="space-y-2">
              {rec.details.map((detail, i) => (
                <li key={i} className="flex items-start text-sm text-slate-600">
                  <span className="text-emerald-500 mr-2 mt-1">✓</span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recommendations;
