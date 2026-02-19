import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, Lightbulb, ArrowRight, RotateCcw, Zap } from 'lucide-react';
import CellShape from './CellShape';
import { intestinalCells, getRandomCells } from './cellData';

const TOTAL_QUESTIONS = 7;

export default function QuizGame({ onComplete, onBack }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [gameComplete, setGameComplete] = useState(false);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    generateQuestions();
  }, []);

  const generateQuestions = () => {
    const newQuestions = [];
    const shuffledCells = [...intestinalCells].sort(() => Math.random() - 0.5);
    
    shuffledCells.forEach((cell, index) => {
      if (index >= TOTAL_QUESTIONS) return;
      
      // Alternate between shape-based and function-based questions
      const isShapeQuestion = index % 2 === 0;
      
      // Get wrong answers
      const wrongAnswers = getRandomCells(3, [cell.id]);
      const allAnswers = [cell, ...wrongAnswers].sort(() => Math.random() - 0.5);
      
      if (isShapeQuestion) {
        newQuestions.push({
          type: 'shape',
          prompt: 'Which cell has this shape?',
          targetCell: cell,
          hint: cell.shape,
          answers: allAnswers
        });
      } else {
        const randomFunction = cell.functions[Math.floor(Math.random() * cell.functions.length)];
        newQuestions.push({
          type: 'function',
          prompt: 'Which cell performs this function?',
          function: randomFunction,
          targetCell: cell,
          hint: cell.shape,
          answers: allAnswers
        });
      }
    });
    
    setQuestions(newQuestions.sort(() => Math.random() - 0.5));
  };

  const handleAnswer = (cell) => {
    if (showResult) return;
    
    setSelectedAnswer(cell);
    setShowResult(true);
    
    const isCorrect = cell.id === questions[currentQuestion].targetCell.id;
    if (isCorrect) {
      setScore(prev => prev + 1);
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setGameComplete(true);
      onComplete?.(score + (selectedAnswer?.id === questions[currentQuestion].targetCell.id ? 1 : 0));
    }
  };

  const restartGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameComplete(false);
    setStreak(0);
    generateQuestions();
  };

  if (questions.length === 0) return null;

  const currentQ = questions[currentQuestion];
  const isCorrect = selectedAnswer?.id === currentQ.targetCell.id;
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (gameComplete) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center ${
              percentage >= 70 ? 'bg-emerald-100' : percentage >= 50 ? 'bg-amber-100' : 'bg-rose-100'
            }`}
          >
            <span className="text-4xl font-bold text-slate-800">{percentage}%</span>
          </motion.div>
        </div>
        
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          {percentage >= 70 ? 'Excellent Work! 🎉' : percentage >= 50 ? 'Good Effort! 👍' : 'Keep Learning! 📚'}
        </h2>
        <p className="text-slate-600 mb-6">
          You got {score} out of {questions.length} questions correct
        </p>
        
        <div className="flex gap-3 justify-center">
          <Button variant="outline" onClick={onBack} className="gap-2">
            Back to Learn
          </Button>
          <Button onClick={restartGame} className="gap-2 bg-slate-800 hover:bg-slate-700">
            <RotateCcw className="w-4 h-4" />
            Play Again
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-sm">
            Question {currentQuestion + 1}/{questions.length}
          </Badge>
          {streak >= 2 && (
            <Badge className="bg-amber-500 gap-1">
              <Zap className="w-3 h-3" />
              {streak} streak!
            </Badge>
          )}
        </div>
        <Badge className="bg-emerald-600">Score: {score}</Badge>
      </div>
      
      <Progress value={progress} className="h-2" />

      {/* Question */}
      <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-0">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 text-center">
            {currentQ.prompt}
          </h3>
          
          {currentQ.type === 'shape' ? (
            <div className="flex justify-center mb-4">
              <div className="w-32 h-36 bg-white rounded-xl p-3 shadow-sm">
                <CellShape type={currentQ.targetCell.shapeType} color={currentQ.targetCell.color} />
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl p-4 mb-4 shadow-sm">
              <p className="text-center text-slate-700 italic">
                "{currentQ.function}"
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Answers */}
      <div className="grid grid-cols-2 gap-3">
        <AnimatePresence mode="wait">
          {currentQ.answers.map((cell, index) => {
            const isSelected = selectedAnswer?.id === cell.id;
            const isCorrectAnswer = cell.id === currentQ.targetCell.id;
            
            let bgColor = 'bg-white hover:bg-slate-50';
            if (showResult) {
              if (isCorrectAnswer) bgColor = 'bg-emerald-50 border-emerald-400';
              else if (isSelected) bgColor = 'bg-rose-50 border-rose-400';
            } else if (isSelected) {
              bgColor = 'bg-blue-50 border-blue-400';
            }
            
            return (
              <motion.button
                key={cell.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleAnswer(cell)}
                disabled={showResult}
                className={`
                  p-4 rounded-xl border-2 transition-all text-left
                  ${bgColor}
                  ${!showResult && 'cursor-pointer'}
                  ${showResult && 'cursor-default'}
                `}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-800">{cell.name}</span>
                  {showResult && isCorrectAnswer && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  )}
                  {showResult && isSelected && !isCorrectAnswer && (
                    <XCircle className="w-5 h-5 text-rose-500" />
                  )}
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Result & Hint */}
      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <Card className={isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-6 h-6 text-rose-500 flex-shrink-0" />
                  )}
                  <div>
                    <p className="font-semibold text-slate-800">
                      {isCorrect ? 'Correct!' : `The answer is ${currentQ.targetCell.name}`}
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      <Lightbulb className="w-4 h-4 inline mr-1 text-amber-500" />
                      {currentQ.targetCell.funFact}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Button 
              onClick={nextQuestion} 
              className="w-full bg-slate-800 hover:bg-slate-700 gap-2"
            >
              {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}