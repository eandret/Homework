import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { MapPin, Shapes, Sparkles, Lightbulb } from 'lucide-react';
import CellShape from './CellShape';

export default function CellDetailModal({ cell, open, onClose }) {
  if (!cell) return null;
  
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
            {cell.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-5">
          {/* Cell Shape */}
          <div className="flex justify-center">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-32 h-36 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-3"
            >
              <CellShape type={cell.shapeType} color={cell.color} />
            </motion.div>
          </div>
          
          {/* Location */}
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <MapPin className="w-4 h-4 text-slate-400" />
            <span>{cell.location}</span>
          </div>
          
          {/* Shape Description */}
          <div className="bg-slate-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shapes className="w-4 h-4 text-slate-500" />
              <span className="font-medium text-slate-700 text-sm">Shape</span>
            </div>
            <p className="text-slate-600 text-sm">{cell.shape}</p>
          </div>
          
          {/* Functions */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="font-medium text-slate-700">Key Functions</span>
            </div>
            <ul className="space-y-2">
              {cell.functions.map((func, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-2"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                  <span className="text-sm text-slate-600">{func}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          
          {/* Fun Fact */}
          <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <span className="font-medium text-amber-800 text-sm">Fun Fact</span>
            </div>
            <p className="text-amber-700 text-sm">{cell.funFact}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}