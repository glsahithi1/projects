import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const DB_FILE = process.env.DB_FILE || "/data/quizapp.db";
const PORT = process.env.PORT || 4000;

if (!fs.existsSync(path.dirname(DB_FILE))) {
  try { fs.mkdirSync(path.dirname(DB_FILE), { recursive: true }); } catch(e){ }
}

const db = new Database(DB_FILE);

// Initialize tables if not present
db.exec(`
CREATE TABLE IF NOT EXISTS quizzes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE,
  title TEXT,
  data TEXT
);

CREATE TABLE IF NOT EXISTS results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  quiz_id INTEGER,
  name TEXT,
  score INTEGER,
  max_score INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (quiz_id) REFERENCES quizzes(id)
);
`);

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Helpers
const getQuizBySlug = (slug) => {
  const row = db.prepare("SELECT * FROM quizzes WHERE slug = ?").get(slug);
  return row ? JSON.parse(row.data) : null;
};

app.get("/api/health", (req,res) => res.json({ok:true}));

// List quizzes (id + title + slug)
app.get("/api/quizzes", (req,res) => {
  const rows = db.prepare("SELECT id, slug, title FROM quizzes").all();
  res.json(rows);
});

// Get quiz by slug
app.get("/api/quizzes/:slug", (req,res) => {
  const quiz = getQuizBySlug(req.params.slug);
  if (!quiz) return res.status(404).json({error:"Quiz not found"});
  res.json(quiz);
});

// Submit result
app.post("/api/quizzes/:slug/results", (req,res) => {
  const { name, score, max_score } = req.body;
  if (!name || typeof score !== "number" || typeof max_score !== "number") {
    return res.status(400).json({ error: "Missing or invalid payload" });
  }
  const quizRow = db.prepare("SELECT id FROM quizzes WHERE slug = ?").get(req.params.slug);
  if (!quizRow) return res.status(404).json({ error: "Quiz not found" });

  const stmt = db.prepare("INSERT INTO results (quiz_id, name, score, max_score) VALUES (?, ?, ?, ?)");
  const info = stmt.run(quizRow.id, name, score, max_score);
  res.json({ id: info.lastInsertRowid, name, score, max_score });
});

// Get leaderboard for a quiz
app.get("/api/quizzes/:slug/leaderboard", (req,res) => {
  const quizRow = db.prepare("SELECT id FROM quizzes WHERE slug = ?").get(req.params.slug);
  if (!quizRow) return res.status(404).json({ error: "Quiz not found" });
  const rows = db.prepare(`
    SELECT name, score, max_score, created_at
    FROM results
    WHERE quiz_id = ?
    ORDER BY score DESC, created_at ASC
    LIMIT 50
  `).all(quizRow.id);
  res.json(rows);
});

// Admin: seed endpoint (optional, protected later)
app.post("/api/admin/seed-quiz", (req,res) => {
  // expects { slug, title, data } where data is a JSON quiz object
  const { slug, title, data } = req.body;
  if (!slug || !title || !data) return res.status(400).json({ error: "Missing fields" });
  const existing = db.prepare("SELECT id FROM quizzes WHERE slug = ?").get(slug);
  if (existing) {
    db.prepare("UPDATE quizzes SET title=?, data=? WHERE slug=?").run(title, JSON.stringify(data), slug);
    return res.json({ updated: true });
  } else {
    db.prepare("INSERT INTO quizzes (slug, title, data) VALUES (?, ?, ?)").run(slug, title, JSON.stringify(data));
    return res.json({ created: true });
  }
});

app.listen(PORT, () => console.log(`Backend listening on ${PORT}, DB=${DB_FILE}`));
