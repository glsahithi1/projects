import React from 'react';
import './QuizResults.css';

const QuizResults = () => {
  // Demo results
  const score = 8, total = 10;
  return (
    <div className="center">
      <div className="card" style={{maxWidth:520,width:'100%', padding:'2rem'}}>
        <h1 className="title" style={{textAlign:'center'}}>Your results</h1>
        <p className="subtitle" style={{textAlign:'center'}}>Great job!</p>
        <div className="row" style={{justifyContent:'center', gap:'1rem', margin:'1rem 0 1.4rem 0'}}>
          <div className="badge">Score: {score}/{total}</div>
          <div className="badge">Accuracy: {Math.round(score/total*100)}%</div>
        </div>
        <div className="row" style={{justifyContent:'center'}}>
          <a className="btn" href="/dashboard">Back to dashboard</a>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;