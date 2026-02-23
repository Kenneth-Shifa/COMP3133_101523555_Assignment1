const express = require('express');
const multer = require('multer');
const cloudinary = require('../config/cloudinary');
const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, GIF, WebP allowed.'), false);
    }
  },
});

router.post('/upload-photo', upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    if (!cloudName) {
      return res.status(500).json({
        success: false,
        message: 'Cloudinary not configured. Set CLOUDINARY_CLOUD_NAME, API_KEY, API_SECRET.',
      });
    }
    const name = `employee_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const b64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    const result = await cloudinary.uploader.upload(b64, {
      folder: 'employee_photos',
      public_id: name,
      resource_type: 'image',
    });
    return res.json({ success: true, url: result.secure_url, public_id: result.public_id });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Upload failed' });
  }
});

module.exports = router;
