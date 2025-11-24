import React, { useState, useEffect } from 'react';

const Timer: React.FC = () => {
  const [duration, setDuration] = useState(15); // minutes
  const [timeLeft, setTimeLeft] = useState(15 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let interval: number | undefined;

    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      setIsFinished(true);
      // Optional: Play a bell sound here
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => {
    if (isFinished) {
      resetTimer();
    } else {
      setIsActive(!isActive);
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsFinished(false);
    setTimeLeft(duration * 60);
  };

  const handleDurationChange = (newDuration: number) => {
    setDuration(newDuration);
    setTimeLeft(newDuration * 60);
    setIsActive(false);
    setIsFinished(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 space-y-12 bg-zen-100">
      <div className="text-center">
        <h2 className="font-serif text-3xl text-zen-800 mb-2">坐禅</h2>
        <p className="text-zen-600">专注于呼吸</p>
      </div>

      <div className="relative">
        {/* Circular Progress Indicator Background */}
        <div className="w-64 h-64 rounded-full border-8 border-zen-200 flex items-center justify-center bg-white shadow-inner">
           <div className="text-5xl font-serif text-zen-800 tracking-widest">
             {isFinished ? "圆满" : formatTime(timeLeft)}
           </div>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        {!isActive && !isFinished && (
           <div className="flex space-x-2">
             {[5, 15, 30].map(m => (
               <button
                 key={m}
                 onClick={() => handleDurationChange(m)}
                 className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                   duration === m ? 'bg-zen-400 text-white' : 'bg-zen-200 text-zen-700 hover:bg-zen-300'
                 }`}
               >
                 {m}分钟
               </button>
             ))}
           </div>
        )}
      </div>

      <div className="flex space-x-4">
        <button
          onClick={toggleTimer}
          className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl shadow-lg transition-transform hover:scale-105 ${
            isActive ? 'bg-zen-300 text-zen-800' : 'bg-zen-600 text-white'
          }`}
        >
          {isActive ? '⏸' : (isFinished ? '↺' : '▶')}
        </button>
        
        {(isActive || isFinished || timeLeft !== duration * 60) && (
          <button
            onClick={resetTimer}
            className="w-20 h-20 rounded-full flex items-center justify-center text-2xl bg-white text-zen-600 border border-zen-300 shadow-md hover:bg-zen-50"
          >
            ⏹
          </button>
        )}
      </div>
    </div>
  );
};

export default Timer;