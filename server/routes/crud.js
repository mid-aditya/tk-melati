const express = require('express');
const pool = require('../config/database');

/**
 * Creates a standard CRUD router for a given MySQL table.
 * Expects table to have an `id` INT AUTO_INCREMENT PRIMARY KEY.
 */
function createCrudRouter(table, allowedFields) {
  const router = express.Router();

  // GET / — list all
  router.get('/', async (req, res) => {
    try {
      const [rows] = await pool.query(`SELECT * FROM \`${table}\` ORDER BY id DESC`);
      res.json({ data: rows });
    } catch (err) {
      console.error(`Error fetching ${table}:`, err);
      res.status(500).json({ error: err.message });
    }
  });

  // GET /:id — single item
  router.get('/:id', async (req, res) => {
    try {
      const [rows] = await pool.query(`SELECT * FROM \`${table}\` WHERE id = ?`, [req.params.id]);
      if (!rows.length) return res.status(404).json({ error: 'Not found' });
      res.json({ data: rows[0] });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // POST / — create
  router.post('/', async (req, res) => {
    try {
      const data = {};
      for (const field of allowedFields) {
        if (req.body[field] !== undefined) data[field] = req.body[field];
      }
      // Handle JSON fields
      for (const key of Object.keys(data)) {
        if (Array.isArray(data[key]) || typeof data[key] === 'object') {
          data[key] = JSON.stringify(data[key]);
        }
      }
      const [result] = await pool.query(`INSERT INTO \`${table}\` SET ?`, [data]);
      res.status(201).json({ id: result.insertId, ...data });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // PUT /:id — update
  router.put('/:id', async (req, res) => {
    try {
      const data = {};
      for (const field of allowedFields) {
        if (req.body[field] !== undefined) data[field] = req.body[field];
      }
      for (const key of Object.keys(data)) {
        if (Array.isArray(data[key]) || typeof data[key] === 'object') {
          data[key] = JSON.stringify(data[key]);
        }
      }
      await pool.query(`UPDATE \`${table}\` SET ? WHERE id = ?`, [data, req.params.id]);
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // DELETE /:id
  router.delete('/:id', async (req, res) => {
    try {
      await pool.query(`DELETE FROM \`${table}\` WHERE id = ?`, [req.params.id]);
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}

module.exports = createCrudRouter;