import React from 'react';
import './Leaderboard.css';

const Leaderboard = () => {
  const rows = [
    { name:'Alice', score:95, time:'01:23' },
    { name:'Bob', score:88, time:'01:55' },
    { name:'Cara', score:82, time:'02:10' },
  ];
  return (
    <div className="container stack">
      <header className="card">
        <h1 className="title" style={{marginBottom:'.2rem'}}>Leaderboard</h1>
        <p className="subtitle">Top performers across public quizzes</p>
      </header>
      <section className="card">
        <table className="table">
          <thead><tr><th>Player</th><th>Score</th><th>Time</th></tr></thead>
          <tbody>
            {rows.map((r,i)=>(
              <tr key={i}><td>{r.name}</td><td>{r.score}</td><td>{r.time}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default Leaderboard;