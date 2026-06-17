/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { DEFAULTSCENES } from './data';
import { Scene } from './types';
import MotionCanvas from './components/MotionCanvas';

export default function App() {
  const [scenes] = useState<Scene[]>(DEFAULTSCENES);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  // Keyboard navigation listener (L/R arrows) - optimized for RTL
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        // Left arrow goes forward in RTL standard
        handleNext();
      } else if (e.key === 'ArrowRight') {
        // Right arrow goes backward in RTL standard
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < scenes.length - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleJumpToScene = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const currentScene = scenes[currentIndex];

  return (
    <div className="min-h-screen bg-[#020308] text-slate-100 flex flex-col justify-center items-center overflow-x-hidden p-0 sm:p-4 md:p-8 font-sans select-none relative" dir="rtl">
      
      {/* Decorative premium radial abstract meshes */}
      <div className="absolute top-0 inset-x-0 h-full bg-[radial-gradient(circle_at_center,rgba(15,17,46,0.15),transparent_70%)] pointer-events-none" />
      <div className="absolute top-[-25%] left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-indigo-500/5 rounded-full blur-[180px] pointer-events-none animate-pulse duration-[8000ms]" />

      {/* Primary Display Area */}
      <main className="w-full max-w-6xl z-10 flex items-center justify-center">
        <div className="w-full">
          <MotionCanvas
            currentScene={currentScene}
            currentIndex={currentIndex}
            totalScenes={scenes.length}
            direction={direction}
            onPrevScene={handlePrev}
            onNextScene={handleNext}
            onJumpToScene={handleJumpToScene}
            isFirst={currentIndex === 0}
            isLast={currentIndex === scenes.length - 1}
          />
        </div>
      </main>

    </div>
  );
}

