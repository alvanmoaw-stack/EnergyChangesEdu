import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Trophy, RefreshCcw, HelpCircle } from 'lucide-react';
import quizData from '../data/quiz.json';

const QuizSection = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = (index) => {
    if (isConfirmed) return;
    setSelectedOption(index);
  };

  const handleConfirm = () => {
    if (selectedOption === null) return;
    
    if (selectedOption === quizData[currentQuestion].answer) {
      setScore(score + 1);
    }
    setIsConfirmed(true);
  };

  const handleNext = () => {
    if (currentQuestion + 1 < quizData.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsConfirmed(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsConfirmed(false);
    setScore(0);
    setShowResult(false);
  };

  const currentQ = quizData[currentQuestion];
  const progress = ((currentQuestion + (isConfirmed ? 1 : 0)) / quizData.length) * 100;

  return (
    <section id="kuis" className="py-24 bg-gray-50 dark:bg-gray-900/30">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Uji Pengetahuanmu</h2>
        
        <div className="max-w-3xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between items-end mb-4">
              <span className="text-sm font-bold text-gray-400 uppercase tracking-widest hover-gradient-text cursor-default">
                Pertanyaan {currentQuestion + 1} dari {quizData.length}
              </span>
              <span className="text-primary font-bold">{Math.round(progress)}%</span>
            </div>
            <div className="h-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              ></motion.div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-card p-8 md:p-12 rounded-[2.5rem]"
              >
                <div className="flex gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <HelpCircle className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold dark:text-white leading-tight">
                    {currentQ.question}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 mb-10">
                  {currentQ.options.map((option, index) => {
                    let statusClass = "border-gray-100 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 bg-white dark:bg-gray-800";
                    
                    if (isConfirmed) {
                      if (index === currentQ.answer) {
                        statusClass = "border-green-500 bg-green-50 dark:bg-green-900/20";
                      } else if (index === selectedOption) {
                        statusClass = "border-red-500 bg-red-50 dark:bg-red-900/20";
                      } else {
                        statusClass = "opacity-50 border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800";
                      }
                    } else if (selectedOption === index) {
                      statusClass = "border-primary bg-primary/5 shadow-md";
                    }

                    return (
                      <button
                        key={index}
                        onClick={() => handleOptionClick(index)}
                        disabled={isConfirmed}
                        className={`p-6 rounded-2xl border-2 text-left flex items-center justify-between transition-all group ${statusClass}`}
                      >
                        <span className="text-lg font-medium dark:text-gray-200">{option}</span>
                        {isConfirmed && index === currentQ.answer && (
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        )}
                        {isConfirmed && index === selectedOption && index !== currentQ.answer && (
                          <XCircle className="w-6 h-6 text-red-500" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isConfirmed && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-6 rounded-2xl mb-8 ${selectedOption === currentQ.answer ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'}`}
                  >
                    <p className="font-bold mb-2">
                      {selectedOption === currentQ.answer ? 'Benar!' : 'Kurang Tepat.'}
                    </p>
                    <p className="text-sm opacity-90 leading-relaxed">
                      {currentQ.explanation}
                    </p>
                  </motion.div>
                )}

                <button
                  onClick={isConfirmed ? handleNext : handleConfirm}
                  disabled={selectedOption === null}
                  className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                    isConfirmed ? 'bg-secondary hover:bg-secondary-dark text-white' : 'bg-primary hover:bg-primary-dark text-white'
                  }`}
                >
                  {isConfirmed ? 'Pertanyaan Selanjutnya' : 'Kirim Jawaban'}
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-12 rounded-[2.5rem] text-center"
              >
                <div className="w-24 h-24 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center mx-auto mb-8">
                  <Trophy className="w-12 h-12 text-yellow-500" />
                </div>
                <h3 className="text-3xl font-bold mb-4 dark:text-white hover-gradient-text cursor-default">Kuis Selesai!</h3>
                <p className="text-gray-600 dark:text-gray-400 text-xl mb-8">
                  Kamu berhasil menjawab <span className="text-primary font-bold">{score}</span> dari <span className="text-gray-800 dark:text-gray-200 font-bold">{quizData.length}</span> pertanyaan dengan benar.
                </p>
                
                <div className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-800/50 mb-10">
                  <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Nilai Akhir</div>
                  <div className="text-5xl font-black text-secondary">
                    {Math.round((score / quizData.length) * 100)}
                  </div>
                </div>

                <button
                  onClick={resetQuiz}
                  className="btn-primary"
                >
                  <RefreshCcw className="inline-block mr-2 w-5 h-5" />
                  Ulangi Kuis
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default QuizSection;
