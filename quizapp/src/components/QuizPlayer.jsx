import React, { useState } from 'react';
import './QuizPlayer.css';

const sampleQuiz = {
  title: 'JS Basics',
  questions: [
    { id: 1, text: 'What does DOM stand for?', choices: ['Document Object Model', 'Data Object Manager', 'Dynamic Object Mode', 'Document Oriented Map'], correct: 0 },
    { id: 2, text: 'Which array method adds an item to the end?', choices: ['push()', 'pop()', 'shift()', 'unshift()'], correct: 0 },
  ]
};

const QuizPlayer = () => {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const q = sampleQuiz.questions[index];
  const progress = Math.round(((index) / sampleQuiz.questions.length) * 100);

  const choose = (i) => setAnswers({...answers, [q.id]: i});
  const next = () => setIndex(Math.min(index+1, sampleQuiz.questions.length-1));
  const prev = () => setIndex(Math.max(index-1, 0));

  return (
    <div className="container stack">
      <header className="card">
        <div className="space-between">
          <div>
            <h1 className="title" style={{marginBottom:'.2rem'}}>{sampleQuiz.title}</h1>
            <p className="subtitle">Question {index+1} of {sampleQuiz.questions.length}</p>
          </div>
          <div className="badge">{progress}% complete</div>
        </div>
      </header>

      <section className="card stack">
        <h3 style={{margin:'0 0 .4rem 0'}}>{q.text}</h3>
        <div className="stack">
          {q.choices.map((c, i) => (
            <label key={i} className={`choice ${answers[q.id]===i ? 'active' : ''}`}>
              <input type="radio" name={`q-${q.id}`} checked={answers[q.id]===i} onChange={()=>choose(i)} />
              <span>{c}</span>
            </label>
          ))}
        </div>
        <div className="row" style={{justifyContent:'space-between'}}>
          <button className="btn ghost" onClick={prev} disabled={index===0}>Back</button>
          <button className="btn" onClick={next} disabled={index===sampleQuiz.questions.length-1}>Next</button>
        </div>
      </section>
    </div>
  );
};

export default QuizPlayer;