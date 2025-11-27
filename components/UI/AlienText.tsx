import React, { useState, useEffect } from 'react';

interface AlienTextProps {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
}

const ALIEN_CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789∆∇∑∏';

const AlienText: React.FC<AlienTextProps> = ({ text, className = '', speed = 30, delay = 0 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isScrambling, setIsScrambling] = useState(true);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    let intervalId: ReturnType<typeof setInterval>;
    
    setDisplayedText('');
    setIsScrambling(true);

    timeoutId = setTimeout(() => {
      let iteration = 0;
      intervalId = setInterval(() => {
        setDisplayedText(prev => {
          return text
            .split('')
            .map((char, index) => {
              if (index < iteration) {
                return text[index];
              }
              return ALIEN_CHARS[Math.floor(Math.random() * ALIEN_CHARS.length)];
            })
            .join('');
        });

        if (iteration >= text.length) {
          clearInterval(intervalId);
          setIsScrambling(false);
        }

        iteration += 1 / 3; // Slower reveal
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, delay]);

  return <span className={`${className} ${isScrambling ? 'text-cyan-200' : ''}`}>{displayedText}</span>;
};

export default AlienText;