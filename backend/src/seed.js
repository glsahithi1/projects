import Database from "better-sqlite3";
import fs from "fs";

const DB_FILE = process.env.DB_FILE || "./data/quizapp.db";
const dbdir = './data';
if (!fs.existsSync(dbdir)) fs.mkdirSync(dbdir);

const db = new Database(DB_FILE);

db.exec(`
CREATE TABLE IF NOT EXISTS quizzes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE,
  title TEXT,
  data TEXT
);
`);

const sample = {
  title: "JS Basics",
  description: "Sample JS quiz",
  questions: [
    { id: 1, text: "What does DOM stand for?", choices: ["Document Object Model","Dynamic Object Mode","Document Oriented Map"], correct: 0 },
    { id: 2, text: "Which array method adds an item to the end?", choices: ["push()", "pop()", "shift()", "unshift()"], correct: 0 }
  ]
};

const slug = "js-basics";
const title = sample.title;

const existing = db.prepare("SELECT id FROM quizzes WHERE slug = ?").get(slug);
if (existing) {
  db.prepare("UPDATE quizzes SET title=?, data=? WHERE slug=?").run(title, JSON.stringify(sample), slug);
  console.log("Updated sample quiz");
} else {
  db.prepare("INSERT INTO quizzes (slug, title, data) VALUES (?, ?, ?)").run(slug, title, JSON.stringify(sample));
  console.log("Inserted sample quiz");
}
console.log("DB file:", DB_FILE);
db.close();
