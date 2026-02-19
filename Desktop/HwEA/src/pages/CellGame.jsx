import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Gamepad2, Trophy, ChevronRight, Microscope } from 'lucide-react';
import CellCard from '@/components/cells/CellCard';
import CellDetailModal from '@/components/cells/CellDetailModal';
import QuizGame from '@/components/cells/QuizGame';
import { intestinalCells } from '@/components/cells/cellData';

export default function CellGame() {
  const [activeTab, setActiveTab] = useState('learn');
  const [selectedCell, setSelectedCell] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [lastScore, setLastScore] = useState(null);

  const handleCellClick = (cell) => {
    setSelectedCell(cell);
    setModalOpen(true);
  };

  const handleQuizComplete = (score) => {
    setLastScore(score);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-emerald-800 text-white">
        <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
              <Microscope className="w-4 h-4" />
              <span className="text-sm font-medium">Interactive Learning</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-3">
              Intestinal Epithelium Cells
            </h1>
            <p className="text-slate-300 max-w-lg mx-auto text-sm sm:text-base">
              Discover the specialized cells that line your gut and learn their unique shapes and functions
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid grid-cols-2 w-full max-w-md mx-auto bg-slate-100 p-1 rounded-xl">
            <TabsTrigger 
              value="learn" 
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm gap-2"
            >
              <BookOpen className="w-4 h-4" />
              Learn
            </TabsTrigger>
            <TabsTrigger 
              value="quiz"
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm gap-2"
            >
              <Gamepad2 className="w-4 h-4" />
              Quiz
            </TabsTrigger>
          </TabsList>

          {/* Learn Tab */}
          <TabsContent value="learn" className="space-y-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {/* Quick Start Card */}
              <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-100 mb-6">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <h3 className="font-semibold text-slate-800 mb-1">Ready to test your knowledge?</h3>
                      <p className="text-sm text-slate-600">
                        Identify cells by their shape and function
                      </p>
                    </div>
                    <Button 
                      onClick={() => setActiveTab('quiz')}
                      className="bg-emerald-600 hover:bg-emerald-700 gap-2 whitespace-nowrap"
                    >
                      Start Quiz
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Cell Grid */}
              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-4">
                  Explore the Cells
                </h2>
                <p className="text-sm text-slate-600 mb-5">
                  Tap on any cell to learn about its shape, location, and functions
                </p>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                  {intestinalCells.map((cell, index) => (
                    <motion.div
                      key={cell.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <CellCard 
                        cell={cell} 
                        onClick={handleCellClick}
                        showDetails={true}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Info Section */}
              <Card className="bg-slate-50 border-slate-200 mt-8">
                <CardContent className="p-5">
                  <h3 className="font-semibold text-slate-800 mb-3">About the Intestinal Epithelium</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    The intestinal epithelium is a single layer of cells lining the gut. It's one of the 
                    most rapidly renewing tissues in the body, completely replacing itself every 3-5 days. 
                    Each cell type has a specialized role in digestion, protection, immune function, or 
                    hormone secretion.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Quiz Tab */}
          <TabsContent value="quiz">
            <AnimatePresence mode="wait">
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {lastScore !== null && (
                  <div className="mb-4 flex items-center justify-center gap-2 text-sm text-slate-600">
                    <Trophy className="w-4 h-4 text-amber-500" />
                    Last score: {lastScore}/7
                  </div>
                )}
                <QuizGame 
                  onComplete={handleQuizComplete}
                  onBack={() => setActiveTab('learn')}
                />
              </motion.div>
            </AnimatePresence>
          </TabsContent>
        </Tabs>
      </div>

      {/* Cell Detail Modal */}
      <CellDetailModal 
        cell={selectedCell}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}