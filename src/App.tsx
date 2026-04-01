/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  ChevronRight, 
  ChevronLeft,
  Crown, 
  RotateCcw,
  CheckCircle2,
  XCircle,
  Trophy,
  Play,
  Mic,
  MicOff,
  BookOpen,
  Sparkles,
  Hash,
  Info,
  Loader2,
  Menu,
  X,
  Waves,
  Shell,
  Moon,
  Heart,
  Droplets
} from 'lucide-react';
import { FLASHCARDS, THREE_LETTER_WORDS, ELEMENTS_UNIVERSE_WORDS, SHOPPING_PHRASES, ANIMALS, BODY_PARTS, FOOD_DRINK, GRAMMAR_QUIZ, ALPHABET, NASAL_VOWELS, TONE_MARKS, ORISHAS, CONCEPTS, GREETINGS, PHRASES, FAREWELLS, NUMBERS, NOUN_CLASSES, GREETING_FORMULA, cn } from './constants';
import { speakYoruba, checkPronunciation } from './services/geminiService';
import { OceanBackground } from './components/OceanBackground';
import { InteractiveCard, WaveButton, FloatingShell } from './components/InteractiveCard';
import { useScrollAnimations, useInteractiveAnimations } from './hooks/useScrollAnimations';
import anime from 'animejs';

type View = 'alphabet' | 'study' | 'quiz' | 'greetings' | 'numbers' | 'grammar' | 'three-letter' | 'elements' | 'concepts' | 'shopping' | 'orishas';

export default function App() {
  const [view, setView] = useState<View>('alphabet');
  const [studyCategory, setStudyCategory] = useState<'general' | 'animals' | 'body' | 'food' | 'greetings' | 'universe' | 'shopping' | 'numbers' | 'three-letter' | 'grammar'>('general');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  // Quiz state
  const [quizCategory, setQuizCategory] = useState<'vocabulary' | 'three-letter' | 'universe' | 'shopping' | 'greetings' | 'numbers' | 'grammar' | 'orishas'>('vocabulary');
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Speech Practice state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingFeedback, setRecordingFeedback] = useState<{ score: number, feedback: string } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [practiceTarget, setPracticeTarget] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Error state
  const [error, setError] = useState<{ message: string; type: 'api' | 'microphone' | 'audio' } | null>(null);
  const errorTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const showError = (message: string, type: 'api' | 'microphone' | 'audio' = 'api') => {
    if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current);
    setError({ message, type });
    errorTimeoutRef.current = setTimeout(() => setError(null), 5000);
  };

  const studyData = useMemo(() => {
    switch (studyCategory) {
      case 'animals': return ANIMALS;
      case 'body': return BODY_PARTS;
      case 'food': return FOOD_DRINK;
      case 'greetings': return [...GREETINGS, ...PHRASES, ...FAREWELLS].map((g, i) => ({ id: `sg-${i}`, yoruba: g.yoruba, english: g.english }));
      case 'universe': return ELEMENTS_UNIVERSE_WORDS;
      case 'shopping': return SHOPPING_PHRASES;
      case 'numbers': return NUMBERS.map((n, i) => ({ id: `sn-${i}`, yoruba: n.yoruba, english: n.english }));
      case 'three-letter': return THREE_LETTER_WORDS;
      case 'grammar': return GRAMMAR_QUIZ;
      default: return FLASHCARDS;
    }
  }, [studyCategory]);

  const quizData = useMemo(() => {
    switch (quizCategory) {
      case 'three-letter': return THREE_LETTER_WORDS;
      case 'universe': return ELEMENTS_UNIVERSE_WORDS;
      case 'shopping': return SHOPPING_PHRASES;
      case 'greetings': return [...GREETINGS, ...PHRASES, ...FAREWELLS];
      case 'numbers': return NUMBERS;
      case 'grammar': return GRAMMAR_QUIZ;
      case 'orishas': return ORISHAS;
      default: return [...FLASHCARDS, ...ANIMALS, ...BODY_PARTS, ...FOOD_DRINK];
    }
  }, [quizCategory]);

  const currentCard = studyData[currentIndex];
  const currentQuizCard = quizData[quizIndex];

  const quizOptions = useMemo(() => {
    if (view !== 'quiz' || quizFinished) return [];
    const correct = currentQuizCard.english;
    const others = quizData
      .filter(c => c.english !== correct)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map(c => c.english);
    
    // If we don't have enough options in the current category, pull from general flashcards
    if (others.length < 3) {
      const extra = FLASHCARDS
        .filter(c => c.english !== correct && !others.includes(c.english))
        .sort(() => 0.5 - Math.random())
        .slice(0, 3 - others.length)
        .map(c => c.english);
      others.push(...extra);
    }

    return [correct, ...others].sort(() => 0.5 - Math.random());
  }, [quizIndex, view, quizFinished, quizData, currentQuizCard]);

  const handleSpeak = async (text: string) => {
    if (isSpeaking) return;
    setIsSpeaking(true);
    try {
      const audioData = await speakYoruba(text);
      if (audioData) {
        console.log("Audio data received, length:", audioData.length);
        const audio = new Audio(`data:audio/mpeg;base64,${audioData}`);
        audio.play().catch(err => {
          console.error("Playback error:", err);
          showError("Could not play audio. Please check your speakers.", "audio");
          setIsSpeaking(false);
        });
        audio.onended = () => setIsSpeaking(false);
        audio.onerror = (e) => {
          console.error("Audio element error:", e);
          // Try fallback to wav if mp3 fails
          const fallbackAudio = new Audio(`data:audio/wav;base64,${audioData}`);
          fallbackAudio.play().catch(err2 => {
            console.error("Fallback playback error:", err2);
            showError("Audio playback failed. Your browser may not support this audio format.", "audio");
            setIsSpeaking(false);
          });
          fallbackAudio.onended = () => setIsSpeaking(false);
          fallbackAudio.onerror = () => {
            showError("Audio playback failed. Your browser may not support this audio format.", "audio");
            setIsSpeaking(false);
          };
        };
      } else {
        showError("Could not generate audio. The AI service may be unavailable. Please try again later.", "api");
        setIsSpeaking(false);
      }
    } catch (error) {
      console.error("Speak error:", error);
      showError("Failed to connect to the AI service. Please check your internet connection and API key.", "api");
      setIsSpeaking(false);
    }
  };

  // Speech Recognition Logic
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          try {
            const result = reader.result as string;
            if (!result) throw new Error("Failed to read audio data");
            const base64Audio = result.split(',')[1];
            setIsAnalyzing(true);
            const target = practiceTarget || currentCard?.yoruba || GREETINGS[0]?.yoruba;
            const feedback = await checkPronunciation(target, base64Audio);
            setRecordingFeedback(feedback);
          } catch (err) {
            console.error("Analysis error:", err);
            showError("Failed to analyze pronunciation. The AI service may be unavailable. Please try again later.", "api");
            setRecordingFeedback({ score: 0, feedback: "I could not hear you clearly. Please try again." });
          } finally {
            setIsAnalyzing(false);
          }
        };
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingFeedback(null);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      if (err instanceof DOMException) {
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          showError("Microphone access denied. Please allow microphone permissions in your browser settings to practice pronunciation.", "microphone");
        } else if (err.name === 'NotFoundError') {
          showError("No microphone found. Please connect a microphone to practice pronunciation.", "microphone");
        } else {
          showError("Could not access microphone. Please check your microphone settings.", "microphone");
        }
      } else {
        showError("Could not access microphone. Please check your microphone settings.", "microphone");
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const nextCard = () => {
    setIsFlipped(false);
    setRecordingFeedback(null);
    setCurrentIndex((prev) => (prev + 1) % (view === 'study' ? studyData.length : GREETINGS.length));
  };

  const prevCard = () => {
    setIsFlipped(false);
    setRecordingFeedback(null);
    setCurrentIndex((prev) => (prev - 1 + (view === 'study' ? studyData.length : GREETINGS.length)) % (view === 'study' ? studyData.length : GREETINGS.length));
  };

  const handleQuizAnswer = (answer: string) => {
    if (selectedAnswer) return;
    setSelectedAnswer(answer);
    const correct = answer === currentQuizCard.english;
    setIsCorrect(correct);
    if (correct) setScore(s => s + 1);

    setTimeout(() => {
      if (quizIndex < quizData.length - 1) {
        setQuizIndex(i => i + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setQuizFinished(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setScore(0);
    setQuizFinished(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  // Initialize scroll animations
  const scrollRef = useScrollAnimations();
  useInteractiveAnimations();

  // Welcome animation on mount
  useEffect(() => {
    // Animate title on load
    anime({
      targets: '.yemaya-title',
      opacity: [0, 1],
      translateY: [-30, 0],
      duration: 1200,
      easing: 'easeOutExpo'
    });

    // Animate subtitle
    anime({
      targets: '.yemaya-subtitle',
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 1000,
      delay: 400,
      easing: 'easeOutExpo'
    });

    // Stagger nav items
    anime({
      targets: '.nav-item',
      opacity: [0, 1],
      translateY: [-10, 0],
      duration: 600,
      delay: anime.stagger(50, {start: 600}),
      easing: 'easeOutQuad'
    });
  }, []);

  return (
    <div ref={scrollRef} className="min-h-screen flex flex-col bg-yemaya-pearl font-sans relative">
      {/* Ocean Background */}
      <OceanBackground />
      
      {/* Decorative Floating Shells */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <FloatingShell className="absolute top-20 left-10" size={40} delay={0} />
        <FloatingShell className="absolute top-40 right-20" size={50} delay={1000} />
        <FloatingShell className="absolute bottom-40 left-1/4" size={35} delay={2000} />
        <FloatingShell className="absolute bottom-20 right-1/3" size={45} delay={3000} />
      </div>
      
      {/* Header */}
      <header className="yemaya-gradient-deep p-6 text-white shadow-xl relative overflow-hidden">
        {/* Animated wave overlay */}
        <div className="absolute inset-0 opacity-20">
          <svg className="absolute bottom-0 w-full h-24" viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path fill="rgba(255,255,255,0.3)" d="M0,50 C360,80 720,20 1080,50 C1260,70 1380,30 1440,50 L1440,100 L0,100 Z">
              <animate attributeName="d" dur="6s" repeatCount="indefinite"
                values="M0,50 C360,80 720,20 1080,50 C1260,70 1380,30 1440,50 L1440,100 L0,100 Z;
                        M0,50 C360,20 720,80 1080,50 C1260,30 1380,70 1440,50 L1440,100 L0,100 Z;
                        M0,50 C360,80 720,20 1080,50 C1260,70 1380,30 1440,50 L1440,100 L0,100 Z" />
            </path>
          </svg>
        </div>
        
        <div className="absolute inset-0 yemaya-pattern opacity-10"></div>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="yemaya-title text-2xl font-serif font-bold tracking-wide foam-text">Ile-Ife Language Learning</h1>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex flex-wrap justify-center gap-2 bg-yemaya-deep/30 backdrop-blur-sm p-1.5 rounded-2xl border border-yemaya-foam/20">
            {[
              { id: 'alphabet', label: 'Alphabet', icon: BookOpen },
              { id: 'study', label: 'Flashcards', icon: BookOpen },
              { id: 'three-letter', label: '3-Letter Words', icon: Hash },
              { id: 'elements', label: 'Universe', icon: Sparkles },
              { id: 'shopping', label: 'Shopping', icon: Sparkles },
              { id: 'orishas', label: 'Orishas', icon: Crown },
              { id: 'greetings', label: 'Greetings', icon: Sparkles },
              { id: 'numbers', label: 'Numbers', icon: Hash },
              { id: 'grammar', label: 'Grammar', icon: Info },
              { id: 'concepts', label: 'Concepts', icon: BookOpen },
              { id: 'quiz', label: 'Quiz', icon: Trophy },
            ].map((item) => (
              <motion.button 
                key={item.id}
                onClick={() => { setView(item.id as View); setCurrentIndex(0); }}
                className={cn(
                  "nav-item flex items-center gap-2 px-4 py-1.5 rounded-xl text-sm font-bold transition-all magnetic",
                  view === item.id 
                    ? "bg-yemaya-foam text-yemaya-deep shadow-lg shadow-yemaya-ocean/30" 
                    : "text-yemaya-foam/70 hover:text-yemaya-foam hover:bg-yemaya-foam/10"
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <item.icon size={14} /> {item.label}
              </motion.button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-3 rounded-xl bg-yemaya-foam/10 text-yemaya-foam hover:bg-yemaya-foam/20 transition-colors border border-yemaya-foam/20"
            aria-label="Toggle menu"
            whileTap={{ scale: 0.9 }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden yemaya-gradient-deep border-t border-yemaya-foam/20"
          >
            <div className="max-w-6xl mx-auto p-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'alphabet', label: 'Alphabet', icon: BookOpen },
                  { id: 'study', label: 'Flashcards', icon: BookOpen },
                  { id: 'three-letter', label: '3-Letter Words', icon: Hash },
                  { id: 'elements', label: 'Universe', icon: Sparkles },
                  { id: 'shopping', label: 'Shopping', icon: Sparkles },
                  { id: 'orishas', label: 'Orishas', icon: Crown },
                  { id: 'greetings', label: 'Greetings', icon: Sparkles },
                  { id: 'numbers', label: 'Numbers', icon: Hash },
                  { id: 'grammar', label: 'Grammar', icon: Info },
                  { id: 'concepts', label: 'Concepts', icon: BookOpen },
                  { id: 'quiz', label: 'Quiz', icon: Trophy },
                ].map((item, index) => (
                  <motion.button 
                    key={item.id}
                    onClick={() => { 
                      setView(item.id as View); 
                      setCurrentIndex(0); 
                      setIsMobileMenuOpen(false);
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={cn(
                      "flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                      view === item.id 
                        ? "bg-yemaya-foam text-yemaya-deep shadow-lg" 
                        : "bg-yemaya-deep/50 text-yemaya-foam/80 hover:bg-yemaya-foam/20 hover:text-yemaya-foam"
                    )}
                  >
                    <item.icon size={16} /> {item.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Error Toast */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={cn(
              "fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 max-w-md mx-4",
              error.type === 'api' && "bg-red-50 border-2 border-red-500 text-red-800",
              error.type === 'microphone' && "bg-orange-50 border-2 border-orange-500 text-orange-800",
              error.type === 'audio' && "bg-yellow-50 border-2 border-yellow-500 text-yellow-800"
            )}
          >
            <div className={cn(
              "p-2 rounded-full shrink-0",
              error.type === 'api' && "bg-red-100",
              error.type === 'microphone' && "bg-orange-100",
              error.type === 'audio' && "bg-yellow-100"
            )}>
              {error.type === 'api' && <span>⚠️</span>}
              {error.type === 'microphone' && <MicOff size={20} />}
              {error.type === 'audio' && <Volume2 size={20} />}
            </div>
            <div className="flex-1">
              <p className="font-bold text-sm">
                {error.type === 'api' && 'Service Error'}
                {error.type === 'microphone' && 'Microphone Error'}
                {error.type === 'audio' && 'Audio Error'}
              </p>
              <p className="text-sm opacity-90">{error.message}</p>
            </div>
            <button 
              onClick={() => setError(null)}
              className="p-1 hover:bg-black/10 rounded-full transition-colors"
            >
              <XCircle size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 max-w-5xl w-full mx-auto p-6 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {view === 'alphabet' && (
            <motion.div key="alphabet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-5xl space-y-12">
              <div className="text-center">
                <h2 className="text-4xl font-serif text-royal-red mb-4">Yoruba Alphabet (Álífábẹ́ẹ̀tì)</h2>
                <p className="text-yoruba-earth/70">Tap each letter to hear its sound</p>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                {ALPHABET.map((item, i) => (
                  <motion.div
                    key={item.letter}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSpeak(item.name)}
                    className="bg-white p-6 rounded-2xl border-2 border-royal-gold/20 shadow-lg flex flex-col items-center justify-center gap-2 cursor-pointer group hover:border-royal-red transition-all"
                  >
                    <span className="text-3xl font-serif font-bold text-yoruba-earth group-hover:text-royal-red">{item.letter}</span>
                    <span className="text-sm font-bold text-royal-gold uppercase tracking-widest">{item.name}</span>
                    <span className="text-xs text-yoruba-earth/50 font-mono">{item.ipa}</span>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-royal-gold/20 space-y-6">
                  <h3 className="text-2xl font-serif text-royal-red">Nasal Vowels (Awọn Fawẹli Aranmupe)</h3>
                  <div className="grid grid-cols-5 gap-4">
                    {NASAL_VOWELS.map((item, i) => (
                      <motion.div
                        key={item.letter}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        onClick={() => handleSpeak(item.letter)}
                        className="flex flex-col items-center gap-1 cursor-pointer group"
                      >
                        <span className="text-2xl font-bold text-yoruba-earth group-hover:text-royal-red">{item.letter}</span>
                        <span className="text-xs text-yoruba-earth/50 font-mono">{item.ipa}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-xl border border-royal-gold/20 space-y-6">
                  <h3 className="text-2xl font-serif text-royal-red">Tone Marks</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {TONE_MARKS.map((item, i) => (
                      <motion.div
                        key={item.mark}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        onClick={() => handleSpeak(item.mark)}
                        className="flex flex-col items-center gap-1 cursor-pointer group"
                      >
                        <span className="text-2xl font-bold text-yoruba-earth group-hover:text-royal-red">{item.mark}</span>
                        <span className="text-xs text-yoruba-earth/50 uppercase tracking-tighter">{item.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'study' && (
            <motion.div key="study" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="w-full flex flex-col items-center gap-8">
              <div className="text-center">
                <h2 className="text-3xl font-serif text-royal-red mb-2">Vocabulary Flashcards</h2>
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  {(['general', 'animals', 'body', 'food', 'greetings', 'universe', 'shopping', 'numbers', 'three-letter', 'grammar'] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setStudyCategory(cat); setCurrentIndex(0); setIsFlipped(false); }}
                      className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all",
                        studyCategory === cat ? "bg-royal-red text-white" : "bg-yoruba-cream text-royal-red border border-royal-red/20"
                      )}
                    >
                      {cat.replace('-', ' ')}
                    </button>
                  ))}
                </div>
                <p className="text-yoruba-earth/60 text-sm">Card {currentIndex + 1} of {studyData.length}</p>
              </div>
              <div className="relative w-full max-w-md aspect-[4/3] perspective-1000">
                <motion.div className="w-full h-full relative preserve-3d cursor-pointer" animate={{ rotateY: isFlipped ? 180 : 0 }} transition={{ duration: 0.6 }} onClick={() => setIsFlipped(!isFlipped)}>
                  <div className="absolute inset-0 backface-hidden bg-white rounded-3xl shadow-2xl border-4 border-royal-gold/20 flex flex-col items-center justify-center p-8">
                    <span className="text-5xl font-serif font-bold text-royal-red">{currentCard.yoruba}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleSpeak(currentCard.yoruba); }} 
                      disabled={isSpeaking}
                      className={cn(
                        "mt-6 p-4 rounded-full transition-all",
                        isSpeaking 
                          ? "bg-royal-gold/30 text-royal-gold/50 cursor-wait" 
                          : "bg-yoruba-cream text-royal-gold hover:bg-royal-red hover:text-white"
                      )}
                    >
                      {isSpeaking ? <Loader2 className="animate-spin" size={32} /> : <Volume2 size={32} />}
                    </button>
                  </div>
                  <div className="absolute inset-0 backface-hidden bg-royal-red rounded-3xl shadow-2xl border-4 border-royal-gold/40 flex flex-col items-center justify-center p-8 text-white rotate-y-180">
                    <span className="text-sm uppercase tracking-widest text-royal-gold mb-2">Translation</span>
                    <span className="text-5xl font-serif font-bold">{currentCard.english}</span>
                  </div>
                </motion.div>
              </div>
              <div className="flex gap-8"><button onClick={prevCard} className="p-4 rounded-full bg-white shadow-md"><ChevronLeft /></button><button onClick={nextCard} className="p-4 rounded-full bg-white shadow-md"><ChevronRight /></button></div>
              
              {/* Speech Practice Section */}
              <div className="w-full max-w-md space-y-4">
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => {
                      setPracticeTarget(currentCard.yoruba);
                      if (isRecording) {
                        stopRecording();
                      } else {
                        startRecording();
                      }
                    }}
                    disabled={isAnalyzing}
                    className={cn(
                      "flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all",
                      isAnalyzing 
                        ? "bg-royal-gold/30 text-white/70 cursor-wait" :
                      isRecording 
                        ? "bg-red-500 text-white animate-pulse" 
                        : "bg-royal-red text-white hover:bg-royal-red/90"
                    )}
                  >
                    {isAnalyzing ? <><Loader2 className="animate-spin" size={20} /> Analyzing...</> :
                     isRecording ? <><MicOff size={20} /> Stop Recording</> : 
                     <><Mic size={20} /> Practice Pronunciation</>}
                  </button>
                </div>
                
                {isAnalyzing && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center justify-center gap-2 text-royal-gold bg-royal-gold/10 p-4 rounded-2xl"
                  >
                    <Loader2 className="animate-spin" size={24} />
                    <span className="font-medium">Analyzing your pronunciation...</span>
                  </motion.div>
                )}
                
                {recordingFeedback && !isAnalyzing && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "p-6 rounded-2xl border-2 text-center",
                      recordingFeedback.score >= 80 ? "bg-green-50 border-green-500" :
                      recordingFeedback.score >= 50 ? "bg-yellow-50 border-yellow-500" :
                      "bg-red-50 border-red-500"
                    )}
                  >
                    <div className="text-3xl font-bold mb-2">
                      {recordingFeedback.score >= 80 ? "🌟 Excellent!" :
                       recordingFeedback.score >= 50 ? "👍 Good try!" :
                       "💪 Keep practicing!"}
                    </div>
                    <div className="text-4xl font-serif font-bold mb-2" style={{ 
                      color: recordingFeedback.score >= 80 ? '#22c55e' : 
                             recordingFeedback.score >= 50 ? '#eab308' : '#ef4444'
                    }}>
                      {recordingFeedback.score}/100
                    </div>
                    <p className="text-yoruba-earth/80">{recordingFeedback.feedback}</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {view === 'three-letter' && (
            <motion.div key="three-letter" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-4xl space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-serif text-royal-red">Ọ̀rọ̀ Lẹ́tà Mẹ́ta</h2>
                <p className="text-yoruba-earth/60 text-sm">Mastering simple three-letter Yoruba words</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {THREE_LETTER_WORDS.map((word, i) => (
                  <motion.div 
                    key={word.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-6 rounded-2xl border border-royal-gold/20 shadow-sm flex flex-col items-center gap-3 group cursor-pointer"
                    onClick={() => !isSpeaking && handleSpeak(word.yoruba)}
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                      isSpeaking 
                        ? "bg-royal-gold/20 text-royal-gold/50" 
                        : "bg-yoruba-cream text-royal-red group-hover:bg-royal-red group-hover:text-white"
                    )}>
                      {isSpeaking ? <Loader2 className="animate-spin" size={20} /> : <Volume2 size={20} />}
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-serif font-bold text-yoruba-earth">{word.yoruba}</p>
                      <p className="text-xs font-bold text-royal-gold uppercase tracking-widest">{word.english}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'elements' && (
            <motion.div key="elements" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-4xl space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-serif text-royal-red">Elements & Universe</h2>
                <p className="text-yoruba-earth/60 text-sm">Exploring the natural world in Yoruba</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {ELEMENTS_UNIVERSE_WORDS.map((word, i) => (
                  <motion.div 
                    key={word.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-6 rounded-2xl border border-royal-gold/20 shadow-sm flex flex-col items-center gap-3 group cursor-pointer"
                    onClick={() => !isSpeaking && handleSpeak(word.yoruba)}
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                      isSpeaking 
                        ? "bg-royal-gold/20 text-royal-gold/50" 
                        : "bg-yoruba-cream text-royal-red group-hover:bg-royal-red group-hover:text-white"
                    )}>
                      {isSpeaking ? <Loader2 className="animate-spin" size={20} /> : <Volume2 size={20} />}
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-serif font-bold text-yoruba-earth">{word.yoruba}</p>
                      <p className="text-xs font-bold text-royal-gold uppercase tracking-widest">{word.english}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'shopping' && (
            <motion.div key="shopping" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-4xl space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-serif text-royal-red">Shopping in Yoruba</h2>
                <p className="text-yoruba-earth/60 text-sm">Essential phrases for the market</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SHOPPING_PHRASES.map((item, i) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white p-6 rounded-2xl border border-royal-gold/10 shadow-sm flex items-center justify-between group cursor-pointer"
                    onClick={() => !isSpeaking && handleSpeak(item.yoruba)}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-serif font-bold text-yoruba-earth">{item.yoruba}</span>
                        <div className={cn(
                          "p-2 rounded-full transition-all",
                          isSpeaking 
                            ? "bg-royal-gold/20 text-royal-gold/50 opacity-100" 
                            : "bg-yoruba-cream text-royal-gold opacity-0 group-hover:opacity-100"
                        )}>
                          {isSpeaking ? <Loader2 className="animate-spin" size={16} /> : <Volume2 size={16} />}
                        </div>
                      </div>
                      <p className="text-royal-red font-bold text-sm">{item.english}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'orishas' && (
            <motion.div key="orishas" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-5xl space-y-12">
              <div className="text-center">
                <h2 className="text-4xl font-serif text-royal-red mb-4">The Orishas (Àwọn Òrìṣà)</h2>
                <p className="text-yoruba-earth/70">Sacred deities of the Yoruba pantheon</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ORISHAS.map((orisha, i) => (
                  <motion.div
                    key={orisha.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.03, borderColor: '#D4AF37' }}
                    onClick={() => !isSpeaking && handleSpeak(orisha.yoruba)}
                    className={cn(
                      "bg-white p-8 rounded-3xl border-2 border-royal-gold/10 shadow-xl flex flex-col gap-4 cursor-pointer group transition-all",
                      isSpeaking && "pointer-events-none"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                        isSpeaking 
                          ? "bg-royal-gold/20 text-royal-gold/50" 
                          : "bg-yoruba-cream text-royal-red group-hover:bg-royal-red group-hover:text-white"
                      )}>
                        {isSpeaking ? <Loader2 className="animate-spin" size={24} /> : <Volume2 size={24} />}
                      </div>
                      <Crown className="text-royal-gold/20 group-hover:text-royal-gold transition-colors" size={32} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-serif font-bold text-yoruba-earth group-hover:text-royal-red transition-colors">{orisha.yoruba}</h3>
                      <p className="text-royal-red font-bold text-sm mt-1">{orisha.english}</p>
                    </div>
                    <div className="h-1 w-12 bg-royal-gold/20 rounded-full group-hover:w-full transition-all duration-500"></div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-royal-red p-10 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 yoruba-pattern opacity-10"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                  <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <Sparkles size={48} className="text-royal-gold" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif mb-2">Did you know?</h3>
                    <p className="text-royal-gold/90 italic">"The Orishas are intermediaries between humanity and the supreme being, Olodumare. Each represents a specific force of nature or aspect of human life."</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'greetings' && (
            <motion.div key="greetings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-4xl space-y-12">
              <div className="text-center">
                <h2 className="text-3xl font-serif text-royal-red">Yoruba Phrases</h2>
                <p className="text-yoruba-earth/60">Master the art of conversation with guided practice</p>
              </div>

              {[
                { title: 'Greetings', data: GREETINGS },
                { title: 'Conversation', data: PHRASES },
                { title: 'Farewells', data: FAREWELLS }
              ].map((section, sIdx) => (
                <section key={sIdx} className="space-y-6">
                  <h3 className="text-2xl font-serif text-royal-red border-b border-royal-gold/20 pb-2">{section.title}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {section.data.map((item, i) => (
                      <motion.div 
                        key={i}
                        whileHover={{ scale: 1.02 }}
                        className="bg-white p-6 rounded-2xl border border-royal-gold/10 shadow-sm flex items-center justify-between group"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl font-serif font-bold text-yoruba-earth">{item.yoruba}</span>
                            <button 
                              onClick={(e) => { e.stopPropagation(); handleSpeak(item.yoruba); }}
                              disabled={isSpeaking}
                              className={cn(
                                "p-2 rounded-full transition-all",
                                isSpeaking 
                                  ? "bg-royal-gold/20 text-royal-gold/50 opacity-100 cursor-wait" 
                                  : "bg-yoruba-cream text-royal-gold opacity-0 group-hover:opacity-100"
                              )}
                            >
                              {isSpeaking ? <Loader2 className="animate-spin" size={16} /> : <Volume2 size={16} />}
                            </button>
                          </div>
                          <p className="text-royal-red font-bold text-sm">{item.english}</p>
                          <p className="text-xs text-yoruba-earth/40 italic">{item.context}</p>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <button
                            onClick={() => {
                              setPracticeTarget(item.yoruba);
                              if (isRecording) {
                                stopRecording();
                              } else {
                                startRecording();
                              }
                            }}
                            className={cn(
                              "p-3 rounded-full transition-all",
                              isRecording && practiceTarget === item.yoruba
                                ? "bg-red-500 text-white animate-pulse"
                                : "bg-yoruba-cream text-royal-gold hover:bg-royal-red hover:text-white"
                            )}
                            title="Practice pronunciation"
                          >
                            {isRecording && practiceTarget === item.yoruba ? <MicOff size={18} /> : <Mic size={18} />}
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>
              ))}
              
              {/* Speech Practice Feedback - Shared across all sections */}
              {(isRecording || isAnalyzing || recordingFeedback) && (
                <div className="sticky bottom-6 bg-white p-6 rounded-3xl shadow-2xl border-2 border-royal-gold/20">
                  {isRecording && (
                    <div className="flex items-center justify-center gap-3 text-red-500">
                      <span className="relative flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
                      </span>
                      <span className="font-bold">Recording... Say: "{practiceTarget}"</span>
                    </div>
                  )}
                  
                  {isAnalyzing && (
                    <div className="flex items-center justify-center gap-2 text-royal-gold">
                      <Loader2 className="animate-spin" size={24} />
                      <span>Analyzing your pronunciation...</span>
                    </div>
                  )}
                  
                  {recordingFeedback && !isAnalyzing && !isRecording && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center"
                    >
                      <div className="flex items-center justify-center gap-4 mb-2">
                        <span className="text-2xl font-bold">
                          {recordingFeedback.score >= 80 ? "🌟 Excellent!" :
                           recordingFeedback.score >= 50 ? "👍 Good try!" :
                           "💪 Keep practicing!"}
                        </span>
                        <span 
                          className="text-3xl font-serif font-bold"
                          style={{ 
                            color: recordingFeedback.score >= 80 ? '#22c55e' : 
                                   recordingFeedback.score >= 50 ? '#eab308' : '#ef4444'
                          }}
                        >
                          {recordingFeedback.score}/100
                        </span>
                      </div>
                      <p className="text-yoruba-earth/80">{recordingFeedback.feedback}</p>
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {view === 'numbers' && (
            <motion.div key="numbers" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-4">
              {NUMBERS.map((n, i) => (
                <motion.div key={i} whileHover={{ scale: 1.02 }} className="bg-white p-6 rounded-2xl border border-royal-gold/10 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-3xl font-serif font-bold text-royal-red">{n.yoruba}</span>
                    <p className="text-yoruba-earth/50">{n.english}</p>
                  </div>
                  <button 
                      onClick={() => handleSpeak(n.yoruba)} 
                      disabled={isSpeaking}
                      className={cn(
                        "p-3 rounded-full transition-all",
                        isSpeaking 
                          ? "bg-royal-gold/30 text-royal-gold/50 cursor-wait" 
                          : "bg-yoruba-cream text-royal-gold hover:bg-royal-red hover:text-white"
                      )}
                    >
                      {isSpeaking ? <Loader2 className="animate-spin" size={20} /> : <Volume2 size={20} />}
                    </button>
                </motion.div>
              ))}
            </motion.div>
          )}

          {view === 'grammar' && (
            <motion.div key="grammar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-4xl space-y-12">
              <div className="text-center">
                <h2 className="text-3xl font-serif text-royal-red">The Royal Grammar</h2>
                <p className="text-yoruba-earth/60">Understanding the structure of our beautiful language</p>
              </div>

              {/* Greeting Formula Section */}
              <section className="space-y-6">
                <h3 className="text-2xl font-serif text-royal-red border-b border-royal-gold/20 pb-2">The Greeting Formula</h3>
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-royal-gold/20">
                  <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 rounded-2xl bg-royal-red text-white flex items-center justify-center text-3xl font-serif font-bold">Ẹ</div>
                      <span className="text-xs mt-2 font-bold text-royal-gold uppercase">Respect</span>
                    </div>
                    <div className="text-3xl font-serif text-royal-gold">+</div>
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 rounded-2xl bg-royal-red text-white flex items-center justify-center text-3xl font-serif font-bold">Kú</div>
                      <span className="text-xs mt-2 font-bold text-royal-gold uppercase">Greeting</span>
                    </div>
                    <div className="text-3xl font-serif text-royal-gold">+</div>
                    <div className="flex flex-col items-center">
                      <div className="w-24 h-16 rounded-2xl bg-yoruba-cream border-2 border-dashed border-royal-gold text-royal-red flex items-center justify-center text-xl font-serif font-bold">Time</div>
                      <span className="text-xs mt-2 font-bold text-royal-gold uppercase">Period</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {GREETING_FORMULA.times.map((t, i) => (
                      <div key={i} className="p-4 rounded-2xl bg-yoruba-cream/50 border border-royal-gold/10 text-center">
                        <p className="text-xs font-bold text-royal-gold uppercase mb-1">{t.label}</p>
                        <p className="text-lg font-serif font-bold text-yoruba-earth mb-2">{t.time}</p>
                        <div className="h-px bg-royal-gold/20 w-8 mx-auto mb-2"></div>
                        <p className="text-royal-red font-bold">{t.greeting}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Noun Classes Section */}
              <section className="space-y-6">
                <h3 className="text-2xl font-serif text-royal-red border-b border-royal-gold/20 pb-2">Noun Classes & Pronouns</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {NOUN_CLASSES.map((nc, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: -20 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      transition={{ delay: i * 0.1 }}
                      className="bg-white p-8 rounded-3xl border-2 border-royal-gold/20 shadow-lg relative overflow-hidden group"
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Crown size={64} /></div>
                      <h3 className="text-xl font-serif font-bold text-royal-red mb-4">{nc.class}</h3>
                      <div className="space-y-4">
                        <div className="bg-yoruba-cream p-4 rounded-xl">
                          <span className="text-xs uppercase tracking-widest text-royal-gold font-bold">Pronoun</span>
                          <p className="text-3xl font-serif font-bold text-yoruba-earth">{nc.pronoun}</p>
                        </div>
                        <div>
                          <span className="text-xs uppercase tracking-widest text-yoruba-earth/40 font-bold">Example</span>
                          <p className="font-bold">{nc.example}</p>
                          <p className="text-sm italic text-yoruba-earth/60">{nc.usage}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
              
              <div className="bg-royal-red p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 yoruba-pattern opacity-10"></div>
                <h3 className="text-2xl font-serif mb-4 relative z-10">Pro-Tip</h3>
                <p className="text-royal-gold/90 italic relative z-10">"In Yoruba, we show great respect through our pronouns. Using 'Wọ́n' for an elder is not just about grammar—it is about honor."</p>
              </div>
            </motion.div>
          )}

          {view === 'concepts' && (
            <motion.div key="concepts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-4xl space-y-12">
              <div className="text-center">
                <h2 className="text-3xl font-serif text-royal-red">Yoruba Language Concepts</h2>
                <p className="text-yoruba-earth/60">Exploring the nuances of our language</p>
              </div>

              {CONCEPTS.map((concept, cIdx) => (
                <section key={cIdx} className="space-y-6">
                  <div className="bg-white p-8 rounded-3xl shadow-xl border border-royal-gold/20">
                    <h3 className="text-2xl font-serif text-royal-red mb-2">{concept.title}</h3>
                    <p className="text-yoruba-earth/70 mb-8">{concept.description}</p>
                    
                    <div className="overflow-hidden rounded-2xl border border-royal-gold/10">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-yoruba-cream">
                            <th className="p-4 font-serif text-royal-red border-b border-royal-gold/10">Yoruba</th>
                            <th className="p-4 font-serif text-royal-red border-b border-royal-gold/10">English</th>
                            <th className="p-4 font-serif text-royal-red border-b border-royal-gold/10 w-16"></th>
                          </tr>
                        </thead>
                        <tbody>
                          {concept.examples.map((ex, eIdx) => (
                            <tr key={eIdx} className="hover:bg-yoruba-cream/30 transition-colors">
                              <td className="p-4 font-bold text-yoruba-earth border-b border-royal-gold/10">{ex.yoruba}</td>
                              <td className="p-4 text-yoruba-earth/70 border-b border-royal-gold/10">{ex.english}</td>
                              <td className="p-4 border-b border-royal-gold/10">
                                <button 
                                  onClick={() => handleSpeak(ex.yoruba)}
                                  disabled={isSpeaking}
                                  className={cn(
                                    "p-2 rounded-full transition-all",
                                    isSpeaking 
                                      ? "bg-royal-gold/20 text-royal-gold/50 cursor-wait" 
                                      : "bg-yoruba-cream text-royal-gold hover:bg-royal-red hover:text-white"
                                  )}
                                >
                                  {isSpeaking ? <Loader2 className="animate-spin" size={16} /> : <Volume2 size={16} />}
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>
              ))}
            </motion.div>
          )}

          {view === 'quiz' && (
            <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-2xl">
              {!quizFinished ? (
                <div className="space-y-8">
                  <div className="flex justify-between items-end">
                    <div>
                      <h2 className="text-3xl font-serif text-royal-red">Royal Challenge</h2>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {(['vocabulary', 'three-letter', 'universe', 'shopping', 'orishas', 'greetings', 'numbers', 'grammar'] as const).map((cat) => (
                          <button
                            key={cat}
                            onClick={() => { setQuizCategory(cat); resetQuiz(); }}
                            className={cn(
                              "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all",
                              quizCategory === cat ? "bg-royal-red text-white" : "bg-yoruba-cream text-royal-red border border-royal-red/20"
                            )}
                          >
                            {cat.replace('-', ' ')}
                          </button>
                        ))}
                      </div>
                      <p className="text-yoruba-earth/60 mt-4 text-sm">Question {quizIndex + 1} of {quizData.length}</p>
                    </div>
                    <div className="text-right"><span className="text-xs font-bold text-royal-gold uppercase tracking-widest">Score</span><div className="text-2xl font-serif font-bold text-royal-red">{score}</div></div>
                  </div>
                  <div className="bg-white p-12 rounded-3xl shadow-xl border border-royal-gold/20 flex flex-col items-center gap-6">
                    <span className="text-5xl font-serif font-bold text-yoruba-earth">{currentQuizCard.yoruba}</span>
                    <button 
                      onClick={() => handleSpeak(currentQuizCard.yoruba)} 
                      disabled={isSpeaking}
                      className={cn(
                        "p-3 rounded-full transition-all",
                        isSpeaking 
                          ? "bg-royal-gold/30 text-royal-gold/50 cursor-wait" 
                          : "bg-yoruba-cream text-royal-gold hover:bg-royal-red hover:text-white"
                      )}
                    >
                      {isSpeaking ? <Loader2 className="animate-spin" size={24} /> : <Volume2 size={24} />}
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {quizOptions.map((option) => (
                      <button key={option} onClick={() => handleQuizAnswer(option)} disabled={!!selectedAnswer} className={cn("p-4 rounded-2xl border-2 font-bold transition-all flex items-center justify-between", !selectedAnswer && "bg-white border-royal-gold/10 hover:border-royal-gold hover:bg-yoruba-cream", selectedAnswer === option && isCorrect && "bg-green-50 border-green-500 text-green-700", selectedAnswer === option && !isCorrect && "bg-red-50 border-red-500 text-red-700", selectedAnswer && option === currentQuizCard.english && !isCorrect && "bg-green-50 border-green-500 text-green-700")}>
                        {option} {selectedAnswer === option && (isCorrect ? <CheckCircle2 size={20} /> : <XCircle size={20} />)}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-8 py-12">
                  <div className="w-32 h-32 bg-royal-gold rounded-full flex items-center justify-center mx-auto shadow-2xl"><Trophy size={64} className="text-white" /></div>
                  <h2 className="text-5xl font-serif text-royal-red">O kú iṣẹ́!</h2>
                  <div className="bg-white p-8 rounded-3xl shadow-xl border border-royal-gold/20 inline-block px-12"><div className="text-6xl font-serif font-bold text-royal-red">{score} / {quizData.length}</div></div>
                  <div className="flex justify-center gap-4"><button onClick={resetQuiz} className="flex items-center gap-2 px-8 py-4 bg-royal-red text-white rounded-full font-bold shadow-lg"><RotateCcw size={20} /> Try Again</button></div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
}
