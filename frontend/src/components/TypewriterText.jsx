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
              className="fancy-cursor"
              style={{
                display: 'inline-block',
                width: '4px',
                height: '1em',
                marginLeft: '3px',
                animation: 'fancyBlink 1.5s ease-in-out infinite'
              }}
            />
          )}
          {/* مؤشر متحرك فاخر في نهاية آخر سطر بعد انتهاء الكتابة */}
          {lineIndex === lines.length - 1 && isCompleted && showCursor && (
            <span 
              className="fancy-cursor final-cursor"
              style={{
                display: 'inline-block',
                width: '4px',
                height: '1em',
                marginLeft: '3px',
                animation: 'fancyPulse 2s ease-in-out infinite'
              }}
            />
          )}
        </div>
      ))}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
          }
        `
      }} />
    </div>
  );
};

export default TypewriterText;