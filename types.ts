export enum CategoryType {
  MOTOR_COORDINATION = 'Coordenação Motora',
  SENSORY_STIMULATION = 'Estímulos Sensoriais',
  COGNITIVE_DEVELOPMENT = 'Desenvolvimento Cognitivo',
  CREATIVITY_EXPRESSION = 'Criatividade e Expressão',
  INTERACTIVE_GAMES = 'Jogos Interativos (Offline)',
  ONLINE_GAMES = 'Jogos Online (No Painel)',
  BONUS_HOME_EDUCATION = 'Bônus: Educação em Casa'
}

export interface UserProfile {
  isConfigured: boolean;
  guardianRole: string; // Pai, Mãe, Responsável
  childAge: string;
  childGrade: string;
  preferences: string[];
  perceivedLevel: string; // Iniciante, Intermediário, Avançado
}

export interface Activity {
  id: string;
  code: string;
  title: string;
  objective: string;
  age: string;
  materials: string[];
  steps: string[];
  duration: string;
  skill: string;
  category: CategoryType;
  // Campos novos para elevação do conteúdo
  tips?: string[];
  benefits?: string[];
  // Campos para jogos online
  isOnline?: boolean;
  gameType?: 'memory' | 'quiz' | 'math' | 'shape' | 'shadow' | 'counting' | 'emotion' | 'logic' | 'direction' | 'size' | 'color_match' | 'odd_one' | 'word_search'; 
}

export const getCategoryColor = (category: CategoryType): string => {
  switch (category) {
    case CategoryType.MOTOR_COORDINATION: 
      return 'bg-red-50 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800/30';
    case CategoryType.SENSORY_STIMULATION: 
      return 'bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800/30';
    case CategoryType.COGNITIVE_DEVELOPMENT: 
      return 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800/30';
    case CategoryType.CREATIVITY_EXPRESSION: 
      return 'bg-yellow-50 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-800/30';
    case CategoryType.INTERACTIVE_GAMES: 
      return 'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-800/30';
    case CategoryType.ONLINE_GAMES: 
      return 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-300 dark:border-indigo-800/30';
    case CategoryType.BONUS_HOME_EDUCATION: 
      return 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-900/20 dark:text-teal-300 dark:border-teal-800/30';
    default: 
      return 'bg-gray-50 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700';
  }
};

export const getCategoryIconColor = (category: CategoryType): string => {
   switch (category) {
    case CategoryType.MOTOR_COORDINATION: return 'text-red-600 dark:text-red-400';
    case CategoryType.SENSORY_STIMULATION: return 'text-purple-600 dark:text-purple-400';
    case CategoryType.COGNITIVE_DEVELOPMENT: return 'text-blue-600 dark:text-blue-400';
    case CategoryType.CREATIVITY_EXPRESSION: return 'text-yellow-600 dark:text-yellow-400';
    case CategoryType.INTERACTIVE_GAMES: return 'text-orange-600 dark:text-orange-400';
    case CategoryType.ONLINE_GAMES: return 'text-indigo-600 dark:text-indigo-400';
    case CategoryType.BONUS_HOME_EDUCATION: return 'text-teal-600 dark:text-teal-400';
    default: return 'text-gray-500 dark:text-gray-400';
  }
}

export const getCategoryBadgeColor = (category: CategoryType): string => {
  switch (category) {
    case CategoryType.MOTOR_COORDINATION: return 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300';
    case CategoryType.SENSORY_STIMULATION: return 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300';
    case CategoryType.COGNITIVE_DEVELOPMENT: return 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300';
    case CategoryType.CREATIVITY_EXPRESSION: return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300';
    case CategoryType.INTERACTIVE_GAMES: return 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300';
    case CategoryType.ONLINE_GAMES: return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300';
    case CategoryType.BONUS_HOME_EDUCATION: return 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300';
    default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
  }
}