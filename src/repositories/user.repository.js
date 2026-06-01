import db from "../config/database.js";

const findAll = () => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT id, name, email, created_at FROM users";
    db.all(sql, [], (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
};

export default { findAll };
