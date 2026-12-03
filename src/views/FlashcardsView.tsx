import { useState } from 'react';
import { flashcardsList } from '../data/examData';

export function FlashcardsView() {
  const [index, setIndex] = useState(0);
  const [showBack, setShowBack] = useState(false);

  const card = flashcardsList[index];

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Flashcards & Memorization</h1>
      
      <div 
        className="bg-white p-8 rounded-lg shadow-lg border min-h-[300px] flex flex-col justify-center items-center cursor-pointer mb-6"
        onClick={() => setShowBack(!showBack)}
      >
        <span className="text-xs font-bold text-gray-400 mb-4 uppercase">{card.category}</span>
        {showBack ? (
          <pre className="text-lg font-mono text-gray-800 text-center whitespace-pre-line">{card.back}</pre>
        ) : (
          <p className="text-2xl text-gray-900 text-center font-medium">{card.front}</p>
        )}
        <p className="text-sm text-gray-400 mt-6">(Click to flip)</p>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => {
            setShowBack(false);
            setIndex((index - 1 + flashcardsList.length) % flashcardsList.length);
          }}
          className="bg-gray-200 text-gray-700 px-6 py-2 rounded font-semibold hover:bg-gray-300"
        >
          Previous
        </button>
        <button
          onClick={() => {
            setShowBack(false);
            setIndex((index + 1) % flashcardsList.length);
          }}
          className="bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-700"
        >
          Next
        </button>
      </div>
    </div>
  );
}
