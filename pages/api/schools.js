import nextConnect from 'next-connect';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';
import { getPool } from '../../lib/db';

// Multer config (memory storage for Cloudinary upload)
const upload = multer({ storage: multer.memoryStorage() });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const handler = nextConnect({
  onError(err, req, res) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  },
  onNoMatch(req, res) {
    res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  }
});

handler.use(upload.single('image'));

handler.post(async (req, res) => {
  try {
    const { name, address, city, state, contact, email_id } = req.body;
    if (!name || !address || !city || !state || !contact || !email_id) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    let imageUrl = null;
    if (req.file) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'schools' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });
      imageUrl = uploadResult.secure_url;
    }

    const pool = await getPool();
    const sql =
      'INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)';
    const [result] = await pool.query(sql, [
      name,
      address,
      city,
      state,
      contact,
      imageUrl,
      email_id
    ]);

    res.status(201).json({ id: result.insertId, imageUrl });
  } catch (err) {
    console.error('POST /api/schools error', err);
    res.status(500).json({ error: 'Failed to add school' });
  }
});

handler.get(async (req, res) => {
  try {
    const pool = await getPool();
    const [rows] = await pool.query(
      'SELECT id, name, address, city, image FROM schools ORDER BY id DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error('GET /api/schools error', err);
    res.status(500).json({ error: 'Failed to fetch schools' });
  }
});

export const config = {
  api: {
    bodyParser: false
  }
};

export default handler;
