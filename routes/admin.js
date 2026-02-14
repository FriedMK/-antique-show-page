const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../database/db');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

router.get('/', async (req, res) => {
  const antiques = await db.getAll();
  res.render('admin/index', { antiques, title: '管理后台' });
});

router.get('/new', (req, res) => res.render('admin/form', { antique: null, title: '添加古董' }));

router.post('/', upload.single('image'), async (req, res) => {
  const image_path = req.file ? `/uploads/${req.file.filename}` : '';
  await db.create({ ...req.body, image_path });
  res.redirect('/admin');
});

router.get('/edit/:id', async (req, res) => {
  const antique = await db.getById(req.params.id);
  res.render('admin/form', { antique, title: '编辑古董' });
});

router.put('/:id', upload.single('image'), async (req, res) => {
  const old = await db.getById(req.params.id);
  let image_path = old.image_path;
  if (req.file) {
    if (image_path && fs.existsSync('.' + image_path)) fs.unlinkSync('.' + image_path);
    image_path = `/uploads/${req.file.filename}`;
  }
  await db.update(req.params.id, { ...req.body, image_path });
  res.redirect('/admin');
});

router.delete('/:id', async (req, res) => {
  const antique = await db.getById(req.params.id);
  if (antique.image_path && fs.existsSync('.' + antique.image_path)) fs.unlinkSync('.' + antique.image_path);
  await db.delete(req.params.id);
  res.redirect('/admin');
});

module.exports = router;