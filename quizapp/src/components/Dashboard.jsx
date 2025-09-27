import React from 'react';
import './Dashboard.css';
import { Link } from 'react-router-dom';

const Stat = ({label, value, hint}) => (
  <div className="card stat">
    <div className="space-between">
      <div>
        <div className="label">{label}</div>
        <div className="stat-value">{value}</div>
      </div>
      <span className="badge">{hint}</span>
    </div>
  </div>
);

const Dashboard = ({ userEmail }) => {
  return (
    <div className="container grid dashboard-grid">
      <header className="card hero">
        <div className="hero-inner">
          <div>
            <h1 className="title">Hello{userEmail ? `, ${userEmail}` : ''} 👋</h1>
            <p className="subtitle">Build, share and play quizzes with a sleek, modern interface.</p>
          </div>
          <div className="row hero-actions">
            <Link to="/create-quiz" className="btn">Create quiz</Link>
            <Link to="/leaderboard" className="btn secondary">View leaderboard</Link>
          </div>
        </div>
      </header>

      <section className="grid grid-3">
        <Stat label="Quizzes" value="12" hint="Total" />
        <Stat label="Plays" value="347" hint="This month" />
        <Stat label="Avg. Score" value="78%" hint="Across plays" />
      </section>

      <section className="card">
        <div className="space-between" style={{marginBottom:'.8rem'}}>
          <h3 style={{margin:0}}>Your recent quizzes</h3>
          <Link to="/create-quiz" className="btn ghost">New quiz</Link>
        </div>
        <table className="table">
          <thead>
            <tr><th>Title</th><th>Questions</th><th>Updated</th><th></th></tr>
          </thead>
          <tbody>
            {[
              {id:1,title:'JS Basics', qs:10, date:'2 days ago'},
              {id:2,title:'World Capitals', qs:12, date:'5 days ago'},
              {id:3,title:'React Patterns', qs:8, date:'1 week ago'}
            ].map(row => (
              <tr key={row.id}>
                <td>{row.title}</td>
                <td>{row.qs}</td>
                <td>{row.date}</td>
                <td style={{textAlign:'right'}}>
                  <Link className="btn ghost" to={`/take-quiz/${row.id}`}>Play</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default Dashboard;