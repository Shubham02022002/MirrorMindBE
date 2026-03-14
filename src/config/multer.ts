import multer, { diskStorage } from "multer";
import path from "path";
import fs from "fs";

const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const ALLOWED_MIMES = new Set([
  "audio/m4a",
  "audio/mp4",
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/webm",
  "audio/x-m4a",
  "audio/aac",
  "audio/ogg",
  "audio/3gpp",
  "audio/amr",
  "audio/x-wav",
  "audio/wave",
  "audio/mpga",
  "audio/mp4a-latm",
  "application/octet-stream",
]);

const upload = multer({
  storage: diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadsDir),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname);
      cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
    },
  }),
  fileFilter: (_req, file, cb) => cb(null, ALLOWED_MIMES.has(file.mimetype)),
  limits: { fileSize: 50 * 1024 * 1024 },
});

export default upload;
