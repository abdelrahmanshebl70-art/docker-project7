const express = require('express');
const mongoose = require('mongoose');
const redis = require('redis');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 4000;


mongoose.connect(process.env.MONGO_URI || 'mongodb://mongo_db:27017/prod_db')
  .then(() => console.log(' Connected to Isolated MongoDB'))
  .catch(err => console.error('MongoDB error:', err));

  //علشان نتصل بي ريدس
const redisClient = redis.createClient({ url: process.env.REDIS_URL || 'redis://redis_cache:6379' });
redisClient.connect().then(() => console.log('⚡ Connected to Redis Cache'));


const UPLOAD_DIR = '/app/media';
const storage = multer.diskStorage({
  destination: (req, file, cb) => { cb(null, UPLOAD_DIR); },
  filename: (req, file, cb) => { cb(null, Date.now() + path.extname(file.originalname)); }
});
const upload = multer({ storage: storage });

// Endpoint لرفع الصور
app.post('/upload', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).send('No file uploaded.');
  
  //data base حفظ مسار الصورة في ت
  res.status(200).json({
    message: 'File uploaded successfully to secured partition!',
    filename: req.file.filename,
    path: req.file.path
  });
});

app.get('/', (req, res) => { res.send('Hello from Secured Node.js API'); });

app.listen(PORT, () => console.log(`🚀 API Running on port ${PORT}`));