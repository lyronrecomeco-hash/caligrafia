import React from 'react';
import { Activity, getCategoryBadgeColor, getCategoryColor } from '../types';
import { InteractiveGame } from './InteractiveGame';
import { Clock, Users, CheckCircle, Brain, Target, Box, Sparkles, Lightbulb, TrendingUp, PlayCircle } from 'lucide-react';

interface ActivityCardProps {
  activity: Activity;
  compact?: boolean;
  onClick?: () => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({ activity, compact = false, onClick }) => {
  // CARD COMPACTO (LISTA)
  if (compact) {
    return (
      <div 
        onClick={onClick}
        className="group cursor-pointer bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-lg dark:hover:shadow-blue-900/20 transition-all duration-300 p-5 flex flex-col justify-between h-full transform hover:-translate-y-1 relative overflow-hidden"
      >
        {activity.isOnline && (
          <div className="absolute top-0 right-0 bg-indigo-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg z-10">
            JOGAR AGORA
          </div>
        )}
        <div>
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-mono text-gray-400 dark:text-gray-500 font-medium tracking-wide">{activity.code}</span>
            <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full shadow-sm truncate max-w-[120px] ${getCategoryBadgeColor(activity.category)}`}>
              {activity.category.split(':')[0]}
            </span>
          </div>
          <h3 className="font-bold text-gray-800 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 mb-2 text-lg">
            {activity.title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 font-light">{activity.objective}</p>
        </div>
        
        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-blue-500 dark:text-blue-400" /> {activity.duration}
          </div>
          <div className="flex items-center gap-1.5">
            <Users size={14} className="text-green-500 dark:text-green-400" /> {activity.age}
          </div>
          {activity.isOnline && (
            <div className="ml-auto text-indigo-500">
               <PlayCircle size={16} />
            </div>
          )}
        </div>
      </div>
    );
  }

  // MODO JOGO ONLINE (NO DETALHE)
  if (activity.isOnline) {
    return (
      <div className="space-y-6">
        {/* Cabeçalho do Jogo */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 text-center print:hidden">
          <span className={`inline-block mb-2 text-xs font-bold uppercase px-3 py-1 rounded-full ${getCategoryBadgeColor(activity.category)}`}>
            {activity.category}
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">{activity.title}</h1>
          <p className="text-gray-500 dark:text-gray-400">{activity.objective}</p>
        </div>

        {/* Área do Jogo */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border-4 border-indigo-100 dark:border-indigo-900 min-h-[400px] flex flex-col justify-center print:hidden">
          <InteractiveGame activity={activity} />
        </div>

        {/* Instruções para Pais (Abaixo do jogo) */}
        <div className="bg-indigo-50 dark:bg-gray-800 rounded-xl p-6 border border-indigo-100 dark:border-gray-700 print:block">
           <h3 className="font-bold text-indigo-900 dark:text-indigo-300 mb-2 flex items-center gap-2">
             <Brain size={18} /> Por que este jogo é bom?
           </h3>
           <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1">
             {activity.benefits?.map((b, i) => <li key={i}>{b}</li>)}
           </ul>
        </div>
        
        {/* Fallback para impressão de jogo online */}
        <div className="hidden print:block p-8 border border-gray-300 rounded-xl text-center">
           <h2 className="text-2xl font-bold mb-4">{activity.title}</h2>
           <p>Esta é uma atividade interativa digital. Para jogar, acesse o EduPack 300 em seu dispositivo.</p>
           <p className="mt-4 text-sm text-gray-500">Objetivo: {activity.objective}</p>
        </div>
      </div>
    );
  }

  // VISUALIZAÇÃO DETALHADA PADRÃO (OFFLINE/IMPRESSÃO)
  return (
    // CORREÇÃO: Removido 'h-full' e 'overflow-hidden' para permitir scroll natural na página
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-black/30 border border-gray-200 dark:border-gray-700 min-h-full print:border-2 print:shadow-none print:rounded-none print:text-black">
      {/* Cabeçalho */}
      <div className={`p-6 md:p-8 border-b border-gray-100 dark:border-gray-700 ${getCategoryColor(activity.category)} bg-opacity-40 dark:bg-opacity-20 print:bg-gray-50 print:border-gray-300`}>
        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
          <div>
            <span className="text-xs md:text-sm font-bold tracking-wider uppercase opacity-70 mb-2 block text-gray-600 dark:text-gray-300 print:text-gray-600">
              {activity.category} • {activity.code}
            </span>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight print:text-black">
              {activity.title}
            </h1>
          </div>
          <div className="hidden print:block text-right">
             <span className="text-xs text-gray-400">EduPack 300</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-3 mt-6">
          <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 px-4 py-2 rounded-lg text-sm font-semibold shadow-sm backdrop-blur-sm print:bg-white print:border print:border-gray-200">
            <Clock size={18} className="text-blue-600 dark:text-blue-400" />
            <span className="text-gray-700 dark:text-gray-200 print:text-black">{activity.duration}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 px-4 py-2 rounded-lg text-sm font-semibold shadow-sm backdrop-blur-sm print:bg-white print:border print:border-gray-200">
            <Users size={18} className="text-green-600 dark:text-green-400" />
            <span className="text-gray-700 dark:text-gray-200 print:text-black">{activity.age}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 px-4 py-2 rounded-lg text-sm font-semibold shadow-sm backdrop-blur-sm print:bg-white print:border print:border-gray-200">
            <Brain size={18} className="text-purple-600 dark:text-purple-400" />
            <span className="text-gray-700 dark:text-gray-200 print:text-black">{activity.skill}</span>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-10 space-y-10">
        {/* Objetivo */}
        <section>
          <h4 className="flex items-center gap-2 font-bold text-gray-800 dark:text-white text-xl mb-4 print:text-black">
            <Target className="text-blue-500 dark:text-blue-400" /> Objetivo Pedagógico
          </h4>
          <div className="bg-blue-50 dark:bg-blue-900/20 p-5 rounded-xl border border-blue-100 dark:border-blue-800 text-blue-900 dark:text-blue-100 text-lg leading-relaxed print:bg-gray-50 print:border-gray-200 print:text-black">
            {activity.objective}
          </div>
        </section>

        <div className="grid md:grid-cols-3 gap-10 print:grid-cols-1 print:gap-6">
          {/* Materiais - Coluna menor */}
          <section className="md:col-span-1 print:break-inside-avoid">
            <h4 className="flex items-center gap-2 font-bold text-gray-800 dark:text-white text-xl mb-4 print:text-black">
              <Box className="text-orange-500 dark:text-orange-400" /> Materiais
            </h4>
            <div className="bg-orange-50 dark:bg-orange-900/10 rounded-xl p-5 border border-orange-100 dark:border-orange-900/30 print:border-none print:bg-transparent print:p-0">
                <ul className="space-y-4">
                {activity.materials.map((mat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-700 dark:text-gray-300 text-sm md:text-base print:text-black">
                    <span className="w-2 h-2 mt-2 rounded-full bg-orange-400 dark:bg-orange-500 flex-shrink-0" />
                    {mat}
                    </li>
                ))}
                </ul>
            </div>
          </section>

          {/* Passo a Passo - Coluna maior */}
          <section className="md:col-span-2">
            <h4 className="flex items-center gap-2 font-bold text-gray-800 dark:text-white text-xl mb-6 print:text-black">
              <CheckCircle className="text-green-600 dark:text-green-500" /> Passo a Passo
            </h4>
            <div className="space-y-8 relative before:absolute before:left-[19px] before:top-4 before:h-[calc(100%-40px)] before:w-0.5 before:bg-gray-200 dark:before:bg-gray-700 print:before:hidden">
              {activity.steps.map((step, idx) => (
                <div key={idx} className="relative flex gap-6 break-inside-avoid">
                   <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 font-bold text-lg flex items-center justify-center border-4 border-white dark:border-gray-800 z-10 print:bg-gray-100 print:text-gray-800 print:border-gray-300 shadow-sm">
                     {idx + 1}
                   </div>
                   <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mt-1 print:text-black flex-1">
                     {step}
                   </p>
                </div>
              ))}
            </div>
          </section>
        </div>
        
        {/* Seção Extra (Dicas e Benefícios) - ELEVAÇÃO */}
        {(activity.tips || activity.benefits) && (
          <div className="grid md:grid-cols-2 gap-6 mt-8 pt-8 border-t border-gray-100 dark:border-gray-700 print:break-inside-avoid">
             {activity.tips && (
               <div className="bg-yellow-50 dark:bg-yellow-900/10 p-5 rounded-xl border border-yellow-100 dark:border-yellow-900/30">
                  <h4 className="flex items-center gap-2 font-bold text-yellow-800 dark:text-yellow-400 mb-3">
                    <Lightbulb size={20} /> Dicas de Ouro
                  </h4>
                  <ul className="list-disc list-inside text-sm text-yellow-900 dark:text-yellow-200 space-y-1">
                    {activity.tips.map((t, i) => <li key={i}>{t}</li>)}
                  </ul>
               </div>
             )}
             {activity.benefits && (
               <div className="bg-indigo-50 dark:bg-indigo-900/10 p-5 rounded-xl border border-indigo-100 dark:border-indigo-900/30">
                  <h4 className="flex items-center gap-2 font-bold text-indigo-800 dark:text-indigo-400 mb-3">
                    <TrendingUp size={20} /> Benefícios Cognitivos
                  </h4>
                  <ul className="list-disc list-inside text-sm text-indigo-900 dark:text-indigo-200 space-y-1">
                    {activity.benefits.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
               </div>
             )}
          </div>
        )}

        {/* Rodapé de Impressão */}
        <div className="hidden print:block mt-12 pt-6 border-t border-gray-200 text-center text-xs text-gray-400">
          <p>EduPack 300 • Material Educativo Profissional • Proibida a revenda não autorizada.</p>
        </div>
      </div>
    </div>
  );
};