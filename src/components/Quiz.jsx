'use client';
import { useState, useEffect } from 'react';

export default function Quiz({ questions, moduleId }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [shuffledOptions, setShuffledOptions] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const item = questions[index];

  useEffect(() => {
    if (!item) return;
    const opts = item.options.map((text, idx) => ({
      text,
      isCorrect: idx === item.answer,
    }));
    setShuffledOptions([...opts].sort(() => Math.random() - 0.5));
    setAnswered(false);
    setSelectedIdx(null);
  }, [index, item]);

  function handleSelect(option, idx) {
    if (answered) return;
    setAnswered(true);
    setSelectedIdx(idx);
    if (option.isCorrect) {
      setScore((prev) => prev + 1);
    }
  }

  function handleNext() {
    if (index < questions.length - 1) {
      setIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
      if (typeof window !== 'undefined') {
        const finalScore = score + (selectedIdx !== null && shuffledOptions[selectedIdx]?.isCorrect ? 1 : 0);
        if (finalScore >= Math.ceil(questions.length * 0.6)) {
          try {
            localStorage.setItem('cyberwatt.complete.' + moduleId, 'true');
          } catch (e) {}
        }
      }
    }
  }

  function handleReset() {
    setIndex(0);
    setScore(0);
    setAnswered(false);
    setSelectedIdx(null);
    setIsCompleted(false);
  }

  if (isCompleted) {
    const passed = score >= Math.ceil(questions.length * 0.6);
    return (
      <div className="quiz">
        <h3>Final Score: {score}/{questions.length}</h3>
        <p>
          {passed
            ? 'Module marked as completed! Retake anytime to reinforce your knowledge.'
            : 'Score insufficient to mark as complete. Review the materials and try again.'}
        </p>
        <button type="button" className="button small" onClick={handleReset}>
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="quiz">
      <div className="quiz-progress">
        Question {index + 1} of {questions.length} • Score: {score}
      </div>
      <p className="quiz-question">{item.question}</p>
      <div className="quiz-options">
        {shuffledOptions.map((opt, idx) => {
          let btnClass = 'quiz-option';
          if (answered) {
            if (opt.isCorrect) btnClass += ' correct';
            else if (idx === selectedIdx) btnClass += ' wrong';
          }
          return (
            <button
              key={idx}
              type="button"
              className={btnClass}
              disabled={answered}
              onClick={() => handleSelect(opt, idx)}
            >
              {opt.text}
            </button>
          );
        })}
      </div>
      {answered && (
        <p className="quiz-feedback">
          {shuffledOptions[selectedIdx]?.isCorrect
            ? 'Correct! ' + item.explanation
            : 'Not quite. ' + item.explanation}
        </p>
      )}
      {answered && (
        <button type="button" className="button small" onClick={handleNext}>
          {index === questions.length - 1 ? 'View Results' : 'Next Question'}
        </button>
      )}
    </div>
  );
}
