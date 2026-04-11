const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const UPLOAD_BASE = path.join(__dirname, '../../uploads');

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let subfolder = 'misc';

    const routePath = req.baseUrl || '';
    if (routePath.includes('product')) {
      subfolder = 'products';
    } else if (routePath.includes('categor')) {
      subfolder = 'categories';
    } else if (routePath.includes('blog') || routePath.includes('Blog')) {
      subfolder = 'blogs';
    } else if (routePath.includes('setting')) {
      subfolder = 'logos';
    } else if (routePath.includes('media')) {
      const mediaType = req.body.type || 'misc';
      if (mediaType === 'banner') subfolder = 'banners';
      else if (mediaType === 'logo') subfolder = 'logos';
      else subfolder = 'misc';
    }

    const dest = path.join(UPLOAD_BASE, subfolder);
    ensureDir(dest);
    req.uploadSubfolder = subfolder;
    cb(null, dest);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueName = `${uuidv4()}${ext}`;
    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    const err = new Error('Only JPEG, JPG, PNG, and WebP images are allowed');
    err.code = 'INVALID_FILE_TYPE';
    cb(err, false);
  }
};

const MAX_SIZE = parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024; // 5MB

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_SIZE,
    files: 5
  }
});

const uploadSingle = (fieldName = 'image') => upload.single(fieldName);
const uploadMultiple = (fieldName = 'images', maxCount = 5) => upload.array(fieldName, maxCount);

module.exports = { uploadSingle, uploadMultiple };
