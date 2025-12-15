import React from 'react';
import { CategoryType, getCategoryIconColor } from '../types';
import { 
  Puzzle, 
  HandMetal, 
  Lightbulb, 
  Palette, 
  LayoutGrid, 
  FolderOpen,
  Gamepad2,
  Laptop,
  GraduationCap,
  MessageCircle,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  stats: { total: number; [key: string]: number };
  isCollapsed?: boolean;
  onToggle?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, stats, isCollapsed = false, onToggle }) => {
  const navItems = [
    { id: 'dashboard', label: 'Início', icon: <LayoutGrid size={20} /> },
    { id: 'all', label: 'Catálogo Completo', icon: <FolderOpen size={20} /> },
  ];

  const categories = [
    { id: CategoryType.ONLINE_GAMES, label: 'Jogos Online', icon: <Laptop size={20} /> },
    { id: CategoryType.MOTOR_COORDINATION, label: 'Coordenação Motora', icon: <HandMetal size={20} /> },
    { id: CategoryType.SENSORY_STIMULATION, label: 'Estímulos Sensoriais', icon: <Puzzle size={20} /> },
    { id: CategoryType.COGNITIVE_DEVELOPMENT, label: 'Cognitivo', icon: <Lightbulb size={20} /> },
    { id: CategoryType.CREATIVITY_EXPRESSION, label: 'Criatividade', icon: <Palette size={20} /> },
    { id: CategoryType.INTERACTIVE_GAMES, label: 'Jogos Interativos (Offline)', icon: <Gamepad2 size={20} /> },
    { id: CategoryType.BONUS_HOME_EDUCATION, label: 'Bônus: Educação', icon: <GraduationCap size={20} /> },
  ];

  return (
    <aside className={`bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col h-full print:hidden transition-all duration-300 relative w-full`}>
      <div className={`p-6 border-b border-gray-100 dark:border-gray-700 flex-shrink-0 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">E</div>
          {!isCollapsed && (
            <h1 className="text-xl font-bold text-gray-800 dark:text-white tracking-tight whitespace-nowrap">
              EduPack<span className="text-blue-600 dark:text-blue-400">400+</span>
            </h1>
          )}
        </div>
        {onToggle && !isCollapsed && (
          <button onClick={onToggle} className="text-gray-400 hover:text-blue-500 transition-colors hidden md:block" title="Esconder menu">
             <PanelLeftClose size={18} />
          </button>
        )}
      </div>

      <nav className="flex-1 p-2 md:p-4 space-y-6 overflow-y-auto custom-scrollbar overflow-x-hidden">
        
        <div className="space-y-1">
          {!isCollapsed && <p className="px-4 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">Navegação</p>}
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              title={isCollapsed ? item.label : ''}
              className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0' : 'gap-3 px-4'} py-3 md:py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border-2 
                ${activeTab === item.id 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105 md:scale-100' 
                  : 'bg-transparent border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-200 active:scale-95'
                }`}
            >
              <span className={activeTab === item.id ? 'text-white' : 'text-gray-400 dark:text-gray-500'}>{item.icon}</span>
              {!isCollapsed && <span>{item.label}</span>}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          {!isCollapsed && <p className="px-4 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">Categorias</p>}
          {categories.map((item) => {
             const isActive = activeTab === item.id;
             const count = stats[item.id] || 0;
             const isNew = item.id === CategoryType.ONLINE_GAMES || item.id === CategoryType.BONUS_HOME_EDUCATION;
             
             return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                title={isCollapsed ? item.label : ''}
                className={`w-full flex items-center ${isCollapsed ? 'justify-center px-0' : 'justify-between px-4'} py-3 md:py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group border-2
                  ${isActive 
                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-700 shadow-sm' 
                    : 'bg-transparent border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 active:bg-gray-100'
                  }`}
              >
                <div className={`flex items-center ${isCollapsed ? 'gap-0' : 'gap-3'}`}>
                  <span className={isActive ? 'text-blue-600 dark:text-blue-400' : getCategoryIconColor(item.id as CategoryType)}>{item.icon}</span>
                  {!isCollapsed && (
                    <div className="flex flex-col items-start overflow-hidden">
                       <span className="truncate w-full text-left leading-none">{item.label}</span>
                       {isNew && <span className="text-[9px] text-green-500 font-bold uppercase mt-1">Novo</span>}
                    </div>
                  )}
                </div>
                {!isCollapsed && (
                  <span className={`text-[10px] py-0.5 px-2 rounded-full border ${isActive ? 'bg-blue-100 dark:bg-blue-800 border-blue-200 dark:border-blue-700 text-blue-800 dark:text-blue-200' : 'bg-gray-100 dark:bg-gray-700 border-transparent text-gray-500 dark:text-gray-400'}`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Footer Area with Support & Collapse */}
      <div className={`p-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 flex-shrink-0 flex flex-col gap-2`}>
        {/* Support Button (WhatsApp) - VISIBLE & UNOBTRUSIVE */}
        <a 
          href="https://wa.me/5527997723328?text=Ol%C3%A1%2C%20preciso%20de%20suporte"
          target="_blank"
          rel="noopener noreferrer"
          title="Falar com Suporte"
          className={`flex items-center ${isCollapsed ? 'justify-center px-0' : 'gap-3 px-4'} py-3 rounded-xl text-sm font-bold transition-all duration-200 border-2 border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/40 hover:shadow-sm`}
        >
           <MessageCircle size={20} />
           {!isCollapsed && <span>Suporte</span>}
        </a>

        {/* Status Card or Collapse Button when collapsed */}
        {!isCollapsed ? (
          <div className="bg-gradient-to-br from-gray-900 to-black dark:from-blue-600 dark:to-indigo-700 p-4 rounded-xl shadow-lg text-white mt-2">
            <p className="text-xs text-gray-300 dark:text-blue-100 mb-1 uppercase tracking-wider">Status do Pack</p>
            <div className="flex justify-between items-end">
               <span className="text-2xl font-bold text-white">400+</span>
               <span className="text-xs text-gray-400 dark:text-blue-200 mb-1.5">Ativos</span>
            </div>
            <div className="w-full bg-gray-700 dark:bg-blue-900 rounded-full h-1 mt-2">
              <div className="bg-green-500 h-1 rounded-full w-full"></div>
            </div>
          </div>
        ) : (
           onToggle && (
             <button 
               onClick={onToggle} 
               className="w-full py-3 flex items-center justify-center text-gray-400 hover:text-blue-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all"
               title="Expandir Menu"
             >
               <PanelLeftOpen size={20} />
             </button>
           )
        )}
        
        {!isCollapsed && <p className="text-[10px] text-center text-gray-400 mt-1">Acervo v3.2</p>}
      </div>
    </aside>
  );
};