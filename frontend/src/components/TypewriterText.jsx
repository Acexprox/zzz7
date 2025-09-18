import React, { useState, useEffect } from 'react';

const TypewriterText = ({ 
  lines = [], 
  speed = 80, 
  delay = 800, 
  showCursor = true,
  lineDelay = 300
}) => {
  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(-1);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (!lines || lines.length === 0) return;

    // إعادة تعيين الحالة
    setDisplayedLines(lines.map(() => ''));
    setCurrentLineIndex(-1);
    setCurrentCharIndex(0);
    setIsCompleted(false);

    const startTyping = setTimeout(() => {
      setCurrentLineIndex(0);
      
      let lineIndex = 0;
      let charIndex = 0;

      const typeCharacter = () => {
        if (lineIndex < lines.length) {
          const currentLine = lines[lineIndex];
          
          if (charIndex < currentLine.length) {
            // إضافة الحرف التالي
            setDisplayedLines(prev => {
              const newLines = [...prev];
              newLines[lineIndex] = currentLine.substring(0, charIndex + 1);
              return newLines;
            });
            charIndex++;
            setTimeout(typeCharacter, speed);
          } else {
            // انتهى السطر، انتقل للتالي
            lineIndex++;
            charIndex = 0;
            setCurrentLineIndex(lineIndex);
            
            if (lineIndex < lines.length) {
              setTimeout(typeCharacter, lineDelay);
            } else {
              setIsCompleted(true);
            }
          }
        }
      };

      typeCharacter();
    }, delay);

    return () => clearTimeout(startTyping);
  }, [lines, speed, delay, lineDelay]);

  return (
    <div style={{ direction: 'rtl', textAlign: 'center', width: '100%' }}>
      {lines.map((_, lineIndex) => (
        <div key={lineIndex} style={{ minHeight: '1.2em' }}>
          {displayedLines[lineIndex]}
          {/* مؤشر أثناء الكتابة */}
          {lineIndex === currentLineIndex && !isCompleted && showCursor && (
            <span 
              className="professional-cursor"
              style={{
                display: 'inline-block',
                width: '3px',
                height: '1.1em',
                marginLeft: '4px',
                animation: 'professionalBlink 1.2s ease-in-out infinite'
              }}
            />
          )}
          {/* مؤشر متحرك احترافي في نهاية آخر سطر بعد انتهاء الكتابة */}
          {lineIndex === lines.length - 1 && isCompleted && showCursor && (
            <span 
              className="professional-cursor final-professional"
              style={{
                display: 'inline-block',
                width: '3px',
                height: '1.1em',
                marginLeft: '4px',
                animation: 'professionalPulse 1.8s ease-in-out infinite'
              }}
            />
          )}
        </div>
      ))}
      <style dangerouslySetInnerHTML={{
        __html: `
          .fancy-cursor {
            background: linear-gradient(45deg, 
              #FFD700 0%, 
              #FFA500 25%, 
              #FF6347 50%, 
              #FF1493 75%, 
              #9932CC 100%);
            border-radius: 2px;
            position: relative;
            box-shadow: 
              0 0 10px rgba(255, 215, 0, 0.8),
              0 0 20px rgba(255, 165, 0, 0.6),
              0 0 30px rgba(255, 99, 71, 0.4);
          }
          
          .fancy-cursor::before {
            content: '';
            position: absolute;
            top: -2px;
            left: -1px;
            right: -1px;
            bottom: -2px;
            background: linear-gradient(45deg, 
              #FFD700, #FFA500, #FF6347, #FF1493, #9932CC);
            border-radius: 3px;
            z-index: -1;
            opacity: 0.3;
            filter: blur(3px);
          }
          
          .final-cursor {
            transform-origin: center;
          }
          
          @keyframes fancyBlink {
            0%, 50% { 
              opacity: 1; 
              transform: scaleY(1);
              box-shadow: 
                0 0 10px rgba(255, 215, 0, 0.8),
                0 0 20px rgba(255, 165, 0, 0.6),
                0 0 30px rgba(255, 99, 71, 0.4);
            }
            51%, 100% { 
              opacity: 0.3; 
              transform: scaleY(0.8);
              box-shadow: 
                0 0 5px rgba(255, 215, 0, 0.4),
                0 0 10px rgba(255, 165, 0, 0.3),
                0 0 15px rgba(255, 99, 71, 0.2);
            }
          }
          
          @keyframes fancyPulse {
            0%, 100% { 
              opacity: 1; 
              transform: scaleY(1) scaleX(1);
              box-shadow: 
                0 0 15px rgba(255, 215, 0, 1),
                0 0 30px rgba(255, 165, 0, 0.8),
                0 0 45px rgba(255, 99, 71, 0.6),
                0 0 60px rgba(255, 20, 147, 0.4);
            }
            25% { 
              opacity: 0.8; 
              transform: scaleY(1.2) scaleX(1.5);
              box-shadow: 
                0 0 20px rgba(255, 215, 0, 0.9),
                0 0 40px rgba(255, 165, 0, 0.7),
                0 0 60px rgba(255, 99, 71, 0.5),
                0 0 80px rgba(255, 20, 147, 0.3);
            }
            50% { 
              opacity: 0.9; 
              transform: scaleY(0.8) scaleX(1.2);
              box-shadow: 
                0 0 25px rgba(255, 215, 0, 0.95),
                0 0 50px rgba(255, 165, 0, 0.75),
                0 0 75px rgba(255, 99, 71, 0.55),
                0 0 100px rgba(255, 20, 147, 0.35);
            }
            75% { 
              opacity: 0.7; 
              transform: scaleY(1.1) scaleX(0.8);
              box-shadow: 
                0 0 18px rgba(255, 215, 0, 0.85),
                0 0 35px rgba(255, 165, 0, 0.65),
                0 0 55px rgba(255, 99, 71, 0.45),
                0 0 75px rgba(255, 20, 147, 0.25);
            }
          }
        `
      }} />
    </div>
  );
};

export default TypewriterText;