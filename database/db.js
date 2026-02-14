const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// 数据库文件路径
const dbPath = path.join(__dirname, 'antiques.db');
const db = new sqlite3.Database(dbPath);

// 初始化表结构
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS antiques (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    era TEXT,
    image_path TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

const dbFunctions = {
  getAll: () => new Promise((res, rej) => {
    db.all("SELECT * FROM antiques ORDER BY id DESC", (err, rows) => err ? rej(err) : res(rows));
  }),
  getById: (id) => new Promise((res, rej) => {
    db.get("SELECT * FROM antiques WHERE id = ?", [id], (err, row) => err ? rej(err) : res(row));
  }),
  create: (data) => new Promise((res, rej) => {
    const sql = `INSERT INTO antiques (name, description, era, image_path) VALUES (?, ?, ?, ?)`;
    db.run(sql, [data.name, data.description, data.era, data.image_path], function(err) {
      err ? rej(err) : res(this.lastID);
    });
  }),
  update: (id, data) => new Promise((res, rej) => {
    const sql = `UPDATE antiques SET name=?, description=?, era=?, image_path=? WHERE id=?`;
    db.run(sql, [data.name, data.description, data.era, data.image_path, id], err => err ? rej(err) : res());
  }),
  delete: (id) => new Promise((res, rej) => {
    db.run("DELETE FROM antiques WHERE id = ?", [id], err => err ? rej(err) : res());
  })
};

module.exports = dbFunctions;