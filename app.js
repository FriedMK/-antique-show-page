const express = require('express');
const path = require('path');
const fs = require('fs');
const methodOverride = require('method-override');
const db = require('./database/db');

const app = express();

// 自动创建图片上传目录
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// 路由
app.use('/', require('./routes/index'));
app.use('/admin', require('./routes/admin'));

// 错误处理
app.use((req, res) => res.status(404).render('error', { message: '内容失踪了...' }));

app.listen(3000, () => console.log('✅ 网站已启动: http://localhost:3000'));