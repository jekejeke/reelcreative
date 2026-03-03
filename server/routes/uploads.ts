import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";

const UPLOAD_DIR = path.resolve(process.cwd(), "public/uploads");

// Ensure uploads directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}${ext}`;
    cb(null, name);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
  fileFilter: (_req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/svg+xml", "image/gif"];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`Bestandstype ${file.mimetype} niet toegestaan`));
    }
  },
});

export const uploadRoutes = Router();

// POST /api/uploads — Upload a single file
uploadRoutes.post("/", upload.single("file"), (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: "Geen bestand ontvangen" });
    return;
  }

  // Return URL relative to the dev server
  const url = `/uploads/${req.file.filename}`;
  res.json({ url });
});
