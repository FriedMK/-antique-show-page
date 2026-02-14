const router = require('express').Router();
const db = require('../database/db');

router.get('/', async (req, res) => {
  const antiques = await db.getAll();
  res.render('index', { antiques, title: '古董画廊' });
});

router.get('/antique/:id', async (req, res) => {
  const antique = await db.getById(req.params.id);
  if (!antique) return res.redirect('/');
  res.render('detail', { antique, title: antique.name });
});

module.exports = router;