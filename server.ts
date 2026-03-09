import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import Database from "better-sqlite3";
import fs from "fs";

const app = express();
const PORT = 3000;

// Database setup
const db = new Database("bismahsoft.db");

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    type TEXT NOT NULL,
    content TEXT NOT NULL,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    content TEXT NOT NULL,
    rating INTEGER DEFAULT 5,
    avatar TEXT,
    is_approved INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    idea TEXT NOT NULL,
    email TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

app.use(express.json({ limit: '50mb' }));

// API Routes
app.get("/api/projects", (req, res) => {
  const projects = db.prepare("SELECT * FROM projects ORDER BY created_at DESC").all();
  res.json(projects);
});

app.post("/api/projects", (req, res) => {
  const { title, category, type, content, description, password } = req.body;
  if (password !== process.env.ADMIN_PASSWORD) return res.status(401).json({ error: "Unauthorized" });
  const stmt = db.prepare("INSERT INTO projects (title, category, type, content, description) VALUES (?, ?, ?, ?, ?)");
  const info = stmt.run(title, category, type, content, description);
  res.json({ id: info.lastInsertRowid });
});

app.delete("/api/projects/:id", (req, res) => {
  const { password } = req.body;
  if (password !== process.env.ADMIN_PASSWORD) return res.status(401).json({ error: "Unauthorized" });
  db.prepare("DELETE FROM projects WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

// Testimonials API
app.get("/api/testimonials", (req, res) => {
  const testimonials = db.prepare("SELECT * FROM testimonials WHERE is_approved = 1 ORDER BY created_at DESC").all();
  res.json(testimonials);
});

app.post("/api/testimonials", (req, res) => {
  const { name, role, content, rating, avatar } = req.body;
  const stmt = db.prepare("INSERT INTO testimonials (name, role, content, rating, avatar) VALUES (?, ?, ?, ?, ?)");
  const info = stmt.run(name, role, content, rating || 5, avatar || `https://i.pravatar.cc/150?u=${name}`);
  res.json({ id: info.lastInsertRowid });
});

app.delete("/api/testimonials/:id", (req, res) => {
  const { password } = req.body;
  if (password !== process.env.ADMIN_PASSWORD) return res.status(401).json({ error: "Unauthorized" });
  db.prepare("DELETE FROM testimonials WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

app.post("/api/feedback", (req, res) => {
  const { idea, email } = req.body;
  const stmt = db.prepare("INSERT INTO feedback (idea, email) VALUES (?, ?)");
  stmt.run(idea, email);
  res.json({ success: true });
});

app.get("/api/feedback", (req, res) => {
  const { password } = req.query;
  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const feedback = db.prepare("SELECT * FROM feedback ORDER BY created_at DESC").all();
  res.json(feedback);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
