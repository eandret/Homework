import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import CellShape from './CellShape';

export default function CellCard({ cell, onClick, selected, disabled, showDetails = true }) {
  return (
    <motion.div
      whileHover={!disabled ? { scale: 1.03, y: -4 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
    >
      <Card 
        className={`
          cursor-pointer transition-all duration-300 overflow-hidden
          ${selected ? 'ring-2 ring-emerald-500 bg-emerald-50' : 'hover:shadow-lg'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        onClick={() => !disabled && onClick?.(cell)}
      >
        <CardContent className="p-4">
          <div className="flex flex-col items-center">
            <div className="w-24 h-28 mb-3">
              <CellShape type={cell.shapeType} color={cell.color} />
            </div>
            
            {showDetails && (
              <>
                <h3 className="font-semibold text-slate-800 text-center text-sm mb-2">
                  {cell.name}
                </h3>
                <p className="text-xs text-slate-500 text-center line-clamp-2">
                  {cell.location}
                </p>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}