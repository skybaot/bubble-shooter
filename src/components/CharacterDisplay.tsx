import React from 'react';

interface Props {
  text: string;
  input: string;
  currentPosition: number;
}

export function CharacterDisplay({ text, input, currentPosition }: Props) {
  return (
    <div className="font-mono text-lg leading-relaxed break-all">
      {[...text].map((char, index) => {
        let className = 'px-0.5 rounded-sm ';
        
        if (index < input.length) {
          className += input[index] === char
            ? 'bg-green-500/20 text-green-400 '
            : 'bg-red-500/20 text-red-400 ';
        } else if (index === currentPosition) {
          className += 'bg-blue-500/20 text-blue-400 animate-pulse ';
        } else {
          className += 'text-gray-400 ';
        }

        if (char === '\n') {
          return (
            <React.Fragment key={index}>
              <span className={className}>↵</span>
              <br />
            </React.Fragment>
          );
        }

        if (char === ' ') {
          return <span key={index} className={className}>·</span>;
        }

        if (char === '\t') {
          return <span key={index} className={className}>→</span>;
        }

        return (
          <span key={index} className={className}>
            {char}
          </span>
        );
      })}
    </div>
  );
}