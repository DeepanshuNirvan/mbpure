const fs = require('fs');
const path = require('path');
const { Media } = require('../../models');

const uploadMedia = async ({ file, type, altText, req }) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  const relativePath = file.path.replace(/\\/g, '/').split('uploads/')[1];
  const url = `${baseUrl}/uploads/${relativePath}`;

  const media = await Media.create({
    filename: file.filename,
    originalName: file.originalname,
    mimeType: file.mimetype,
    size: file.size,
    url,
    type: type || 'image',
    altText: altText || null
  });

  return media;
};

const getMedia = async ({ page = 1, limit = 20, type } = {}) => {
  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
  const offset = (pageNum - 1) * limitNum;

  const where = {};
  if (type) where.type = type;

  const { count, rows } = await Media.findAndCountAll({
    where,
    order: [['createdAt', 'DESC']],
    limit: limitNum,
    offset
  });

  return {
    media: rows,
    pagination: {
      total: count,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(count / limitNum)
    }
  };
};

const deleteMedia = async (id) => {
  const media = await Media.findByPk(id);
  if (!media) {
    throw Object.assign(new Error('Media not found'), { status: 404 });
  }

  // Try to delete file from disk
  try {
    const uploadBase = path.join(__dirname, '../../../uploads');
    const urlPath = media.url.split('/uploads/')[1];
    if (urlPath) {
      const filePath = path.join(uploadBase, urlPath);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
  } catch (err) {
    console.warn('[Media] Could not delete file from disk:', err.message);
  }

  await media.destroy();
  return { id, message: 'Media deleted successfully' };
};

module.exports = { uploadMedia, getMedia, deleteMedia };
