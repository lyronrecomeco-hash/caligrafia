import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Activity } from '../types';
import { 
  RefreshCw, 
  Trophy, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Moon, 
  ArrowRight,
  ArrowLeft,
  Smile,
  Frown,
  Meh,
  Star,
  Play
} from 'lucide-react';

// --- SOUND MANAGER (Offline Base64) ---
const SOUNDS = {
  click: "data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YTPvT27/f/9/AHz/f/9/AHz/f/9/AHz/f/9/AHz/f/9/AHz/f/9/AHz/f/9/AHz/f/9/AHz/fw==",
  correct: "data:audio/wav;base64,UklGRi4AAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAEA//8AAP//AAD//wAA//8AAA==", 
  wrong: "data:audio/wav;base64,UklGRi4AAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAEA//8AAP//AAD//wAA//8AAA==", 
  win: "data:audio/wav;base64,UklGRi4AAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAEA//8AAP//AAD//wAA//8AAA==" 
};

// --- AUDIO CONTEXT SINGLETON (Correção de Vazamento de Memória) ---
let globalAudioCtx: AudioContext | null = null;

const getAudioContext = () => {
  if (!globalAudioCtx) {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContext) {
      globalAudioCtx = new AudioContext();
    }
  }
  if (globalAudioCtx && globalAudioCtx.state === 'suspended') {
    globalAudioCtx.resume();
  }
  return globalAudioCtx;
};

// Hook de Áudio Robusto
const useGameAudio = () => {
  const [isMuted, setIsMuted] = useState(false);
  
  const play = useCallback((type: keyof typeof SOUNDS) => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      const now = ctx.currentTime;
      
      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'correct') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.linearRampToValueAtTime(800, now + 0.1);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.linearRampToValueAtTime(100, now + 0.2);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'win') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.setValueAtTime(600, now + 0.1);
        osc.frequency.setValueAtTime(800, now + 0.2);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.4);
      }
    } catch (e) {
      console.error("Audio error", e);
    }
  }, [isMuted]);

  return { isMuted, setIsMuted, play };
};

// Interface para persistência de dados
interface GameProgress {
  highScore: number;
  totalPlays: number;
}

// Helper para salvar progresso
const saveProgress = (gameId: string, score: number) => {
  try {
    const key = `edupack_progress_${gameId}`;
    const saved = localStorage.getItem(key);
    let data: GameProgress = saved ? JSON.parse(saved) : { highScore: 0, totalPlays: 0 };
    
    data.totalPlays += 1;
    if (score > data.highScore) data.highScore = score;
    
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn("Storage access failed");
  }
};

const getProgress = (gameId: string): GameProgress => {
  try {
    const saved = localStorage.getItem(`edupack_progress_${gameId}`);
    return saved ? JSON.parse(saved) : { highScore: 0, totalPlays: 0 };
  } catch {
    return { highScore: 0, totalPlays: 0 };
  }
}

interface InteractiveGameProps {
  activity: Activity;
}

// CONTAINER PRINCIPAL DO JOGO
export const InteractiveGame: React.FC<InteractiveGameProps> = ({ activity }) => {
  const [gameKey, setGameKey] = useState(0);
  const [isCalmMode, setIsCalmMode] = useState(false);
  const { isMuted, setIsMuted, play } = useGameAudio();
  const [currentScore, setCurrentScore] = useState(0);

  const handleRestart = () => {
    play('click');
    setCurrentScore(0);
    setGameKey(prev => prev + 1);
  };

  // Wrapper que injeta estilos e barra de ferramentas
  const GameWrapper = ({ children }: { children: React.ReactNode }) => (
    <div className={`relative w-full h-full min-h-[450px] flex flex-col rounded-xl overflow-hidden transition-colors duration-500 ${isCalmMode ? 'bg-[#f4f6f8] text-gray-700' : 'bg-gradient-to-br from-indigo-50 to-blue-100 dark:from-gray-800 dark:to-gray-900'}`}>
      
      {/* Toolbar */}
      <div className="flex justify-between items-center p-3 px-4 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 z-10">
        <div className="flex items-center gap-2">
           <button 
             onClick={() => setIsCalmMode(!isCalmMode)} 
             className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm touch-manipulation ${isCalmMode ? 'bg-teal-100 text-teal-800 ring-1 ring-teal-300' : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100'}`}
           >
             {isCalmMode ? <Sparkles size={14} /> : <Moon size={14} />}
             {isCalmMode ? 'Modo Calma' : 'Modo Normal'}
           </button>
           {currentScore > 0 && (
             <span className="ml-2 bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1">
               <Star size={10} fill="currentColor"/> {currentScore}
             </span>
           )}
        </div>
        <div className="flex items-center gap-2">
           <button onClick={() => setIsMuted(!isMuted)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-gray-700 hover:bg-gray-100 shadow-sm transition-colors text-gray-600 dark:text-gray-300 touch-manipulation">
             {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
           </button>
           <button onClick={handleRestart} className="w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-gray-700 hover:bg-gray-100 shadow-sm transition-colors text-gray-600 dark:text-gray-300 touch-manipulation" title="Reiniciar">
             <RefreshCw size={16} />
           </button>
        </div>
      </div>

      {/* Game Content */}
      <div className={`flex-1 flex flex-col items-center justify-center p-4 md:p-8 overflow-y-auto ${isCalmMode ? '' : 'animate-fade-in'}`}>
        {children}
      </div>
    </div>
  );

  const commonProps = { 
    key: gameKey, 
    onRestart: handleRestart, 
    playSound: play, 
    isCalmMode,
    activityId: activity.id,
    onScoreUpdate: setCurrentScore
  };

  switch (activity.gameType) {
    case 'memory': return <GameWrapper><MemoryGame {...commonProps} /></GameWrapper>;
    case 'quiz': return <GameWrapper><QuizGame {...commonProps} /></GameWrapper>;
    case 'math': return <GameWrapper><MathGame {...commonProps} /></GameWrapper>;
    case 'shape': return <GameWrapper><ShapeGame {...commonProps} /></GameWrapper>;
    case 'shadow': return <GameWrapper><ShadowGame {...commonProps} /></GameWrapper>;
    case 'counting': return <GameWrapper><CountingGame {...commonProps} /></GameWrapper>;
    case 'emotion': return <GameWrapper><EmotionGame {...commonProps} /></GameWrapper>;
    case 'logic': return <GameWrapper><LogicGame {...commonProps} /></GameWrapper>;
    case 'direction': return <GameWrapper><DirectionGame {...commonProps} /></GameWrapper>;
    case 'size': return <GameWrapper><SizeGame {...commonProps} /></GameWrapper>;
    case 'odd_one': return <GameWrapper><OddOneGame {...commonProps} /></GameWrapper>;
    case 'word_search': return <GameWrapper><WordSearchGame {...commonProps} /></GameWrapper>;
    default: return (
      <GameWrapper>
        <div className="text-center">
          <p className="text-gray-500">Jogo em atualização.</p>
          <button onClick={handleRestart} className="mt-4 text-blue-500 hover:underline touch-manipulation">Recarregar</button>
        </div>
      </GameWrapper>
    );
  }
};

interface GameProps {
  onRestart: () => void;
  playSound: (type: 'click' | 'correct' | 'wrong' | 'win') => void;
  isCalmMode: boolean;
  activityId: string;
  onScoreUpdate: (score: number) => void;
}

// --- TELA DE VITÓRIA (GENÉRICA) ---
const WinScreen = ({ onRestart, isCalmMode, score, bestScore }: { onRestart: () => void, isCalmMode: boolean, score: number, bestScore: number }) => (
  <div className="text-center animate-fade-in-down py-10">
    <div className="relative inline-block mb-6">
       <Trophy className={`w-32 h-32 mx-auto ${isCalmMode ? 'text-yellow-200' : 'text-yellow-400 animate-bounce'}`} />
       {!isCalmMode && <Sparkles className="absolute -top-2 -right-2 text-yellow-300 w-10 h-10 animate-pulse" />}
    </div>
    <h3 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-2">Parabéns!</h3>
    <div className="flex gap-4 justify-center mb-8 text-sm">
       <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">Pontos: {score}</span>
       <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">Melhor: {bestScore}</span>
    </div>
    <p className="text-gray-500 mb-8 text-lg">Você completou o desafio.</p>
    <button 
      onClick={onRestart} 
      className={`px-8 py-4 rounded-full font-bold shadow-xl transition-transform hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto text-lg touch-manipulation ${isCalmMode ? 'bg-teal-100 text-teal-800' : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'}`}
    >
      <RefreshCw size={24} /> Jogar Novamente
    </button>
  </div>
);

// ----------------------------------------------------------------------
// 1. MEMORY GAME
// ----------------------------------------------------------------------
const MemoryGame: React.FC<GameProps> = ({ onRestart, playSound, isCalmMode, activityId, onScoreUpdate }) => {
  const allIcons = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐸', '🐔', '🐧', '🦉'];
  const [cards, setCards] = useState<{id: number, icon: string, flipped: boolean, matched: boolean}[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedCount, setMatchedCount] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const shuffledIcons = [...allIcons].sort(() => Math.random() - 0.5).slice(0, 6);
    const deck = [...shuffledIcons, ...shuffledIcons]
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({ id: index, icon, flipped: false, matched: false }));
    setCards(deck);
  }, []);

  const handleCardClick = (index: number) => {
    if (isFinished || flippedCards.length === 2 || cards[index].flipped || cards[index].matched) return;
    playSound('click');

    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);
    
    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = newFlipped;
      if (newCards[first].icon === newCards[second].icon) {
        newCards[first].matched = true;
        newCards[second].matched = true;
        setCards(newCards);
        const newMatchedCount = matchedCount + 1;
        setMatchedCount(newMatchedCount);
        onScoreUpdate(newMatchedCount);
        setFlippedCards([]);
        playSound('correct');
        
        if (newMatchedCount === cards.length / 2) {
            setTimeout(() => {
                playSound('win');
                saveProgress(activityId, 100 - (moves * 2));
                setIsFinished(true);
            }, 2000);
        }
      } else {
        setTimeout(() => {
          newCards[first].flipped = false;
          newCards[second].flipped = false;
          setCards([...newCards]);
          setFlippedCards([]);
          playSound('wrong');
        }, isCalmMode ? 1500 : 1200);
      }
    }
  };

  if (isFinished) {
      const best = getProgress(activityId).highScore;
      return <WinScreen onRestart={onRestart} isCalmMode={isCalmMode} score={100 - moves} bestScore={Math.max(best, 100 - moves)} />;
  }

  return (
    <div className="grid grid-cols-4 gap-3 max-w-sm w-full">
      {cards.map((card, index) => (
        <button
          key={card.id}
          onClick={() => handleCardClick(index)}
          className={`aspect-square rounded-xl text-3xl md:text-4xl flex items-center justify-center transition-all duration-300 transform touch-manipulation ${
            card.flipped || card.matched 
              ? 'bg-white dark:bg-gray-700 shadow-inner rotate-0 border-2 border-green-400 dark:border-green-600 scale-100' 
              : `${isCalmMode ? 'bg-indigo-200' : 'bg-indigo-500 dark:bg-indigo-600'} shadow-md rotate-180 text-transparent hover:scale-105`
          }`}
          disabled={card.flipped || card.matched}
        >
          {(card.flipped || card.matched) ? card.icon : '?'}
        </button>
      ))}
    </div>
  );
};

// ----------------------------------------------------------------------
// 2. QUIZ GAME
// ----------------------------------------------------------------------
const QuizGame: React.FC<GameProps> = ({ onRestart, playSound, isCalmMode, activityId, onScoreUpdate }) => {
  const allQuestions = [
    { q: "Qual cor é a banana madura? 🍌", a: ["Azul", "Amarelo", "Vermelho"], c: 1 },
    { q: "Quem faz 'Au Au'? 🐕", a: ["Gato", "Pássaro", "Cachorro"], c: 2 },
    { q: "Quantas pernas tem a aranha? 🕷️", a: ["8", "2", "4"], c: 0 },
    { q: "O céu é... ☁️", a: ["Verde", "Azul", "Roxo"], c: 1 },
    { q: "O que a vaca bebe? 🐮", a: ["Suco", "Água", "Refrigerante"], c: 1 },
    { q: "Qual fruta é vermelha? 🍎", a: ["Limão", "Maçã", "Uva"], c: 1 },
    { q: "O que usamos nos pés? 👟", a: ["Luvas", "Chapéu", "Tênis"], c: 2 },
    { q: "Quem vive na água? 🐟", a: ["Peixe", "Gato", "Pássaro"], c: 0 },
    { q: "Qual animal tem tromba? 🐘", a: ["Leão", "Elefante", "Girafa"], c: 1 },
    { q: "O gelo é... ❄️", a: ["Quente", "Frio", "Morno"], c: 1 },
    { q: "Quantos dedos temos em uma mão? 🤚", a: ["4", "5", "6"], c: 1 },
    { q: "O que a abelha produz? 🐝", a: ["Leite", "Mel", "Ovos"], c: 1 },
    { q: "Qual cor é o sol? ☀️", a: ["Amarelo", "Roxo", "Verde"], c: 0 },
    { q: "Onde o pássaro mora? 🐦", a: ["Na Toca", "No Ninho", "Na Caverna"], c: 1 },
    { q: "Qual animal pula? 🐰", a: ["Coelho", "Tartaruga", "Cobra"], c: 0 },
  ];

  const [questions, setQuestions] = useState<typeof allQuestions>([]);
  const [step, setStep] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    setQuestions([...allQuestions].sort(() => Math.random() - 0.5).slice(0, 5));
  }, []);

  const answer = (idx: number) => {
    if (idx === questions[step].c) {
      playSound('correct');
      const newScore = score + 1;
      setScore(newScore);
      onScoreUpdate(newScore);
    } else {
      playSound('wrong');
    }
    
    if (step + 1 < questions.length) {
      setTimeout(() => setStep(s => s + 1), 500);
    } else {
      setTimeout(() => {
        playSound('win');
        saveProgress(activityId, score + (idx === questions[step].c ? 1 : 0));
        setIsFinished(true);
      }, 500);
    }
  };

  if (isFinished) {
    const best = getProgress(activityId).highScore;
    return <WinScreen onRestart={onRestart} isCalmMode={isCalmMode} score={score} bestScore={Math.max(best, score)} />;
  }
  
  if (questions.length === 0) return <div>Carregando...</div>;

  return (
    <div className="max-w-md w-full text-center">
      <div className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Pergunta {step + 1} de {questions.length}</div>
      <h3 className="text-2xl md:text-3xl font-bold mb-8 text-gray-800 dark:text-white leading-tight">{questions[step].q}</h3>
      <div className="space-y-3">
        {questions[step].a.map((opt, i) => (
          <button
            key={i}
            onClick={() => answer(i)}
            className={`w-full py-4 rounded-xl font-bold text-lg shadow-sm transition-all active:scale-95 border-2 border-transparent hover:border-blue-300 touch-manipulation ${
              isCalmMode 
              ? 'bg-white text-gray-700 hover:bg-gray-50' 
              : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-blue-50 dark:hover:bg-blue-900/30'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 3. MATH GAME
// ----------------------------------------------------------------------
const MathGame: React.FC<GameProps> = ({ onRestart, playSound, isCalmMode, activityId, onScoreUpdate }) => {
  const [n1, setN1] = useState(0);
  const [n2, setN2] = useState(0);
  const [options, setOptions] = useState<number[]>([]);
  const [level, setLevel] = useState(1);
  const [totalRounds] = useState(10); 
  const [currentRound, setCurrentRound] = useState(1);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [sessionHistory, setSessionHistory] = useState<string[]>([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('edupack_math_history');
    if (savedHistory) setSessionHistory(JSON.parse(savedHistory));
    generateProblem();
  }, [currentRound]);

  const generateProblem = () => {
    let a, b, key;
    let attempts = 0;
    
    do {
        if (level <= 3) {
            a = Math.floor(Math.random() * 5) + 1;
            b = Math.floor(Math.random() * 4) + 1;
        } else if (level <= 9) {
            a = Math.floor(Math.random() * 10) + 1;
            b = Math.floor(Math.random() * 9) + 1;
        } else {
            const max = Math.floor(level * 1.5);
            a = Math.floor(Math.random() * max) + 5;
            b = Math.floor(Math.random() * max) + 2;
        }
        key = `${a}+${b}`;
        attempts++;
    } while (sessionHistory.includes(key) && attempts < 20);

    const newHistory = [...sessionHistory, key!].slice(-20);
    setSessionHistory(newHistory);
    localStorage.setItem('edupack_math_history', JSON.stringify(newHistory));

    setN1(a);
    setN2(b);
    const ans = a + b;
    
    const opts = new Set([ans]);
    let safetyCounter = 0;
    while(opts.size < 3 && safetyCounter < 50) {
      safetyCounter++;
      let fake = ans + (Math.floor(Math.random() * 9) - 4); 
      if(fake > 0 && fake !== ans) opts.add(fake);
    }
    
    if (opts.size < 3) {
       opts.add(ans + 1);
       opts.add(ans + 2);
    }
    
    setOptions(Array.from(opts).sort(() => Math.random() - 0.5));
  };

  const check = (val: number) => {
    const isCorrect = val === n1 + n2;
    if (isCorrect) {
      playSound('correct');
      const newScore = score + 10;
      setScore(newScore);
      onScoreUpdate(newScore);
      setLevel(l => l + 1);
    } else {
      playSound('wrong');
    }

    if (currentRound < totalRounds) {
        setTimeout(() => setCurrentRound(r => r + 1), 600);
    } else {
        setTimeout(() => {
            playSound('win');
            saveProgress(activityId, score + (isCorrect ? 10 : 0));
            setFinished(true);
        }, 600);
    }
  };

  if (finished) {
      const best = getProgress(activityId).highScore;
      return <WinScreen onRestart={onRestart} isCalmMode={isCalmMode} score={score} bestScore={Math.max(best, score)} />;
  }

  return (
    <div className="text-center w-full max-w-md">
      <div className="flex justify-between items-center mb-8 px-4">
         <span className="text-xs font-bold text-gray-400">DESAFIO {currentRound}/{totalRounds}</span>
         <span className="text-xs font-bold text-green-500">PONTOS: {score}</span>
      </div>
      
      <div className={`text-6xl md:text-8xl font-black mb-12 flex items-center justify-center gap-4 ${isCalmMode ? 'text-gray-600' : 'text-indigo-600 dark:text-indigo-400 drop-shadow-sm'}`}>
        <span>{n1}</span>
        <span className="text-gray-300">+</span>
        <span>{n2}</span>
        <span className="text-gray-300">=</span>
        <span className="text-blue-500">?</span>
      </div>
      
      <div className="grid grid-cols-3 gap-4 justify-center">
        {options.map((opt, i) => (
          <button key={i} onClick={() => check(opt)} className="aspect-square rounded-2xl bg-white dark:bg-gray-700 shadow-md border-b-4 border-gray-200 dark:border-gray-600 active:border-b-0 active:translate-y-1 text-3xl font-bold hover:bg-green-50 dark:hover:bg-green-900/20 transition-all text-gray-800 dark:text-white touch-manipulation">
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 12. WORD SEARCH GAME (CORRIGIDO PARA TOUCH)
// ----------------------------------------------------------------------
const WordSearchGame: React.FC<GameProps> = ({ onRestart, playSound, isCalmMode, activityId, onScoreUpdate }) => {
  const wordsPool = [
    'SOL', 'LUA', 'GATO', 'BOLA', 'PATO', 'CASA', 'UVA', 'RIO', 'FLOR', 'MAR',
    'PEIXE', 'SAPO', 'BOLO', 'DADO', 'FOCA', 'RATO', 'LEAO', 'MALA', 'VACA', 'CAFE',
    'AMOR', 'VIDA', 'AZUL', 'ROSA', 'BEBE', 'OVO', 'PIPA', 'NUVEM', 'TREM', 'REI'
  ];
  const gridSize = 8;
  const [grid, setGrid] = useState<string[][]>([]);
  const [wordsToFind, setWordsToFind] = useState<string[]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [selectedCells, setSelectedCells] = useState<{r:number, c:number}[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const selectionStart = useRef<{r:number, c:number} | null>(null);

  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const targets = [...wordsPool].sort(() => Math.random() - 0.5).slice(0, 3);
    setWordsToFind(targets);
    setFoundWords([]);
    setSelectedCells([]);
    selectionStart.current = null;
    
    const newGrid = Array(gridSize).fill(null).map(() => Array(gridSize).fill(''));

    targets.forEach(word => {
        let placed = false;
        let attempts = 0;
        while (!placed && attempts < 100) {
            attempts++;
            const vertical = Math.random() > 0.5;
            const r = Math.floor(Math.random() * (gridSize - (vertical ? word.length : 0)));
            const c = Math.floor(Math.random() * (gridSize - (vertical ? 0 : word.length)));
            
            let fits = true;
            for(let i=0; i<word.length; i++) {
                const cell = vertical ? newGrid[r+i][c] : newGrid[r][c+i];
                if (cell !== '' && cell !== word[i]) fits = false;
            }

            if (fits) {
                for(let i=0; i<word.length; i++) {
                    if(vertical) newGrid[r+i][c] = word[i];
                    else newGrid[r][c+i] = word[i];
                }
                placed = true;
            }
        }
    });

    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for(let r=0; r<gridSize; r++) {
        for(let c=0; c<gridSize; c++) {
            if(newGrid[r][c] === '') newGrid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
        }
    }
    setGrid(newGrid);
  };

  const handleCellClick = (r: number, c: number) => {
      playSound('click');
      
      if (!selectionStart.current) {
          selectionStart.current = { r, c };
          setSelectedCells([{r, c}]); 
          return;
      }

      const start = selectionStart.current;
      const end = { r, c };
      let path: {r:number, c:number}[] = [];
      
      if (start.r === end.r) { 
         const minC = Math.min(start.c, end.c);
         const maxC = Math.max(start.c, end.c);
         for(let i=minC; i<=maxC; i++) path.push({r: start.r, c: i});
      } else if (start.c === end.c) {
         const minR = Math.min(start.r, end.r);
         const maxR = Math.max(start.r, end.r);
         for(let i=minR; i<=maxR; i++) path.push({r: i, c: start.c});
      } else {
         selectionStart.current = { r, c };
         setSelectedCells([{r, c}]);
         return;
      }
      
      if (path.length > 1) {
          const word = path.map(cell => grid[cell.r][cell.c]).join('');
          const reverseWord = word.split('').reverse().join('');
          
          let matched = false;
          if (wordsToFind.includes(word) && !foundWords.includes(word)) {
              matched = true;
              setFoundWords(prev => [...prev, word]);
          } else if (wordsToFind.includes(reverseWord) && !foundWords.includes(reverseWord)) {
              matched = true;
              setFoundWords(prev => [...prev, reverseWord]);
          }

          if (matched) {
              playSound('correct');
              const newCount = foundWords.length + 1;
              onScoreUpdate(newCount);
              setSelectedCells([]);
              selectionStart.current = null;
              
              if (newCount === wordsToFind.length) {
                  setTimeout(() => {
                      playSound('win');
                      setIsFinished(true);
                      saveProgress(activityId, 100);
                  }, 1000);
              }
          } else {
              setSelectedCells(path); 
              setTimeout(() => {
                  setSelectedCells([]);
                  selectionStart.current = null;
              }, 300);
          }
      } else {
          selectionStart.current = null;
          setSelectedCells([]);
      }
  };

  if (isFinished) {
      const best = getProgress(activityId).highScore;
      return <WinScreen onRestart={onRestart} isCalmMode={isCalmMode} score={100} bestScore={Math.max(best, 100)} />;
  }

  return (
    <div className="flex flex-col items-center w-full max-w-md">
       <div className="flex gap-4 mb-6 flex-wrap justify-center">
          {wordsToFind.map(w => (
              <span key={w} className={`px-3 py-1 rounded-full font-bold text-sm ${foundWords.includes(w) ? 'bg-green-100 text-green-700 line-through' : 'bg-gray-200 text-gray-600'}`}>
                  {w}
              </span>
          ))}
       </div>

       <div className="grid gap-1 bg-gray-200 p-1 rounded-lg select-none" style={{gridTemplateColumns: `repeat(${gridSize}, 1fr)`}}>
          {grid.map((row, r) => (
              row.map((letter, c) => {
                  const isSelected = selectedCells.some(cell => cell.r === r && cell.c === c);
                  const isStart = selectionStart.current?.r === r && selectionStart.current?.c === c;
                  
                  return (
                    <button 
                        key={`${r}-${c}`}
                        // Mudança para onClick para compatibilidade universal touch/mouse
                        onClick={() => handleCellClick(r, c)} 
                        className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center font-bold text-lg rounded-md transition-colors touch-manipulation ${
                            isSelected 
                            ? 'bg-blue-500 text-white' 
                            : isStart 
                                ? 'bg-blue-300 text-white ring-2 ring-blue-500' 
                                : 'bg-white text-gray-800 hover:bg-blue-50'
                        }`}
                    >
                        {letter}
                    </button>
                  )
              })
          ))}
       </div>
       <p className="mt-4 text-xs text-gray-400">Toque na primeira e na última letra.</p>
    </div>
  );
};


// ----------------------------------------------------------------------
// 4. SHAPE GAME
// ----------------------------------------------------------------------
const ShapeGame: React.FC<GameProps> = ({ onRestart, playSound, isCalmMode, activityId, onScoreUpdate }) => {
  const shapes = [
    { id: 'circle', icon: '●', name: 'Círculo', color: 'text-red-500' },
    { id: 'square', icon: '■', name: 'Quadrado', color: 'text-blue-500' },
    { id: 'triangle', icon: '▲', name: 'Triângulo', color: 'text-green-500' },
    { id: 'star', icon: '★', name: 'Estrela', color: 'text-yellow-500' },
  ];
  
  const [target, setTarget] = useState(shapes[0]);
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const totalRounds = 5;

  useEffect(() => {
    setTarget(shapes[Math.floor(Math.random() * shapes.length)]);
  }, [round]);

  const check = (s: any) => {
    if (s.id === target.id) {
      playSound('correct');
      const newScore = score + 1;
      setScore(newScore);
      onScoreUpdate(newScore);
    } else {
      playSound('wrong');
    }

    if (round < totalRounds) {
        setRound(r => r + 1);
    } else {
        playSound('win');
        saveProgress(activityId, score + (s.id === target.id ? 1 : 0));
        setRound(totalRounds + 1);
    }
  };

  if (round > totalRounds) {
     const best = getProgress(activityId).highScore;
     return <WinScreen onRestart={onRestart} isCalmMode={isCalmMode} score={score} bestScore={Math.max(best, score)} />;
  }

  return (
    <div className="text-center w-full max-w-md">
      <div className="mb-4 text-gray-400 text-xs font-bold uppercase">Rodada {round}/{totalRounds}</div>
      <h3 className="text-2xl mb-8 dark:text-white">Toque no: <span className={`font-black uppercase text-3xl block mt-2 ${target.color}`}>{target.name}</span></h3>
      <div className="grid grid-cols-2 gap-4">
        {shapes.map((s, i) => (
          <button 
            key={i} 
            onClick={() => check(s)} 
            className={`h-32 rounded-xl bg-white dark:bg-gray-700 shadow-sm flex items-center justify-center text-7xl transition-transform hover:scale-105 active:scale-95 touch-manipulation ${isCalmMode ? 'text-gray-500' : s.color}`}
          >
            {s.icon}
          </button>
        ))}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 5. SHADOW GAME
// ----------------------------------------------------------------------
const ShadowGame: React.FC<GameProps> = ({ onRestart, playSound, isCalmMode, activityId, onScoreUpdate }) => {
  const items = [
    { img: '🍎', id: 1 }, { img: '🚗', id: 2 }, { img: '🚲', id: 3 },
    { img: '🐘', id: 4 }, { img: '🎸', id: 5 }, { img: '🍦', id: 6 }
  ];
  const [current, setCurrent] = useState(items[0]);
  const [options, setOptions] = useState<any[]>([]);
  const [round, setRound] = useState(1);
  const totalRounds = 5;
  const [score, setScore] = useState(0);

  useEffect(() => {
    generateRound();
  }, [round]);

  const generateRound = () => {
    const target = items[Math.floor(Math.random() * items.length)];
    setCurrent(target);
    const distractions = items.filter(i => i.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 2);
    setOptions([target, ...distractions].sort(() => Math.random() - 0.5));
  };

  const check = (item: any) => {
    const correct = item.id === current.id;
    if (correct) {
      playSound('correct');
      const newScore = score + 1;
      setScore(newScore);
      onScoreUpdate(newScore);
    } else {
      playSound('wrong');
    }

    if (round < totalRounds) {
        setRound(r => r + 1);
    } else {
        playSound('win');
        saveProgress(activityId, score + (correct ? 1 : 0));
        setRound(totalRounds + 1);
    }
  };

  if (round > totalRounds) {
      const best = getProgress(activityId).highScore;
      return <WinScreen onRestart={onRestart} isCalmMode={isCalmMode} score={score} bestScore={Math.max(best, score)} />;
  }

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-md">
       <div className="text-gray-400 text-xs font-bold uppercase">Sombra {round}/{totalRounds}</div>
       <div className="p-8 bg-white rounded-full shadow-lg mb-4">
         <div className="text-8xl animate-bounce">
           {current.img}
         </div>
       </div>
       
       <div className="w-full bg-gray-100 dark:bg-gray-800 p-6 rounded-2xl">
         <p className="text-center text-gray-500 text-sm mb-4 font-bold uppercase">Qual é a sombra dele?</p>
         <div className="flex justify-around">
           {options.map((item, idx) => (
             <button 
               key={idx} 
               onClick={() => check(item)}
               className="text-7xl transition-all hover:scale-110 active:scale-90 p-2 rounded-lg hover:bg-black/5 touch-manipulation"
               style={{ 
                 filter: isCalmMode ? 'none' : 'brightness(0) opacity(0.8)',
                 color: isCalmMode ? '#cbd5e1' : 'black' 
               }}
             >
               {item.img}
             </button>
           ))}
         </div>
       </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 7. EMOTION GAME
// ----------------------------------------------------------------------
const EmotionGame: React.FC<GameProps> = ({ onRestart, playSound, isCalmMode, activityId, onScoreUpdate }) => {
  const scenarios = [
    { text: "Ganhou um presente! 🎁", emotion: 'Feliz', icon: <Smile size={64} className="text-green-500" /> },
    { text: "O sorvete caiu... 🍦", emotion: 'Triste', icon: <Frown size={64} className="text-blue-500" /> },
    { text: "Quebrou o brinquedo! 😡", emotion: 'Bravo', icon: <Meh size={64} className="text-red-500" /> },
  ];
  const [current, setCurrent] = useState(scenarios[0]);
  const [round, setRound] = useState(1);
  const totalRounds = 3;

  useEffect(() => {
    setCurrent(scenarios[Math.floor(Math.random() * scenarios.length)]);
  }, [round]);

  const check = (selectedEmotion: string) => {
    if (selectedEmotion === current.emotion) {
      playSound('correct');
      onScoreUpdate(round); 
    } else {
      playSound('wrong');
    }

    if (round < totalRounds) {
        setRound(r => r + 1);
    } else {
        playSound('win');
        saveProgress(activityId, totalRounds);
        setRound(totalRounds + 1);
    }
  };

  if (round > totalRounds) {
      return <WinScreen onRestart={onRestart} isCalmMode={isCalmMode} score={totalRounds} bestScore={totalRounds} />;
  }

  return (
    <div className="text-center w-full max-w-md">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm mb-8">
        <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">{current.text}</h3>
        <p className="text-sm text-gray-500 mt-2">Como ele se sente?</p>
      </div>

      <div className="flex justify-center gap-6">
        <button onClick={() => check('Feliz')} className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-gray-700 rounded-xl hover:bg-green-50 transition-colors touch-manipulation">
          <Smile size={48} className={isCalmMode ? 'text-gray-400' : 'text-green-500'} />
          <span className="text-xs font-bold">Feliz</span>
        </button>
        <button onClick={() => check('Triste')} className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-gray-700 rounded-xl hover:bg-blue-50 transition-colors touch-manipulation">
          <Frown size={48} className={isCalmMode ? 'text-gray-400' : 'text-blue-500'} />
          <span className="text-xs font-bold">Triste</span>
        </button>
        <button onClick={() => check('Bravo')} className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-gray-700 rounded-xl hover:bg-red-50 transition-colors touch-manipulation">
          <Meh size={48} className={isCalmMode ? 'text-gray-400' : 'text-red-500'} />
          <span className="text-xs font-bold">Bravo</span>
        </button>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 6. COUNTING GAME
// ----------------------------------------------------------------------
const CountingGame: React.FC<GameProps> = ({ onRestart, playSound, isCalmMode, activityId, onScoreUpdate }) => {
  const [count, setCount] = useState(3);
  const [emoji, setEmoji] = useState('🎈');
  const [round, setRound] = useState(1);
  const totalRounds = 5;

  useEffect(() => {
    generate();
  }, [round]);

  const generate = () => {
    setCount(Math.floor(Math.random() * 8) + 1);
    setEmoji(['🎈', '⭐', '🍎', '🐠', '🍄', '🐞'][Math.floor(Math.random() * 6)]);
  }

  const check = (n: number) => {
    if (n === count) {
      playSound('correct');
      onScoreUpdate(round);
    } else {
      playSound('wrong');
    }

    if (round < totalRounds) {
        setRound(r => r + 1);
    } else {
        playSound('win');
        saveProgress(activityId, totalRounds);
        setRound(totalRounds + 1);
    }
  };

  if (round > totalRounds) {
    return <WinScreen onRestart={onRestart} isCalmMode={isCalmMode} score={totalRounds} bestScore={totalRounds} />;
  }

  return (
    <div className="text-center w-full max-w-md">
       <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 mb-6 min-h-[150px] flex items-center justify-center">
          <div className="flex gap-4 justify-center flex-wrap">
              {Array.from({length: count}).map((_, i) => (
                <span key={i} className="text-4xl md:text-5xl animate-fade-in" style={{animationDelay: `${i*0.1}s`}}>{emoji}</span>
              ))}
          </div>
       </div>
       <div className="grid grid-cols-4 gap-3">
         {[1,2,3,4,5,6,7,8].map(n => (
           <button 
             key={n} 
             onClick={() => check(n)}
             className={`aspect-square rounded-xl font-bold text-xl shadow-sm hover:scale-105 active:scale-95 transition-all border-b-4 border-gray-200 dark:border-gray-600 active:border-b-0 active:translate-y-1 touch-manipulation ${isCalmMode ? 'bg-white text-gray-700' : 'bg-white text-blue-600'}`}
           >
             {n}
           </button>
         ))}
       </div>
    </div>
  );
};

// 8. LOGIC GAME
const LogicGame: React.FC<GameProps> = ({ onRestart, playSound, isCalmMode, activityId, onScoreUpdate }) => {
  const seqs = [
    { s: ['🔴', '🔵', '🔴'], a: '🔵' },
    { s: ['▲', '■', '▲'], a: '■' },
    { s: ['A', 'B', 'A'], a: 'B' },
    { s: ['☀️', '🌙', '☀️'], a: '🌙' },
    { s: ['1', '2', '1'], a: '2' },
  ];
  const [round, setRound] = useState(1);
  const totalRounds = 5;

  const currentSeq = seqs[(round - 1) % seqs.length];

  const check = (ans: string) => {
    if (ans === currentSeq.a) {
      playSound('correct');
      onScoreUpdate(round);
    } else {
      playSound('wrong');
    }

    if (round < totalRounds) {
        setRound(r => r + 1);
    } else {
        playSound('win');
        saveProgress(activityId, totalRounds);
        setRound(totalRounds + 1);
    }
  };

  if (round > totalRounds) return <WinScreen onRestart={onRestart} isCalmMode={isCalmMode} score={totalRounds} bestScore={totalRounds} />;

  const wrongOption = currentSeq.s[0] === currentSeq.a ? currentSeq.s[1] : currentSeq.s[0];
  const options = [currentSeq.a, wrongOption].sort(() => Math.random() - 0.5);

  return (
    <div className="text-center">
      <div className="flex items-center gap-2 md:gap-4 text-3xl md:text-5xl mb-10 bg-white dark:bg-gray-700 px-6 py-6 rounded-full shadow-lg mx-auto w-fit">
         {currentSeq.s.map((item, i) => <span key={i}>{item}</span>)}
         <span className="w-12 h-12 border-b-4 border-blue-400 flex items-center justify-center text-blue-400 font-bold">?</span>
      </div>
      <div className="flex gap-6 justify-center">
        {options.map((opt, i) => (
          <button key={i} onClick={() => check(opt)} className="w-24 h-24 bg-white dark:bg-gray-800 rounded-2xl text-4xl shadow-md hover:-translate-y-1 transition-transform border border-gray-200 dark:border-gray-600 touch-manipulation">
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

// 9. DIRECTION GAME
const DirectionGame: React.FC<GameProps> = ({ onRestart, playSound, isCalmMode, activityId, onScoreUpdate }) => {
  const [dir, setDir] = useState<'left'|'right'>('left');
  const [round, setRound] = useState(1);
  const totalRounds = 5;

  useEffect(() => {
    setDir(Math.random() > 0.5 ? 'left' : 'right');
  }, [round]);

  const check = (d: string) => {
    if (d === dir) {
      playSound('correct');
      onScoreUpdate(round);
    } else {
      playSound('wrong');
    }

    if (round < totalRounds) {
        setRound(r => r + 1);
    } else {
        playSound('win');
        saveProgress(activityId, totalRounds);
        setRound(totalRounds + 1);
    }
  };

  if (round > totalRounds) return <WinScreen onRestart={onRestart} isCalmMode={isCalmMode} score={totalRounds} bestScore={totalRounds} />;

  return (
    <div className="flex flex-col items-center gap-8">
       <div className={`text-9xl text-blue-500 transition-all transform duration-300 ${dir === 'left' ? '-rotate-90' : 'rotate-90'}`}>
         ⬆
       </div>
       <div className="flex gap-20">
          <button onClick={() => check('left')} className="p-6 bg-white dark:bg-gray-700 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all group touch-manipulation">
             <ArrowLeft size={40} className="text-gray-600 dark:text-gray-200 group-hover:text-blue-500" />
          </button>
          <button onClick={() => check('right')} className="p-6 bg-white dark:bg-gray-700 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all group touch-manipulation">
             <ArrowRight size={40} className="text-gray-600 dark:text-gray-200 group-hover:text-blue-500" />
          </button>
       </div>
    </div>
  );
};

// 10. SIZE GAME
const SizeGame: React.FC<GameProps> = ({ onRestart, playSound, isCalmMode, activityId, onScoreUpdate }) => {
  const [isBig, setIsBig] = useState(true);
  const [emoji, setEmoji] = useState('🍎');
  const [round, setRound] = useState(1);
  const totalRounds = 5;
  
  useEffect(() => {
    setIsBig(Math.random() > 0.5);
    setEmoji(['🍎', '🚗', '🏀', '⭐'][Math.floor(Math.random() * 4)]);
  }, [round]);

  const check = (choiceBig: boolean) => {
    if (choiceBig === isBig) {
      playSound('correct');
      onScoreUpdate(round);
    } else {
      playSound('wrong');
    }

    if (round < totalRounds) {
        setRound(r => r + 1);
    } else {
        playSound('win');
        saveProgress(activityId, totalRounds);
        setRound(totalRounds + 1);
    }
  };

  if (round > totalRounds) return <WinScreen onRestart={onRestart} isCalmMode={isCalmMode} score={totalRounds} bestScore={totalRounds} />;

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-12 dark:text-white uppercase tracking-widest">Toque no {isBig ? 'MAIOR' : 'MENOR'}</h2>
      <div className="flex items-end gap-12 justify-center h-40">
        <button onClick={() => check(false)} className="text-4xl hover:scale-110 transition-transform p-4 bg-white dark:bg-gray-700 rounded-2xl shadow-sm border-b-4 border-gray-200 dark:border-gray-600 active:border-b-0 active:translate-y-1 touch-manipulation">{emoji}</button>
        <button onClick={() => check(true)} className="text-8xl hover:scale-110 transition-transform p-4 bg-white dark:bg-gray-700 rounded-2xl shadow-sm border-b-4 border-gray-200 dark:border-gray-600 active:border-b-0 active:translate-y-1 touch-manipulation">{emoji}</button>
      </div>
    </div>
  );
};

// 11. ODD ONE OUT
const OddOneGame: React.FC<GameProps> = ({ onRestart, playSound, isCalmMode, activityId, onScoreUpdate }) => {
  const sets = [
    { items: ['🍎', '🍎', '🍌', '🍎'], ans: 2 },
    { items: ['🚗', '🚗', '🚗', '✈️'], ans: 3 },
    { items: ['🐶', '🐱', '🐶', '🐶'], ans: 1 },
    { items: ['⚽', '⚽', '🏀', '⚽'], ans: 2 },
    { items: ['☀️', '🌧️', '☀️', '☀️'], ans: 1 },
  ];
  const [round, setRound] = useState(1);
  const totalRounds = 5;

  const check = (i: number) => {
    const currentSet = sets[(round - 1) % sets.length];
    if (i === currentSet.ans) {
      playSound('correct');
      onScoreUpdate(round);
    } else {
      playSound('wrong');
    }

    if (round < totalRounds) {
        setRound(r => r + 1);
    } else {
        playSound('win');
        saveProgress(activityId, totalRounds);
        setRound(totalRounds + 1);
    }
  };

  if (round > totalRounds) return <WinScreen onRestart={onRestart} isCalmMode={isCalmMode} score={totalRounds} bestScore={totalRounds} />;

  const currentSet = sets[(round - 1) % sets.length];

  return (
    <div className="text-center w-full max-w-md">
       <h2 className="text-xl font-bold mb-8 dark:text-white">Qual não pertence ao grupo?</h2>
       <div className="grid grid-cols-2 gap-4">
         {currentSet.items.map((item, i) => (
           <button key={i} onClick={() => check(i)} className="h-32 bg-white dark:bg-gray-700 rounded-xl text-5xl shadow-sm hover:scale-105 transition-transform flex items-center justify-center touch-manipulation">
             {item}
           </button>
         ))}
       </div>
    </div>
  );
};

export default InteractiveGame;