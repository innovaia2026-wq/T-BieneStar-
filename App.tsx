
import React, { useState } from 'react';
import Header from './components/Header';
import WellnessForm from './components/WellnessForm';
import Dashboard from './components/Dashboard';
import Recommendations from './components/Recommendations';
import { UserData, WellnessReport } from './types';
import { generateWellnessReport } from './services/geminiService';

const App: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [report, setReport] = useState<WellnessReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculateBMI = (weight: number, heightCm: number): number => {
    const heightM = heightCm / 100;
    return weight / (heightM * heightM);
  };

  const getBMIClassification = (bmi: number): string => {
    if (bmi < 18.5) return 'Bajo peso';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Sobrepeso';
    return 'Obesidad';
  };

  const handleFormSubmit = async (data: UserData) => {
    setLoading(true);
    setError(null);
    setUserData(data);

    try {
      const bmiValue = calculateBMI(data.weight, data.height);
      const recommendations = await generateWellnessReport(data);
      
      setReport({
        bmi: bmiValue,
        bmiClassification: getBMIClassification(bmiValue),
        recommendations
      });
      
      // Smooth scroll to top/results
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      setError("Hubo un error al generar las recomendaciones. Por favor intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setUserData(null);
    setReport(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {!report ? (
          <div className="space-y-12">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-4xl font-extrabold text-slate-900 sm:text-5xl tracking-tight">
                Impulsa tu <span className="text-emerald-600">Bienestar</span> hoy.
              </h2>
              <p className="mt-4 text-xl text-slate-500 leading-relaxed">
                Tú BieneStar te ayuda a monitorear tu salud de forma preventiva para que alcances tu máximo potencial académico.
              </p>
            </div>

            <WellnessForm onSubmit={handleFormSubmit} isSubmitting={loading} />
            
            {error && (
              <div className="max-w-4xl mx-auto mt-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center">
                <span className="mr-3">⚠️</span> {error}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-10">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-800">Hola, {userData?.fullName} 👋</h2>
                <p className="text-slate-500">Aquí tienes tu diagnóstico preventivo de hoy.</p>
              </div>
              <button 
                onClick={handleReset}
                className="px-6 py-2 border border-slate-300 rounded-full text-slate-600 font-medium hover:bg-slate-100 transition-colors"
              >
                Nuevo Diagnóstico
              </button>
            </div>

            {userData && <Dashboard userData={userData} report={report} />}
            <Recommendations recommendations={report.recommendations} />

            <div className="mt-16 p-8 bg-white rounded-3xl border border-gray-100 shadow-sm text-center">
              <h4 className="text-xl font-bold text-slate-800 mb-2">Aviso Legal</h4>
              <p className="text-slate-500 text-sm max-w-4xl mx-auto leading-relaxed">
                Esta aplicación es una herramienta de uso educativo y preventivo. Las recomendaciones generadas por la IA no constituyen un diagnóstico clínico ni reemplazan la asesoría de un profesional de la salud. Si presentas condiciones médicas preexistentes o síntomas agudos, consulta con el servicio médico de la universidad o con tu profesional de confianza.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Floating Action for Mobile (Persistent) */}
      {!report && !loading && (
         <div className="md:hidden fixed bottom-6 right-6">
            <button className="w-14 h-14 bg-emerald-600 rounded-full shadow-2xl flex items-center justify-center text-white text-2xl transform active:scale-90 transition">
               ❓
            </button>
         </div>
      )}
    </div>
  );
};

export default App;
