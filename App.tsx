import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { ActivityCard } from './components/ActivityCard';
import { WelcomeModal } from './components/WelcomeModal';
import { getStaticActivities } from './services/geminiService';
import { Activity, CategoryType, UserProfile } from './types';
import { 
  Printer, 
  Search, 
  X,
  Menu,
  ChevronLeft,
  Filter,
  Moon,
  Sun,
  Laptop,
  ArrowDownCircle
} from 'lucide-react';

const App: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  
  // Feature: Menu Colapsável (Melhor Experiência)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  
  // Estado para controle do modal de boas-vindas
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  
  // Virtualização Simples (Load More)
  const [visibleCount, setVisibleCount] = useState(20);

  // Auto-detect Dark Mode, Load Data, Check User Profile
  useEffect(() => {
    // 1. Load Data
    getStaticActivities().then(data => {
      setActivities(data);
      setLoading(false);
    });

    // 2. Check Local Persistence for Profile with Safety Check
    try {
      const savedProfile = localStorage.getItem('edupack_user_profile');
      if (savedProfile) {
        setUserProfile(JSON.parse(savedProfile));
      } else {
        setShowWelcomeModal(true);
      }
    } catch (error) {
      console.warn('Erro ao acessar localStorage:', error);
      // Fallback: assume novo usuário se storage falhar
      setShowWelcomeModal(true);
    }

    // 3. Dark Mode
    const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDarkMode(darkModeMediaQuery.matches);
    
    if (darkModeMediaQuery.matches) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    const handleChange = (e: MediaQueryListEvent) => {
      setIsDarkMode(e.matches);
      if (e.matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    darkModeMediaQuery.addEventListener('change', handleChange);
    return () => darkModeMediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleProfileComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    setShowWelcomeModal(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleBack = () => {
    setSelectedActivity(null);
  };

  const handleSelectActivity = (activity: Activity) => {
    setSelectedActivity(activity);
  };

  // Melhoria de UX: Delay ao trocar de aba no mobile E fechar atividade aberta
  const handleTabChange = useCallback((newTab: string) => {
    setActiveTab(newTab);
    setSelectedActivity(null); // CRÍTICO: Fecha a atividade ao navegar pelo menu
    // Reset scroll virtual
    setVisibleCount(20);
    // Pequeno delay para permitir feedback visual no menu mobile
    setTimeout(() => {
      setMobileMenuOpen(false);
    }, 150);
  }, []);

  const filteredActivities = activities.filter(activity => {
    const matchesTab = activeTab === 'dashboard' || activeTab === 'all' 
      ? true 
      : activity.category === activeTab;
    
    const matchesSearch = searchTerm === '' || 
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.objective.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.code.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const visibleActivities = filteredActivities.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 20);
  };

  const stats = {
    total: activities.length,
    [CategoryType.MOTOR_COORDINATION]: activities.filter(a => a.category === CategoryType.MOTOR_COORDINATION).length,
    [CategoryType.SENSORY_STIMULATION]: activities.filter(a => a.category === CategoryType.SENSORY_STIMULATION).length,
    [CategoryType.COGNITIVE_DEVELOPMENT]: activities.filter(a => a.category === CategoryType.COGNITIVE_DEVELOPMENT).length,
    [CategoryType.CREATIVITY_EXPRESSION]: activities.filter(a => a.category === CategoryType.CREATIVITY_EXPRESSION).length,
    [CategoryType.INTERACTIVE_GAMES]: activities.filter(a => a.category === CategoryType.INTERACTIVE_GAMES).length,
    [CategoryType.ONLINE_GAMES]: activities.filter(a => a.category === CategoryType.ONLINE_GAMES).length,
    [CategoryType.BONUS_HOME_EDUCATION]: activities.filter(a => a.category === CategoryType.BONUS_HOME_EDUCATION).length,
  };

  return (
    <div className="flex min-h-screen h-[100dvh] bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans print:hidden transition-colors duration-300 overflow-hidden">
      
      {/* Welcome Modal Overlay */}
      {showWelcomeModal && <WelcomeModal onComplete={handleProfileComplete} />}

      {/* Overlay Mobile */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden" onClick={() => setMobileMenuOpen(false)}></div>
      )}
      
      {/* Sidebar Mobile */}
      <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-gray-800 shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
         <div className="flex justify-between items-center p-4 border-b border-gray-100 dark:border-gray-700">
            <span className="font-bold text-gray-700 dark:text-white">Menu</span>
            <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-300">
              <X size={24} />
            </button>
         </div>
         <div className="flex-1 overflow-y-auto">
            <Sidebar 
              activeTab={activeTab} 
              setActiveTab={handleTabChange} 
              stats={stats} 
              isCollapsed={false}
              onToggle={() => {}}
            />
         </div>
      </div>

      {/* Sidebar Desktop (Com suporte a Collapse) */}
      <div className={`hidden md:block h-full border-r border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 ${isSidebarCollapsed ? 'w-20' : 'w-64'}`}>
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={handleTabChange} 
          stats={stats} 
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
      </div>

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Topbar */}
        <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-10 transition-colors duration-300 flex-shrink-0">
          <div className="flex items-center gap-4 md:hidden">
             <button className="text-gray-500 dark:text-gray-400 p-2 -ml-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 active:bg-gray-200 transition-colors" onClick={() => setMobileMenuOpen(true)}>
                <Menu size={24} />
             </button>
             <h2 className="text-lg font-bold text-gray-800 dark:text-white truncate">EduPack 400+</h2>
          </div>
          
          <div className="hidden md:flex flex-1 max-w-xl relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Buscar atividades, objetivos ou códigos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-gray-700 border-transparent dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:bg-white dark:focus:bg-gray-800 transition-all text-sm"
            />
          </div>

          <div className="flex items-center gap-4 ml-4">
             <div className="hidden sm:flex flex-col items-end mr-2">
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sistema</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 flex items-center gap-1">
                  {isDarkMode ? <Moon size={10} /> : <Sun size={10} />}
                  {isDarkMode ? 'Dark Mode' : 'Light Mode'}
                </span>
             </div>
             <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-teal-400 flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-white dark:ring-gray-800 cursor-help" title={`Perfil: ${userProfile?.guardianRole || 'Visitante'}`}>
                {userProfile ? userProfile.guardianRole.substring(0,2).toUpperCase() : 'US'}
             </div>
          </div>
        </header>

        {/* Content Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 scroll-smooth pb-32" id="scroll-container">
          
          {selectedActivity ? (
             <div className="max-w-4xl mx-auto animate-fade-in pb-10">
                <div className="sticky top-0 z-20 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between mb-6 rounded-lg shadow-sm">
                  <button 
                    onClick={handleBack}
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <ChevronLeft size={20} /> <span className="hidden sm:inline">Voltar ao Catálogo</span>
                  </button>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400 dark:text-gray-500 uppercase font-semibold hidden sm:block mr-2">
                        {selectedActivity.isOnline ? 'Modo Interativo' : 'Modo Leitura'}
                    </span>
                    {!selectedActivity.isOnline && (
                      <button 
                        onClick={handlePrint}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                      >
                        <Printer size={18} />
                        <span className="hidden sm:inline">Imprimir</span>
                      </button>
                    )}
                  </div>
                </div>
                <ActivityCard activity={selectedActivity} />
             </div>
          ) : (
             <>
                {/* Header Section */}
                <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
                      {activeTab === 'dashboard' ? 'Painel Geral' : 
                      activeTab === 'all' ? 'Catálogo Completo' : activeTab}
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1 md:mt-2 text-sm md:text-base">
                      Acesso a <span className="font-semibold text-gray-800 dark:text-gray-200">{filteredActivities.length}</span> atividades educativas premium.
                      {userProfile && <span className="ml-2 text-blue-500 hidden sm:inline">• Configurado para {userProfile.childAge}</span>}
                    </p>
                  </div>
                  
                  {/* Mobile Search & Filter */}
                  <div className="flex flex-col gap-2 md:hidden">
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                          <input 
                              type="text" 
                              placeholder="Buscar..."
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="w-full pl-3 pr-3 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm shadow-sm"
                            />
                        </div>
                        <button 
                          onClick={() => setShowMobileFilter(!showMobileFilter)}
                          className={`p-2.5 border rounded-xl shadow-sm transition-colors ${showMobileFilter ? 'bg-blue-100 border-blue-300 text-blue-700' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300'}`}
                        >
                          <Filter size={20} />
                        </button>
                    </div>
                    
                    {showMobileFilter && (
                      <div className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg animate-fade-in-down">
                          <p className="text-xs font-bold text-gray-500 uppercase mb-2">Filtrar por Categoria:</p>
                          <select 
                            value={activeTab} 
                            onChange={(e) => {handleTabChange(e.target.value); setShowMobileFilter(false);}}
                            className="w-full p-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm border-none"
                          >
                            <option value="dashboard">Todas as Categorias</option>
                            {Object.values(CategoryType).map(cat => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                          </select>
                      </div>
                    )}
                  </div>
                </div>

                {/* Activity Grid */}
                {loading ? (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-t-2 border-blue-600 mb-4"></div>
                    <p className="animate-pulse">Sincronizando acervo...</p>
                  </div>
                ) : filteredActivities.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-24 bg-white dark:bg-gray-800 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700 text-center px-4">
                    <div className="w-20 h-20 bg-gray-50 dark:bg-gray-700/50 rounded-full flex items-center justify-center mb-6">
                      <Search className="text-gray-300 dark:text-gray-500" size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Nenhum resultado encontrado</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-xs mx-auto">Não encontramos atividades com os filtros atuais.</p>
                    <button 
                      onClick={() => {setSearchTerm(''); setActiveTab('dashboard');}}
                      className="mt-6 text-blue-600 dark:text-blue-400 font-bold hover:underline"
                    >
                      Limpar filtros
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-6">
                      {visibleActivities.map((activity) => (
                        <div key={activity.id} className="h-full">
                          <ActivityCard 
                            activity={activity} 
                            compact={true} 
                            onClick={() => handleSelectActivity(activity)}
                          />
                        </div>
                      ))}
                    </div>
                    {visibleCount < filteredActivities.length && (
                      <div className="flex justify-center pb-10">
                        <button 
                          onClick={handleLoadMore}
                          className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 px-6 py-3 rounded-full shadow-sm hover:shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-all flex items-center gap-2 font-medium"
                        >
                          <ArrowDownCircle size={18} /> Carregar mais atividades
                        </button>
                      </div>
                    )}
                  </>
                )}
             </>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;