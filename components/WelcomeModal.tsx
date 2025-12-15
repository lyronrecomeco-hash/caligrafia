import React, { useState } from 'react';
import { UserProfile } from '../types';
import { CheckCircle, User, Star, ArrowRight } from 'lucide-react';

interface WelcomeModalProps {
  onComplete: (profile: UserProfile) => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    isConfigured: false,
    guardianRole: '',
    childAge: '',
    childGrade: '',
    preferences: [],
    perceivedLevel: ''
  });

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else {
      // Normalização da Idade para garantir compatibilidade futura
      let normalizedAge = profile.childAge;
      if (profile.childAge === '8+') {
         normalizedAge = '9'; // Trata 8+ como 9 para lógica numérica segura
      }

      const finalProfile = { ...profile, childAge: normalizedAge, isConfigured: true };
      localStorage.setItem('edupack_user_profile', JSON.stringify(finalProfile));
      onComplete(finalProfile);
    }
  };

  const updateProfile = (key: keyof UserProfile, value: any) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };

  const togglePreference = (pref: string) => {
    setProfile(prev => {
      const newPrefs = prev.preferences.includes(pref)
        ? prev.preferences.filter(p => p !== pref)
        : [...prev.preferences, pref];
      return { ...prev, preferences: newPrefs };
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/90 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-200 dark:border-gray-700">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Bem-vindo ao EduPack 400+</h2>
          <p className="text-blue-100 text-sm">Vamos configurar a experiência ideal para a criança.</p>
          <div className="flex justify-center gap-2 mt-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${step >= i ? 'w-8 bg-white' : 'w-2 bg-white/30'}`} />
            ))}
          </div>
        </div>

        <div className="p-6 md:p-8 min-h-[300px] flex flex-col justify-between">
          {step === 1 && (
            <div className="animate-fade-in-down">
              <label className="block text-gray-700 dark:text-gray-200 font-bold mb-4 text-lg text-center">
                Quem está configurando?
              </label>
              <div className="grid grid-cols-1 gap-3">
                {['Pai', 'Mãe', 'Responsável', 'Educador(a)'].map(role => (
                  <button
                    key={role}
                    onClick={() => updateProfile('guardianRole', role)}
                    className={`p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${
                      profile.guardianRole === role 
                        ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-200' 
                        : 'border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500'
                    }`}
                  >
                    <User className="text-blue-500" />
                    <span className="font-medium dark:text-gray-200">{role}</span>
                    {profile.guardianRole === role && <CheckCircle className="ml-auto text-blue-600" size={20} />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-in-down">
              <label className="block text-gray-700 dark:text-gray-200 font-bold mb-4 text-lg text-center">
                Sobre a Criança
              </label>
              <div className="space-y-4">
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-400 mb-2 block">Idade</span>
                  <div className="grid grid-cols-4 gap-2">
                    {['3', '4', '5', '6', '7', '8', '8+'].map(age => (
                      <button
                        key={age}
                        onClick={() => updateProfile('childAge', age)}
                        className={`py-2 px-1 rounded-lg text-sm border font-medium ${
                          profile.childAge === age 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {age === '8+' ? '8+' : `${age} anos`}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-400 mb-2 block">Fase Escolar</span>
                  <select 
                    className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 dark:text-white"
                    onChange={(e) => updateProfile('childGrade', e.target.value)}
                    value={profile.childGrade}
                  >
                    <option value="">Selecione...</option>
                    <option value="Pré-escola">Pré-escola</option>
                    <option value="Alfabetização">Alfabetização</option>
                    <option value="Ensino Fundamental I">Ensino Fundamental I</option>
                    <option value="Não escolarizado">Não escolarizado</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fade-in-down">
              <label className="block text-gray-700 dark:text-gray-200 font-bold mb-4 text-lg text-center">
                Interesses e Foco
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['Matemática', 'Leitura', 'Artes', 'Natureza', 'Coordenação', 'Lógica'].map(pref => (
                  <button
                    key={pref}
                    onClick={() => togglePreference(pref)}
                    className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                      profile.preferences.includes(pref)
                        ? 'bg-green-100 border-green-400 text-green-800 dark:bg-green-900/30 dark:text-green-200'
                        : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300'
                    }`}
                  >
                    {pref}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
             <div className="animate-fade-in-down text-center">
               <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Star className="text-green-500 w-10 h-10" fill="currentColor" />
               </div>
               <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Tudo Pronto!</h3>
               <p className="text-gray-600 dark:text-gray-300 mb-6">
                 O EduPack foi ajustado para {profile.childAge === '8+' ? 'mais de 8 anos' : `${profile.childAge} anos`}.<br/>
                 As atividades serão salvas automaticamente neste dispositivo.
               </p>
               <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg text-xs text-yellow-800 dark:text-yellow-200 text-left mb-4">
                 <p><strong>Nota:</strong> Nossos jogos funcionam 100% offline e não coletamos dados pessoais. Tudo fica salvo apenas no seu navegador.</p>
               </div>
             </div>
          )}

          <div className="mt-6 flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-700">
             {step > 1 ? (
               <button onClick={() => setStep(step - 1)} className="text-gray-500 dark:text-gray-400 font-medium hover:text-gray-800 dark:hover:text-white">
                 Voltar
               </button>
             ) : <div></div>}
             
             <button 
               onClick={handleNext}
               disabled={step === 1 && !profile.guardianRole || step === 2 && !profile.childAge}
               className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
             >
               {step === 4 ? 'Começar Jornada' : 'Continuar'} <ArrowRight size={18} />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};