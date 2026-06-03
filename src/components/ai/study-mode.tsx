'use client';

import { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

interface Flashcard {
  front: string;
  back: string;
}

export function StudyMode({ cards }: { cards: Flashcard[] }) {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const next = () => { setIsFlipped(false); setIndex((i) => (i + 1) % cards.length); };
  const prev = () => { setIsFlipped(false); setIndex((i) => (i - 1 + cards.length) % cards.length); };

  return (
    <div className="flex flex-col items-center space-y-6 py-10">
      <div 
        className="relative w-full max-w-md h-64 cursor-pointer [perspective:1000px]"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
          {/* Front */}
          <Card className="absolute inset-0 flex items-center justify-center p-6 text-center text-xl font-medium [backface-visibility:hidden]">
            {cards[index].front}
          </Card>
          {/* Back */}
          <Card className="absolute inset-0 flex items-center justify-center p-6 text-center text-xl bg-blue-50 border-blue-200 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            {cards[index].back}
          </Card>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={prev}><ChevronLeft /></Button>
        <span className="text-sm font-medium">Card {index + 1} of {cards.length}</span>
        <Button variant="outline" size="icon" onClick={next}><ChevronRight /></Button>
        <Button variant="ghost" size="icon" onClick={() => setIsFlipped(!isFlipped)}><RotateCcw /></Button>
      </div>
    </div>
  );
}